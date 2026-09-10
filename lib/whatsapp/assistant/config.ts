import "server-only";

export const ASSISTANT_CONFIG = {
  defaultModel: "gemini-2.0-flash",
  timeoutMs: 18000,
  maxInputLength: 1500,
  maxReplyLength: 2000,
  maxProducts: 3,
  maxHistoryMessages: 8,
  conversationTtlSeconds: 24 * 60 * 60,
  messageTtlSeconds: 7 * 24 * 60 * 60,
} as const;
