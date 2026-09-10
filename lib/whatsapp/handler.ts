import "server-only";
import type { IncomingWhatsAppMessage } from "./payload";
import { sendWhatsAppTextMessage, WhatsAppDeliveryError } from "./send";
import { generateAssistantReply, type PreparedReply } from "./assistant/service";
import { ASSISTANT_CONFIG } from "./assistant/config";
import { getAssistantStore, storageKey, type AssistantStore } from "./assistant/store";
import { emptyConversation, type Conversation } from "./assistant/types";

interface HandlerDependencies {
  store: AssistantStore;
  generate: typeof generateAssistantReply;
  send: typeof sendWhatsAppTextMessage;
}
type MessageStatus = "prepared" | "sending" | "sent";

export async function handleIncomingWhatsAppMessage(message: IncomingWhatsAppMessage, dependencies?: HandlerDependencies): Promise<void> {
  if (message.type !== "text" || !message.text || !/^\d{7,15}$/.test(message.from)) return;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!phoneNumberId) throw new Error("WhatsApp phone number is not configured");
  if (message.phoneNumberId !== phoneNumberId) return;
  if (process.env.WHATSAPP_BUSINESS_ACCOUNT_ID && message.businessAccountId !== process.env.WHATSAPP_BUSINESS_ACCOUNT_ID) return;
  if (message.from === message.displayPhoneNumber?.replace(/\D/g, "")) return;

  if (!message.id || message.id.length > 256 || !message.text.trim()) return;
  const { store, generate, send } = dependencies ?? {
    store: getAssistantStore(), generate: generateAssistantReply, send: sendWhatsAppTextMessage,
  };
  const conversationKey = storageKey("conversation", `${phoneNumberId}:${message.from}`);
  const messageKey = storageKey("message", `${phoneNumberId}:${message.id}`);
  const replyKey = `${messageKey}:reply`;
  await store.withLock(conversationKey, async () => {
    const status = await store.get<MessageStatus>(messageKey);
    if (status === "sent" || status === "sending") return;
    let reply = await store.get<PreparedReply>(replyKey);
    if (!reply) {
      const conversation = await store.get<Conversation>(conversationKey) ?? emptyConversation();
      reply = await generate(message.text!, conversation);
      reply.parentVersion = conversation.version;
      // Retain prepared output for retries: a rejected send does not call AI again.
      await store.set(replyKey, reply, ASSISTANT_CONFIG.conversationTtlSeconds);
      await store.set(messageKey, "prepared", ASSISTANT_CONFIG.messageTtlSeconds);
    }
    // Record send intent BEFORE the network call. A crash/timeout is ambiguous:
    // suppress another send to favor at-most-once delivery over duplicate replies.
    await store.set(messageKey, "sending", ASSISTANT_CONFIG.messageTtlSeconds);
    try {
      await send({ to: message.from, text: reply.text });
    } catch (error) {
      if (error instanceof WhatsAppDeliveryError && error.uncertain) {
        console.error("[whatsapp] Delivery uncertain; automatic resend suppressed");
        return;
      }
      await store.set(messageKey, "prepared", ASSISTANT_CONFIG.messageTtlSeconds);
      throw error;
    }
    const current = await store.get<Conversation>(conversationKey);
    // A delayed retry must never roll back a newer successful conversation turn.
    if (current?.version === reply.parentVersion) {
      await store.set(conversationKey, { ...reply.conversation, version: messageKey }, ASSISTANT_CONFIG.conversationTtlSeconds);
    }
    await store.set(messageKey, "sent", ASSISTANT_CONFIG.messageTtlSeconds);
    if (process.env.NODE_ENV !== "production") console.info("[whatsapp] Text reply accepted by Meta");
  });
}
