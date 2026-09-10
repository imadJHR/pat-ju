import "server-only";

export type Language = "darija" | "fr" | "ar" | "en";

export function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function detectLanguage(text: string, previous: Language = "fr"): Language {
  if (/[\u0600-\u06ff]/.test(text)) return "ar";
  const value = ` ${normalize(text)} `;
  if (/\b(bghit|bghiti|bghina|3ndkom|3ndkoum|wach|ch7al|taman|tani|wahed|ncommandi|salam|labas|chno|chnou|dyal|katdirou|3afak|bghitkom)\b/.test(value)) return "darija";
  if (/\b(je|bonjour|cherche|veux|vous|livraison|commander|prix|combien|deuxieme|merci|salut)\b/.test(value)) return "fr";
  if (/\b(hello|hi|want|looking|cake|cakes|how|much|delivery|order|please|second|thanks|chocolate)\b/.test(value)) return "en";
  return previous;
}

export const FALLBACKS: Record<Language, string> = {
  fr: "Je n’ai pas pu traiter votre demande pour le moment. Pouvez-vous reformuler votre question ?",
  darija: "Ma9dertch njawb 3la talab dyalk daba. T9der t3awed tsowlni b tariqa okhra?",
  ar: "لم أتمكن من معالجة طلبك الآن. هل يمكنك إعادة صياغة سؤالك؟",
  en: "I couldn’t process your request just now. Could you rephrase your question?",
};

export const TOO_LONG: Record<Language, string> = {
  fr: "Votre message est trop long. Envoyez une question plus courte (1 500 caractères maximum).",
  darija: "Lmessage twil bzaf. Sift so2al 9sir (1500 caractères maximum).",
  ar: "رسالتك طويلة جداً. أرسل سؤالاً أقصر (1500 حرف كحد أقصى).",
  en: "Please send a shorter question (up to 1,500 characters).",
};
