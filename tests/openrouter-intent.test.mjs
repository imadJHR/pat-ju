import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load-ts.mjs";

const { OpenRouterProvider } = load("lib/whatsapp/assistant/provider.ts");
const { emptyConversation } = load("lib/whatsapp/assistant/types.ts");

test("intent prompt is independent of answer generation and normalizes absent search metadata", async () => {
  const original = globalThis.fetch;
  try {
    for (const value of [
      { intent: "greeting", searchQuery: null },
      { intent: "greeting" },
      { intent: "greeting", searchQuery: "", category: null, flavor: null },
    ]) {
      globalThis.fetch = async (_url, init) => {
        const body = JSON.parse(init.body);
        assert.match(body.messages[0].content, /Do not answer it/);
        assert.doesNotMatch(body.messages[0].content, /kind=order/);
        assert.equal(body.response_format.json_schema.name, "les_jumeaux_intent");
        return Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify(value) } }] });
      };
      assert.deepEqual(await new OpenRouterProvider("test-key").understand({ message: "Salam", language: "darija", conversation: emptyConversation() }),
        { intent: "greeting", searchQuery: "", category: null, flavor: null });
    }
    for (const value of [
      { intent: "invented" }, { intent: "greeting", searchQuery: 42 },
      { intent: "greeting", category: {} }, { intent: "greeting", flavor: "x".repeat(81) },
      { intent: "greeting", order: {} },
    ]) {
      globalThis.fetch = async () => Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify(value) } }] });
      await assert.rejects(() => new OpenRouterProvider("test-key").understand({ message: "Salam", language: "darija", conversation: emptyConversation() }),
        /OpenRouter intent did not match the required schema/);
    }
  } finally { globalThis.fetch = original; }
});
