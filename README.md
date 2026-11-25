# DentaDemo — Multi-Clinic Dental Demo Network

A production-ready demo platform for dental clinic outreach: **93 statically generated clinic landing pages**, each with service highlights, patient reviews, location details and WhatsApp appointment booking — plus a private dashboard for previewing, copying and sharing every demo.

Built with the Next.js App Router, TypeScript, Tailwind CSS and lucide-react. No database, CMS or environment variables are required.

## Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, static prerendering) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react + custom brand SVGs |
| Fonts | Plus Jakarta Sans + Inter via `next/font/google` |
| Data | Local JSON at `data/clinics.json` |
| Booking | Pre-filled WhatsApp deep links (`wa.me`) |

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login) for the protected outreach dashboard, or visit any clinic route such as [http://localhost:3000/dubey-dental-clinic](http://localhost:3000/dubey-dental-clinic).

### Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

The build prerenders every clinic page as static HTML. The protected dashboard and login page render dynamically so access can be enforced on every request.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Protected outreach dashboard (search, priority filters, copy/export tools) |
| `/login` | Dashboard sign-in page (`noindex`) |
| `/[slug]` | Public clinic landing page, one per entry in `data/clinics.json` |
| Unknown slugs | Custom 404 via `notFound()` |

## Data Schema

`data/clinics.json` is a keyed object where each key is the URL slug:

```json
{
  "dubey-dental-clinic": {
    "name": "Dubey Dental Clinic",
    "category": "Dental Clinic",
    "phone": "+919876543210",
    "displayPhone": "+91 98765 43210",
    "rating": 4.8,
    "reviews": 127,
    "city": "Lucknow",
    "address": "Shop 4, Main Road, Lucknow",
    "priority": "High"
  }
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | Clinic display name; used in titles, JSON-LD and outreach |
| `category` | string | e.g. `Dental Clinic`, `Multi-Speciality Dental Clinic` |
| `phone` | string | Digits/`+` only; converted to `wa.me` format |
| `displayPhone` | string | Human-formatted phone; used for `tel:` links |
| `rating` | number | 0–5; drives stars and review copy |
| `reviews` | number | `0` switches the hero to a "new clinic" trust badge |
| `city` | string | Used in metadata, headings and location section |
| `address` | string | Printed address and Google Maps query |
| `priority` | `"High" \| "Medium" \| "Low"` | Outreach ordering and dashboard filters |

Add or edit a clinic, then rebuild. `generateStaticParams` discovers every slug automatically; invalid priorities fail the data layer at build time.

## Clinic Page

Each landing page includes:

- Sticky glass navbar with call CTA
- Hero with review-aware trust badge, dual CTAs and clinic visual
- Four-point trust strip
- Six-service interactive grid — selecting a treatment pre-fills the booking form
- "Why Choose" section with clinic-specific copy
- Google-style rating summary and three illustrative testimonials
- WhatsApp booking form (name, mobile, treatment, date, time)
- Location, opening hours and Google Maps directions
- Mobile sticky Call / WhatsApp bar
- `Dentist` JSON-LD, Open Graph/Twitter metadata and accessible skip link

## Outreach Dashboard

The root dashboard is `noindex`, login-protected and intended for internal outreach:

- Live stats for total, High, Medium and Low priority clinics
- Search by name, city or phone plus priority filter pills
- Per-clinic **Copy link**, **Preview** and **WhatsApp** outreach actions
- **Copy All** filtered URLs in `Clinic Name | Full URL` format
- **CSV export** with the exact columns:
  `Priority, Name, Phone, Rating, Reviews, Live Demo URL, WhatsApp Outreach Link`
- WhatsApp message in professional English with the clinic's live demo URL

URLs use `window.location.origin` after hydration, so copies and exports automatically point at the current deployment domain (localhost, preview or production). During server rendering, relative paths are used.

### Dashboard Access

Unauthenticated visitors to `/` are redirected to `/login`. Credentials are validated on the server, and a successful sign-in sets a signed, HTTP-only session cookie for 12 hours. Update the credentials in `lib/auth.ts` before sharing the deployment. Clinic landing pages remain public.

For production, you can optionally set `AUTH_SECRET` to a long random string to sign sessions with a deployment-specific secret. A built-in fallback keeps zero-config deployments working.

## Project Structure

```text
app/
  [slug]/page.tsx          # Static clinic pages, metadata, JSON-LD
  login/page.tsx           # Dashboard sign-in page
  page.tsx                 # Protected dashboard route
  layout.tsx               # Fonts, global metadata, viewport
  globals.css              # Tailwind theme and utilities
components/
  auth/                    # Login form
  clinic/                  # Hero, services, reviews, booking, location, chrome
  dashboard/               # OutreachDashboard client component
  icons/                   # Tooth, WhatsApp and Google SVGs
  ui/                      # Shared primitives (stars)
lib/
  auth.ts                  # Credentials, signed sessions and cookie checks
  auth-actions.ts          # Login/logout server actions
  clinics.ts               # Data parsing, typing and sorting
  clinic-content.ts        # Treatments, slots, testimonial content
  contact.ts               # Phone, WhatsApp, Maps and booking helpers
  outreach.ts              # Live URLs, outreach message, CSV generation
data/
  clinics.json             # 93 clinic records
```

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, **Add New → Project** and import the repository.
3. Keep the default framework preset (**Next.js**) and default build settings.
4. Deploy — no database or external services are needed. Optionally set `AUTH_SECRET` to a long random string; the built-in fallback works without it.

After deployment, open `/login` on the production domain and sign in to reach the dashboard. The live URL column, copy-all list, CSV export and WhatsApp messages will use that domain automatically.

> **Demo content:** Testimonials, review text and some clinic imagery are illustrative. Replace them with verified patient reviews and real clinic details before using a page commercially.
