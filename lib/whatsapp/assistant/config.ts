import "server-only";

export const ASSISTANT_CONFIG = {
  defaultModel: "google/gemma-4-26b-a4b-it:free",
  // Keep the provider request under the route's 60s budget.
  timeoutMs: 30000,
  maxOutputTokens: 8192,
  maxInputLength: 1500,
  maxReplyLength: 2000,
  maxProducts: 3,
  maxHistoryMessages: 8,
  conversationTtlSeconds: 24 * 60 * 60,
  messageTtlSeconds: 7 * 24 * 60 * 60,
} as const;
