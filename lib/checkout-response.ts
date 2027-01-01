export interface CheckoutResponseInput {
  ok: boolean;
  status: number;
  contentType: string | null;
  body: string;
}

export type CheckoutFailureKind = "auth" | "validation" | "unavailable" | "unknown";

export type CheckoutOutcome =
  | { ok: true; whatsappUrl: string | null }
  | { ok: false; kind: CheckoutFailureKind; status: number; message: string };

export const CHECKOUT_UNAVAILABLE_MESSAGE =
  "Le service de commande est momentanément indisponible. Veuillez réessayer dans quelques instants ou nous contacter sur WhatsApp.";
export const CHECKOUT_SESSION_MESSAGE =
  "Votre session a expiré. Veuillez vous reconnecter puis réessayer.";
export const CHECKOUT_INVALID_RESPONSE_MESSAGE =
  "La commande n'a pas pu être envoyée. Veuillez réessayer.";
export const CHECKOUT_GENERIC_VALIDATION_MESSAGE =
  "Les informations de la commande sont incomplètes. Vérifiez vos coordonnées puis réessayez.";

function parseJsonBody(contentType: string | null, body: string): Record<string, unknown> | null {
  const isJson = contentType?.toLowerCase().includes("application/json") ?? false;
  const trimmed = body.trim();
  if (!isJson && !trimmed.startsWith("{")) return null;
  try {
    const parsed: unknown = JSON.parse(body);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function safeValidationMessage(payload: Record<string, unknown> | null): string {
  const candidate = payload?.error;
  if (typeof candidate !== "string") return CHECKOUT_GENERIC_VALIDATION_MESSAGE;
  const cleaned = candidate.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!cleaned || cleaned.length > 240) return CHECKOUT_GENERIC_VALIDATION_MESSAGE;
  if (/clerk|missing|secret|key|configuration email|stack|error:/i.test(cleaned)) {
    return CHECKOUT_GENERIC_VALIDATION_MESSAGE;
  }
  return cleaned;
}

/**
 * Parses the /api/checkout-order response without ever throwing on non-JSON
 * bodies (for example a plain-text 500 returned by middleware).
 */
export function parseCheckoutResponse(input: CheckoutResponseInput): CheckoutOutcome {
  const payload = parseJsonBody(input.contentType, input.body);

  if (input.ok) {
    if (payload?.success === true) {
      const rawUrl = payload.whatsappUrl;
      const whatsappUrl =
        typeof rawUrl === "string" && /^https:\/\/wa\.me\//.test(rawUrl) ? rawUrl : null;
      return { ok: true, whatsappUrl };
    }
    return {
      ok: false,
      kind: "unknown",
      status: input.status,
      message: CHECKOUT_INVALID_RESPONSE_MESSAGE,
    };
  }

  if (input.status === 401 || input.status === 403) {
    return { ok: false, kind: "auth", status: input.status, message: CHECKOUT_SESSION_MESSAGE };
  }
  if (input.status === 400) {
    return {
      ok: false,
      kind: "validation",
      status: input.status,
      message: safeValidationMessage(payload),
    };
  }
  if (input.status >= 500) {
    return {
      ok: false,
      kind: "unavailable",
      status: input.status,
      message: CHECKOUT_UNAVAILABLE_MESSAGE,
    };
  }
  const fallback = safeValidationMessage(payload);
  return {
    ok: false,
    kind: "unknown",
    status: input.status,
    message:
      fallback === CHECKOUT_GENERIC_VALIDATION_MESSAGE
        ? CHECKOUT_INVALID_RESPONSE_MESSAGE
        : fallback,
  };
}
