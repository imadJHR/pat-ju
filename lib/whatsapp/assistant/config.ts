import "server-only";

export const ASSISTANT_CONFIG = {
  defaultModel: "google/gemma-4-26b-a4b-it",
  // WhatsApp needs a quick answer; fail over to the safe reply instead of
  // holding the webhook open while a free-router provider is slow.
  timeoutMs: 12000,
  maxOutputTokens: 2048,
  maxInputLength: 1500,
  maxReplyLength: 2000,
  maxProducts: 3,
  maxHistoryMessages: 8,
  conversationTtlSeconds: 24 * 60 * 60,
  messageTtlSeconds: 7 * 24 * 60 * 60,
} as const;
