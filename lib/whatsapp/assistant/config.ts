import "server-only";

export const ASSISTANT_CONFIG = {
  defaultModel: "gemini-2.0-flash",
  // Gemini thinking and structured output can consume tokens before the
  // concise WhatsApp text is complete. Keep this under the route's 60s budget.
  timeoutMs: 30000,
  maxOutputTokens: 8192,
  maxInputLength: 1500,
  maxReplyLength: 2000,
  maxProducts: 3,
  maxHistoryMessages: 8,
  conversationTtlSeconds: 24 * 60 * 60,
  messageTtlSeconds: 7 * 24 * 60 * 60,
} as const;
