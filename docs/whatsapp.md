# WhatsApp Cloud API setup

The webhook now uses a catalog AI assistant. See [WhatsApp AI implementation and deployment](whatsapp-ai.md) for OpenRouter/Redis variables, architecture, tests and rollout steps. The dated investigation sections below describe the earlier webhook rollout.

The existing Next.js 16 App Router exposes GET and POST at:

**Callback URL: `https://www.lesjumeaux.ma/api/whatsapp/webhook`**

Use `www` with the current Vercel domain configuration. The apex domain is configured to redirect before requests reach Next.js; application code cannot exempt a path from that domain-level redirect.

## Production configuration

Add these server-only variables in your hosting provider, then redeploy:

| Variable | Value |
| --- | --- |
| `WHATSAPP_VERIFY_TOKEN` | Your own randomly generated secret; enter this exact same value in Meta's Verify Token field. |
| `WHATSAPP_ACCESS_TOKEN` | Meta system-user access token with `whatsapp_business_messaging` permission and access to this business phone number. |
| `WHATSAPP_PHONE_NUMBER_ID` | Phone number ID from WhatsApp API Setup, not the phone number itself. |
| `WHATSAPP_BUSINESS_ACCOUNT_ID` | WhatsApp Business Account (WABA) ID. |
| `WHATSAPP_APP_SECRET` | Meta app Settings → Basic → App Secret, used to authenticate POST signatures. |

Generate the verify token locally and copy it to the hosting secret settings and Meta:

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Do not commit the generated value. The verify token is not the access token or App Secret. Existing `WHATSAPP_NUMBER` remains the checkout contact number.

## Meta Developers

1. Open your app → WhatsApp → Configuration → Webhook → Edit.
2. Enter the callback URL above and the exact production `WHATSAPP_VERIFY_TOKEN` value.
3. After deployment completes, press **Verify and save**.
4. Subscribe to the **`messages`** webhook field (includes incoming messages and delivery/read statuses).
5. Ensure the app is subscribed to the correct WABA and the business phone is registered. If necessary use Meta's `/{WABA_ID}/subscribed_apps` setup with a token having the required management permission.
6. Send a real text from another WhatsApp account to that business number. For Meta's test number, first add/verify the recipient in API Setup. Expect:

   A contextual catalog/business answer in the customer's language when `OPENROUTER_API_KEY` is configured, or a localized temporary fallback otherwise.

No live Meta send or production deployment is performed by the local tests. This requires real credentials and a deployed HTTPS endpoint. Ensure your host permits unauthenticated external requests to this endpoint without redirects or deployment protection. The Clerk proxy explicitly bypasses this webhook; other APIs retain Clerk context, including `/api/auth/me`.

## Behavior and operational limits

- Raw GET challenge is plain text (200); invalid/missing verification inputs return 403.
- POST validates the raw-body HMAC SHA-256 when `WHATSAPP_APP_SECRET` is present. Missing App Secret fails closed with 503 in production; unsigned fixtures are allowed only outside production when no secret is configured.
- Invalid JSON/envelopes return 400; invalid signatures return 403; bodies over 1 MiB return 413. Optional nested fields are ignored safely.
- Status/unsupported/echo/own-number events return 200 without a reply. Only incoming text addressed to the configured phone/WABA is handled.
- AI generation and sending stay inside the request, with 18-second AI and 8-second Meta timeouts and a 60-second route budget. Definite delivery rejection/storage failures return 503 for retries. Ambiguous sends are suppressed to avoid duplicate replies; this can lose a reply. For immediate acknowledgement under sustained traffic, add a durable queue before returning 200.
- The assistant stores prepared replies and a seven-day message-ID ledger, with serialized per-phone updates. Optional shared Redis provides cross-instance state; without it, the bounded memory adapter is process-local and loses state on restart/eviction. See the AI guide for the precise at-most-once tradeoff, TTLs and production setup; no exactly-once delivery guarantee is claimed.
- No message text, profile names, sender numbers, credentials, or raw Meta errors are logged. Diagnostic logs contain counts and numeric API error codes only.
- Graph API version is centralized in `lib/whatsapp/send.ts` (`v25.0`). The server-only assistant retrieves the existing catalog and business facts.

## Local checks

```sh
npm run test:whatsapp
npm run typecheck
npm run lint
npm run build
```

Tests use Node's built-in test runner and the installed TypeScript compiler, mock outbound fetch, and cover real GET/POST handlers, parsing, signatures, retries, deduplication, filters, and send failures. They never contact Meta.

For a local HTTP verification check, set `WHATSAPP_VERIFY_TOKEN` in `.env.local`, start `npm run dev`, and request `/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=YOUR_LOCAL_TOKEN&hub.challenge=123456`. Expect status 200 with body `123456`; a wrong token returns 403.

References: [Meta webhook verification](https://whatsapp.github.io/WhatsApp-Nodejs-SDK/api-reference/webhooks/start/), [Meta Graph API versions](https://developers.facebook.com/docs/graph-api/changelog/versions).

## Implementation validation (2026-09-09)

- `npm run test:whatsapp`: 6/6 passed; outbound calls mocked.
- `npx tsc --noEmit` and `npm run typecheck`: passed.
- Original `npm run lint` failed because `next lint` was removed in Next.js 16. Updated to ESLint CLI; passed with 22 existing unused-variable warnings outside the WhatsApp code. Targeted `npx eslint app/api/whatsapp lib/whatsapp` passed without warnings.
- `npm run build`: passed and includes `/api/whatsapp/webhook`. Existing environment/toolchain warnings: multiple workspace lockfiles, Node module registration deprecation, and localStorage unavailable during prerendering.
- Started the production build locally on port 3098 with dummy verification/signing secrets. Real HTTP GET returned 200 and raw `123456` for a matching token, 403 for a wrong token. Signed POST with no messages returned 200 `EVENT_RECEIVED`, through the existing Clerk proxy.
- `git diff --check`: passed. No live WhatsApp credentials or messages were used; production remains to be configured and deployed.

Created: `app/api/whatsapp/webhook/route.ts`, `lib/whatsapp/payload.ts`, `lib/whatsapp/security.ts`, `lib/whatsapp/send.ts`, `lib/whatsapp/handler.ts`, `tests/whatsapp.test.mjs`, and this document. Modified: `.env.example`, `package.json`, and `README.md`.

## Production redirect investigation (2026-09-09)

Authenticated read-only inspection of Vercel project `pat-ju` confirmed:

| Domain | Vercel redirect target |
| --- | --- |
| `lesjumeaux.ma` | `www.lesjumeaux.ma` |
| `www.lesjumeaux.ma` | None |
| `pat-ju.vercel.app` | None |

The apex HTTPS endpoint returns 307 with `Server: Vercel` and a `Location` on `www`. No hostname redirects exist in `next.config.ts`, the original Clerk proxy, or a `vercel.json`. SEO canonical metadata is not an HTTP redirect. Website canonical metadata and the Vercel website redirect are unchanged.

`proxy.ts` now passes the webhook directly to its handler before invoking Clerk. Other API routes retain their existing authentication behavior and have no application-level hostname redirect.

Enter `https://www.lesjumeaux.ma/api/whatsapp/webhook` in Meta after deploying and confirming it is reachable. The production `www` host timed out from this test environment; routing the same TLS hostname through the reachable apex Vercel IP returned 500. Thus the public production 200 is **not yet confirmed**, independently of the application verification tests. Check the deployment/domain health before pressing Verify and save.

To specifically use the apex callback instead, Vercel → project `pat-ju` → Settings → Domains → Edit `lesjumeaux.ma`: replace **Redirect to www** with assignment to the production environment. Before that change, deploy a page-only apex-to-www redirect excluding `/api` and `/api/*` so website SEO behavior is preserved. A Next.js middleware exemption alone cannot override Vercel's current domain-wide redirect. No Vercel settings were changed during this investigation.

After the proxy change, `npm run lint` passed with the same 22 existing warnings, `npm run typecheck` and `npm run build` passed, and all six `npm run test:whatsapp` tests passed. The built app was started with `WHATSAPP_VERIFY_TOKEN=TEST_TOKEN` on local port 3098. HTTP requests with both `Host: lesjumeaux.ma` and `Host: www.lesjumeaux.ma` (and corresponding forwarded HTTPS host headers) returned 200, `Content-Type: text/plain`, exact body `123456`, and no `Location` header. Wrong tokens returned 403 without redirects. `/api/auth/me` returned 200 with `{ "user": null }` on both hosts, confirming Clerk context was preserved. These tests do not bypass or change the live Vercel domain redirect. Only `proxy.ts` and this documentation were modified for the redirect investigation; deployment is still required.
