import "server-only";
import { catalogAlternatives, getProductsByIds, referencedProductIds, searchProducts, type CatalogProduct } from "./catalog";
import { ASSISTANT_CONFIG } from "./config";
import { detectLanguage, FALLBACKS, TOO_LONG, type Language } from "./language";
import { hasOrderIntent, orderReply, updateOrderDraft } from "./order";
import { answerSchema, getAIProvider, getGeminiModel, type AIProvider } from "./provider";
import { GeminiError, logGeminiError } from "./diagnostics";
import type { Conversation } from "./types";

export interface PreparedReply { text: string; conversation: Conversation; parentVersion?: string }

export function renderProducts(products: CatalogProduct[], language: Language): string {
  const unavailable = { fr: "indisponible", darija: "ma kaynch f stock", ar: "غير متوفر", en: "out of stock" };
  return products.map((product, index) => {
    const name = product.name[language === "darija" ? "fr" : language] || product.name.fr || product.name.en || product.name.ar;
    const price = product.price === null ? "" : ` — ${product.price} DH${product.unit ? `/${product.unit}` : ""}`;
    return `${index + 1}. ${name.trim()}${price}${product.inStock ? "" : ` (${unavailable[language]})`}`;
  }).join("\n");
}

export async function generateAssistantReply(message: string, previous: Conversation, provider: AIProvider | null = getAIProvider()): Promise<PreparedReply> {
  const language = detectLanguage(message, previous.language);
  const fallback = (text: string): PreparedReply => ({ text, conversation: { ...previous, language } });
  if (message.length > ASSISTANT_CONFIG.maxInputLength) return fallback(TOO_LONG[language]);
  if (!provider) {
    logGeminiError(new GeminiError({ httpStatus: null, errorType: "MISSING_API_KEY",
      message: "GEMINI_API_KEY is missing or blank in the server environment.", model: getGeminiModel() }), getGeminiModel());
    return fallback(FALLBACKS[language]);
  }
  try {
    const matches = searchProducts(message);
    const references = getProductsByIds(referencedProductIds(message, previous.lastProductIds));
    const orderProduct = getProductsByIds(previous.order.productId ? [previous.order.productId] : []);
    // Keep all displayed products available to the model even for an ambiguous follow-up.
    const contextual = getProductsByIds(previous.lastProductIds);
    const alternatives = matches.length || references.length ? [] : catalogAlternatives();
    const known = [...matches, ...references, ...contextual, ...orderProduct, ...alternatives];
    const answer = answerSchema.parse(await provider.generate({ message, language, conversation: previous,
      matches, alternatives, referencedProducts: [...new Map([...references, ...contextual, ...orderProduct].map(item => [item.id, item])).values()] }));
    if (answer.productIds.some(id => !known.some(product => product.id === id)) ||
      (answer.order.productId !== null && !known.some(product => product.id === answer.order.productId))) {
      throw new Error("Unknown product in AI response");
    }
    // Explicit language cues take precedence; the model helps with short/ambiguous messages.
    const replyLanguage = detectLanguage(message, answer.language);
    const recommended = [...new Set(answer.productIds)].map(id => known.find(item => item.id === id)!);
    const order = updateOrderDraft(previous.order, answer.order, message, known);
    const collecting = order.active && (answer.kind === "order" || answer.order.intent || hasOrderIntent(message) ||
      Object.entries(answer.order).some(([key, value]) => key !== "intent" && key !== "cancel" && value !== null));
    const base = collecting ? orderReply(order, replyLanguage, known.find(item => item.id === order.productId)) : answer.text;
    // Limit order suggestions to when product selection is still needed.
    const shown = collecting && order.productId ? [] : recommended;
    const text = [base, renderProducts(shown, replyLanguage)].filter(Boolean).join("\n\n").trim();
    if (!text || text.length > ASSISTANT_CONFIG.maxReplyLength || (text.match(/\p{Extended_Pictographic}/gu)?.length ?? 0) > 1) throw new Error("Invalid assistant reply");
    return { text, conversation: {
      language: replyLanguage, order,
      lastProductIds: shown.length ? shown.map(item => item.id) : previous.lastProductIds,
      history: [...previous.history, { role: "user" as const, content: message },
        { role: "assistant" as const, content: text }].slice(-ASSISTANT_CONFIG.maxHistoryMessages),
    } };
  } catch (error) {
    logGeminiError(error, getGeminiModel());
    return fallback(FALLBACKS[language]);
  }
}
