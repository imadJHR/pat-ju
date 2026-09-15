import "server-only";
import type { IncomingWhatsAppMessage } from "./payload";
import { sendWhatsAppButtonsMessage, sendWhatsAppImageMessage, sendWhatsAppTextMessage, WhatsAppDeliveryError } from "./send";
import { generateAssistantReply, type PreparedReply } from "./assistant/service";
import { ASSISTANT_CONFIG } from "./assistant/config";
import { getAssistantStore, storageKey, type AssistantStore } from "./assistant/store";
import { emptyConversation, type Conversation } from "./assistant/types";
import { CONFIRMED_ORDER_TTL_SECONDS, notifyStaffAboutWhatsAppOrder, notifyStaffMessage, type ConfirmedWhatsAppOrder } from "./assistant/confirmed-orders";

interface HandlerDependencies {
  store: AssistantStore;
  generate: typeof generateAssistantReply;
  send: typeof sendWhatsAppTextMessage;
  sendImage?: typeof sendWhatsAppImageMessage;
  sendButtons?: typeof sendWhatsAppButtonsMessage;
  notifyStaff?: typeof notifyStaffAboutWhatsAppOrder;
  notifyStaffMessage?: typeof notifyStaffMessage;
}
type MessageStatus = "prepared" | "sending" | "sent";

export async function handleIncomingWhatsAppMessage(message: IncomingWhatsAppMessage, dependencies?: HandlerDependencies): Promise<void> {
  if (!["text", "interactive", "location"].includes(message.type) || (!message.text && !message.location) || !/^\d{7,15}$/.test(message.from)) return;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!phoneNumberId) throw new Error("WhatsApp phone number is not configured");
  if (message.phoneNumberId !== phoneNumberId) return;
  if (process.env.WHATSAPP_BUSINESS_ACCOUNT_ID && message.businessAccountId !== process.env.WHATSAPP_BUSINESS_ACCOUNT_ID) return;
  if (message.from === message.displayPhoneNumber?.replace(/\D/g, "")) return;

  const messageText = message.text?.trim() || (message.location ? "Location partagée" : "");
  const locationText = message.location ? [
    message.location.name,
    message.location.address,
    `https://www.google.com/maps/search/?api=1&query=${message.location.latitude},${message.location.longitude}`,
  ].filter(Boolean).join("\n") : undefined;
  if (!message.id || message.id.length > 256 || !messageText) return;
  const { store, generate, send, sendImage, sendButtons, notifyStaff, notifyStaffMessage: notifyMessage } = dependencies ?? {
    store: getAssistantStore(), generate: generateAssistantReply, send: sendWhatsAppTextMessage,
    sendImage: sendWhatsAppImageMessage, sendButtons: sendWhatsAppButtonsMessage, notifyStaff: notifyStaffAboutWhatsAppOrder, notifyStaffMessage,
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
      reply = await generate(messageText, conversation, undefined, {
        customerPhone: message.from,
        locationText,
        orderReferenceSeed: `${phoneNumberId}:${message.id}`,
      });
      reply.parentVersion = conversation.version;
      // Retain prepared output for retries: a rejected send does not call AI again.
      await store.set(replyKey, reply, ASSISTANT_CONFIG.conversationTtlSeconds);
      await store.set(messageKey, "prepared", ASSISTANT_CONFIG.messageTtlSeconds);
    }
    if (!reply.text.trim()) {
      await store.set(messageKey, "sent", ASSISTANT_CONFIG.messageTtlSeconds);
      return;
    }
    if (reply.confirmedOrder) {
      await store.set(storageKey("confirmed-order", reply.confirmedOrder.id), reply.confirmedOrder, CONFIRMED_ORDER_TTL_SECONDS);
    }
    // Record send intent BEFORE the network call. A crash/timeout is ambiguous:
    // suppress another send to favor at-most-once delivery over duplicate replies.
    await store.set(messageKey, "sending", ASSISTANT_CONFIG.messageTtlSeconds);
    try {
      await send({ to: message.from, text: reply.text });
      for (const media of reply.media ?? []) {
        try {
          if (media.type === "image" && sendImage) await sendImage({ to: message.from, imageUrl: media.url, caption: media.caption });
        } catch {
          console.error("[whatsapp] Product image send failed; text reply was preserved");
        }
      }
      for (const buttons of reply.buttons ?? []) {
        try { if (sendButtons) await sendButtons({ to: message.from, body: buttons.body, buttons: buttons.buttons }); }
        catch { console.error("[whatsapp] Interactive buttons failed; text reply was preserved"); }
      }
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
    if (reply.notifyStaff) {
      const notificationId = reply.confirmedOrder?.id ?? `${phoneNumberId}:${message.id}:handoff`;
      const notificationKey = storageKey("staff-notification", notificationId);
      const notificationStatus = await store.get<"sending" | "sent">(notificationKey);
      if (!notificationStatus) {
        // Record intent before SMTP/network work. This keeps Meta retries from
        // sending duplicate staff alerts if the process crashes after dispatch.
        await store.set(notificationKey, "sending", CONFIRMED_ORDER_TTL_SECONDS);
        try {
          if (reply.confirmedOrder && notifyStaff) await notifyStaff(reply.confirmedOrder as ConfirmedWhatsAppOrder);
          else if (reply.staffNotification && notifyMessage) await notifyMessage(reply.staffNotification.subject, reply.staffNotification.text);
          await store.set(notificationKey, "sent", CONFIRMED_ORDER_TTL_SECONDS);
        } catch {
          console.error("[whatsapp] Staff notification failed after order persistence");
        }
      }
    }
    await store.set(messageKey, "sent", ASSISTANT_CONFIG.messageTtlSeconds);
    if (process.env.NODE_ENV !== "production") console.info("[whatsapp] Text reply accepted by Meta");
  });
}
