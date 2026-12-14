# Lucy Dzorgbenyiue Global Memorial Foundation website

Next.js 16 site for a non-profit in Ghana. See `BRIEF.md` for the structure and `TO-CONFIRM.md` for what the foundation must supply.

## Run locally
`npm install`, copy `.env.example` to `.env.local`, then `npm run dev`. Admin saves work in dev (local `.data/` file); production needs Upstash Redis.

## Launch notes
1. Push to a private repo and import it in Vercel.
2. Vercel Storage: add Upstash for Redis (appeal, donation details, enquiries) and Blob (gallery uploads).
3. Environment variables (see `.env.example`): `RESEND_API_KEY`, `ENQUIRY_INBOX`, `ENQUIRY_FROM` (verified Resend domain), `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`.
4. Replace every `TO CONFIRM` value, add the real domain in Vercel and in `src/lib/site-config.ts`, then check `/admin` login.
