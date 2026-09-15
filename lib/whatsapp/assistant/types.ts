import type { Language } from "./language";
import type { OrderDraft } from "./order";

export interface Conversation {
  version?: string;
  language: Language;
  history: { role: "user" | "assistant"; content: string }[];
  lastProductIds: string[];
  order: OrderDraft;
  handoffActive?: boolean;
  handoffAcknowledged?: boolean;
  handoffReason?: string;
}

export function emptyConversation(): Conversation {
  return { language: "fr", history: [], lastProductIds: [], order: { active: false } };
}
