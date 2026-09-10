import nextEnv from "@next/env";
import { load } from "../tests/load-ts.mjs";

// Match server production env loading. Existing process env (e.g. Node --env-file)
// wins. The TS loader stubs only Next's marker/static images, never the API fetch.
nextEnv.loadEnvConfig(process.cwd(), false, { info() {}, error() {} });
const { getAIProvider, getOpenRouterModel } = load("lib/whatsapp/assistant/provider.ts");
const { OpenRouterError, logOpenRouterError, redactDiagnostic } = load("lib/whatsapp/assistant/diagnostics.ts");
const provider = getAIProvider();
console.info("[openrouter] Server probe configuration", {
  keyConfigured: Boolean(provider), model: redactDiagnostic(getOpenRouterModel()),
  modelSource: process.env.OPENROUTER_MODEL?.trim() ? "OPENROUTER_MODEL" : "default",
});
try {
  if (!provider) throw new OpenRouterError({ httpStatus: null, errorType: "MISSING_API_KEY",
    message: "OPENROUTER_API_KEY is missing or blank in the server environment.", model: getOpenRouterModel() });
  const result = await provider.probe();
  console.info("[openrouter] Server probe result", result);
  if (!result.replyIsOK) process.exitCode = 1;
} catch (error) {
  logOpenRouterError(error, getOpenRouterModel());
  process.exitCode = 1;
}
