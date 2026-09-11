# Recruitment

The public `/recrutement` page receives spontaneous applications. It does not announce vacancies or emit `JobPosting` schema for unconfirmed jobs. Metadata, canonical URL, breadcrumbs, Open Graph image, internal navigation and sitemap inclusion are implemented. Production maintenance continues to intercept this page; it will only be publicly accessible/indexable once maintenance is lifted.

`POST /api/recruitment` sends one email to the fixed address `recrutement@lesjumeaux.ma`, with the candidate as Reply-To and their PDF attached. It reuses `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and optional `MAIL_FROM`. It deliberately ignores `MAIL_TO` for recruitment. The recruitment mailbox must exist and accept external mail. SMTP acceptance is not proof of final inbox delivery; check the mailbox and spam folder during a real application test.

CVs are PDF only, up to 3 MiB, below Vercel's 4.5 MB function request limit including multipart overhead. Client and server validate size; the server also checks file extension, MIME type, PDF header/end marker and limits streamed request bytes. These format checks are not an antivirus scan. Files are passed as in-memory attachments and are not written to public storage or logged. SMTP/mailer errors are not returned to candidates. No automatic retries or confirmation emails to unverified candidate addresses are sent.

Same-origin checks, a honeypot and five attempts per IP per hour reduce abuse. For shared rate limiting across Vercel instances, configure the existing `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` together. Otherwise the bounded in-memory limit is per instance and resets on cold starts. Configured Redis failures return 503 instead of bypassing the limit. Redis stores only hashed IP rate counters with a one-hour TTL, never CVs or application fields.

Run `npm run test:recruitment` for isolated submission tests with a mock email transport (no real emails). For acceptance testing, submit a clearly labelled test PDF, verify the successful reference, and check receipt/attachment and Reply-To in the recruitment mailbox. Keep production `MAINTENANCE_MODE=true` unless explicitly asked to reopen the site.

References: https://vercel.com/docs/functions/limitations and https://developers.google.com/search/docs/appearance/structured-data/job-posting
