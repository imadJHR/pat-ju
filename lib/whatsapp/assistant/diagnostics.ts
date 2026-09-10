import "server-only";

export interface OpenRouterDiagnostic {
  httpStatus: number | null;
  errorType: string;
  message: string;
  model: string;
}

// Redact before truncation, including injected credentials used by tests/probes.
// Do not pass request bodies, headers, model output or whole Error objects to logs.
export function redactDiagnostic(value: unknown, additionalSecrets: string[] = []): string {
  let text = typeof value === "string" ? value : "";
  const secrets = [...additionalSecrets, ...Object.entries(process.env)
    .filter(([key, secret]) => /KEY|TOKEN|SECRET|PASS|AUTH|CREDENTIAL|DATABASE_URL|CONNECTION_STRING/i.test(key) && secret)
    .map(([, secret]) => secret!)].filter(Boolean).sort((a, b) => b.length - a.length);
  for (const secret of secrets) {
    for (const form of new Set([secret, secret.trim(), encodeURIComponent(secret), JSON.stringify(secret).slice(1, -1)])) {
      if (form) text = text.split(form).join("[REDACTED]");
    }
  }
  return text.replace(/AIza[\w-]+|\bsk-or-v1-[\w-]+|\b(?:sk|sk-proj|ghp|vcp)_[\w-]+|\bBearer\s+[^\s"']+/gi, "[REDACTED]")
    .replace(/((?:api[_-]?key|access[_-]?token|secret|password)\s*[=:]\s*)[^\s&"']+/gi, "$1[REDACTED]")
    .replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 1200);
}

export class OpenRouterError extends Error {
  readonly diagnostic: OpenRouterDiagnostic;
  constructor(diagnostic: OpenRouterDiagnostic, secrets: string[] = []) {
    const safe = {
      httpStatus: diagnostic.httpStatus,
      errorType: redactDiagnostic(diagnostic.errorType, secrets),
      message: redactDiagnostic(diagnostic.message, secrets),
      model: redactDiagnostic(diagnostic.model, secrets),
    };
    super(safe.message);
    this.name = "OpenRouterError";
    this.diagnostic = safe;
  }
}

export function logOpenRouterError(error: unknown, model: string): void {
  const diagnostic = error instanceof OpenRouterError ? error.diagnostic : {
    httpStatus: null, errorType: "ASSISTANT_VALIDATION_ERROR",
    message: "The assistant could not validate or render the generated reply.", model,
  };
  console.error("[openrouter] Generation failed", {
    httpStatus: diagnostic.httpStatus,
    errorType: redactDiagnostic(diagnostic.errorType),
    message: redactDiagnostic(diagnostic.message),
    model: redactDiagnostic(diagnostic.model),
  });
}
