# Softiverse — Agency Website

**"Smarter Systems. Better Business."**

Production-ready website for **Softiverse**, a US-focused digital solutions, software development, and business automation agency built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide React, Framer Motion, Zod, and Resend.

---

## Pages

- `/` — Homepage (Hero, Services Overview, Why Choose Softiverse, How We Work, Industries, Technology Stack, FAQ, Final CTA)
- `/services` — Full 8-service catalog with problem solved, deliverables, expected outcomes, and service-specific inquiry links
- `/about` — Agency overview, mission, and practical approach
- `/contact` — Project inquiry form, direct contact placeholders, and consultation booking CTA
- `/privacy` — Privacy policy template (with business-owner verification markers)
- `/sitemap.xml` & `/robots.txt` — Dynamic SEO sitemap and crawler rules

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **UI & Styling:** React, Tailwind CSS, Lucide React, Framer Motion
- **Validation & API:** Zod, Next.js Route Handlers (`POST /api/contact`)
- **Email Delivery:** Resend

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure the required values:

```env
RESEND_API_KEY=re_your_resend_api_key_here
CONTACT_TO_EMAIL=usamajahanzaib81@gmail.com
CONTACT_FROM_EMAIL=Softiverse <noreply@softiverse.example.com>
NEXT_PUBLIC_SITE_URL=https://softiverse.example.com

# Optional (Recommended for Vercel/serverless production): Distributed rate limiting
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

> **Note:** Actual email delivery via `/api/contact` requires a valid `RESEND_API_KEY` and a verified sending domain/address in Resend for `CONTACT_FROM_EMAIL` (do not use an unverified Gmail address as the sender).

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Build & Verification

```bash
npm run lint
npm run build
npm run start
```

---

## Customization

- **Business Info, Booking URL & Placeholders:** Edit `src/config/site.ts`
- **Service Catalog:** Edit `src/config/services.ts`
- **Homepage Content & FAQs:** Edit `src/config/content.ts`
