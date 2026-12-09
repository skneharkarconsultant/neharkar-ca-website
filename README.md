# S. K. Neharkar Co. — Website

Next.js 14, React 18, TypeScript and Tailwind CSS website for a Pune-based tax consultancy.

## 1. Requirements and local setup

- Node.js 18.18 or later (Node.js 20 LTS is recommended).
- npm 9 or later.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## 2. Configure firm details

Edit `src/lib/site.ts`. Confirm the phone number, WhatsApp number, email address, office address, opening hours, service descriptions and firm profile before launch. Social links are intentionally hidden until real profile URLs are entered.

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain in `.env.local` and in the production host's environment settings. Do not leave the example value from `.env.example` in production.

## 3. Configure enquiry delivery (required before launch)

The contact form requires at least one delivery method. If neither method is configured, the API returns an error instead of pretending that an enquiry was received.

### Option A — Supabase database

1. Create a Supabase project.
2. Run `supabase.sql` in the Supabase SQL editor.
3. Set `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` in `.env.local` and production environment variables.
4. Keep the service key server-side only. Never prefix it with `NEXT_PUBLIC_` and never commit it to source control.

### Option B — Email via Resend

1. Create and verify a sending domain in Resend.
2. Set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `RESEND_FROM_EMAIL`.
3. Ensure the sender address/domain is verified with Resend.

You may configure both database storage and email delivery.

## 4. Quality checks

```bash
npm ci
npm run build
npm start
```

Before launch, test the contact form with a real test enquiry, verify the enquiry arrives in the configured destination, test phone and WhatsApp links on a mobile device, and check every page at mobile/tablet/desktop widths.

## 5. Deploy to Vercel

1. Push this folder to a private GitHub repository.
2. Import the repository into Vercel.
3. Add `NEXT_PUBLIC_SITE_URL` and at least one enquiry delivery method's environment variables.
4. Deploy and test the production domain.
5. Add the production domain to Google Search Console and submit `/sitemap.xml`.

Any compatible Node.js host can deploy the app using `npm run build` followed by `npm start`.

## 6. Important operational notes

- The API includes server-side validation, a honeypot field, origin checking and best-effort process-local rate limiting. Process-local limits do not replace a shared rate limiter/WAF rule on serverless or multi-instance hosting; configure provider-level rate limiting before a public launch.
- Review the Privacy Policy against the firm's actual data retention, access and deletion practices before publication.
- Confirm that all professional descriptions and services accurately reflect the proprietor's qualifications, registrations and legal authority. The website describes the business as a tax consultancy and does not claim that it is a Chartered Accountancy firm or that it performs statutory audit/certification reserved for practising professionals.
- Contact details and office location were retained from the supplied project and must be confirmed by the firm before launch.
