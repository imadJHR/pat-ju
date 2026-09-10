import nextEnv from "@next/env";
import { load } from "../tests/load-ts.mjs";

// Match server production env loading. Existing process env (e.g. Node --env-file)
// wins. The TS loader stubs only Next's marker/static images, never the API fetch.
nextEnv.loadEnvConfig(process.cwd(), false, { info() {}, error() {} });
const { getAIProvider, getGeminiModel } = load("lib/whatsapp/assistant/provider.ts");
const { GeminiError, logGeminiError, redactDiagnostic } = load("lib/whatsapp/assistant/diagnostics.ts");
const provider = getAIProvider();
console.info("[gemini] Server probe configuration", {
  keyConfigured: Boolean(provider), model: redactDiagnostic(getGeminiModel()),
  modelSource: process.env.GEMINI_MODEL?.trim() ? "GEMINI_MODEL" : "default",
});
try {
  if (!provider) throw new GeminiError({ httpStatus: null, errorType: "MISSING_API_KEY",
    message: "GEMINI_API_KEY is missing or blank in the server environment.", model: getGeminiModel() });
  const result = await provider.probe();
  console.info("[gemini] Server probe result", result);
  if (!result.replyIsOK) process.exitCode = 1;
} catch (error) {
  logGeminiError(error, getGeminiModel());
  process.exitCode = 1;
}
