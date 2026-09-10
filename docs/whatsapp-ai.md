# WhatsApp AI assistant

The existing WhatsApp webhook delegates intent classification and answer generation to
OpenRouter. Webhook verification, signature verification, catalog retrieval, product
rendering, order-draft memory, duplicate protection and localized fallbacks remain server-owned.

## Provider

- API: `POST https://openrouter.ai/api/v1/chat/completions`
- Authentication: `Authorization: Bearer OPENROUTER_API_KEY`
- Default model: `google/gemma-4-26b-a4b-it:free`
- Override: `OPENROUTER_MODEL`

The provider uses OpenAI-compatible `messages` and strict JSON Schema response formats.
Customer conversation data is sent only from server code. The model receives the existing
system instructions, trusted business/catalog context, conversation context and current
message. Product IDs in its answer are validated against retrieved catalog records before
the server appends real names, prices, units and availability.

Provider errors, including HTTP 429, 5xx, unavailable providers/models, timeouts and invalid
output, are logged with sanitized diagnostic fields and resolve to the existing localized
safe fallback. Raw errors and secrets are never sent to WhatsApp users.

## Environment

Required in Vercel Production:

| Variable | Purpose |
| --- | --- |
| `OPENROUTER_API_KEY` | Server-only OpenRouter credential. Missing/blank uses the safe fallback. |
| `OPENROUTER_MODEL` | Optional override. Set to `google/gemma-4-26b-a4b-it:free` for an explicit production pin. |
| `WHATSAPP_VERIFY_TOKEN` | Existing webhook verification token. |
| `WHATSAPP_ACCESS_TOKEN` | Existing Meta server credential. |
| `WHATSAPP_PHONE_NUMBER_ID` | Existing WhatsApp sender ID. |
| `WHATSAPP_BUSINESS_ACCOUNT_ID` | Existing account guard. |
| `WHATSAPP_APP_SECRET` | Existing POST signature verification secret. |

`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` remain recommended together for
shared production conversation memory and duplicate protection.

Gemini variables are no longer read by the application and can be removed from Vercel after
the OpenRouter variables are configured.

## Verification

```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

An optional live, server-only provider probe is available after configuring an OpenRouter key:

```powershell
npm run test:openrouter
```

## Redeploy

1. In Vercel, add `OPENROUTER_API_KEY` to Production as a sensitive variable.
2. Add `OPENROUTER_MODEL=google/gemma-4-26b-a4b-it:free` to Production.
3. Keep all existing WhatsApp and optional Upstash variables unchanged.
4. Remove `GEMINI_API_KEY` and `GEMINI_MODEL`; the application no longer uses them.
5. Commit and push these changes to the branch connected to Vercel, or run `vercel --prod`.
6. Wait for the production build and deployment health checks to succeed.
7. Send a WhatsApp message and confirm one concise catalog-backed reply is returned.
