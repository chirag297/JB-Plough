# JB Plough – website

Marketing and enquiry website for **JB Plough** (hydraulic reversible ploughs and disc ploughs), Sarla, Taluka Muli, District Surendranagar, Gujarat.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Lucide icons. English (`/en`) and Gujarati (`/gu`).

## Where things live

| What | File |
| --- | --- |
| Owner, phone, WhatsApp, email, address, map | `src/config/business.ts` |
| Products (names, descriptions, photos, specs) | `src/data/products.ts` |
| All page text (English / Gujarati) | `src/i18n/dictionaries/en.ts`, `gu.ts` |
| WhatsApp message templates | `src/lib/whatsapp.ts` |
| Email enquiry API (Resend) | `src/app/api/enquiry/route.ts` |
| Product photos | `public/images/products/` |

Product specifications (tractor HP, width, depth, weight, price) show **"On request"** until values are added to `specs` in `src/data/products.ts`.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run build
npm start                    # http://localhost:3000
```

## Environment variables

See `.env.example`.

| Variable | Needed for |
| --- | --- |
| `RESEND_API_KEY` | Sending form enquiries by email (server only) |
| `ENQUIRY_TO_EMAIL` | Inbox that receives enquiries |
| `ENQUIRY_FROM_EMAIL` | Sender address. Resend's `onboarding@resend.dev` only delivers to the Resend account's own email; verify a domain in Resend to send to any inbox. |
| `NEXT_PUBLIC_SITE_URL` | Final domain for canonical links, Open Graph and sitemap (Vercel's production URL is used if empty) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 (off when empty) |

Without the Resend variables the form does **not** claim success: it tells the visitor email enquiries are not active and offers an email-app link instead.

## Deploy on Vercel

1. Import this GitHub repository in Vercel (framework: Next.js, root directory: repository root).
2. Add the environment variables above under **Project → Settings → Environment Variables**.
3. Deploy. After adding a custom domain, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Analytics events

`whatsapp_click`, `phone_click`, `quote_request`, `email_enquiry_submit`, `product_view`, `directions_click` (sent only when `NEXT_PUBLIC_GA_ID` is set).
