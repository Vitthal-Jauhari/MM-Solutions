# MM Solutions Website

This repository contains the website I built for MM Solutions, a CMMI & ISO consultancy firm. The project focuses on presenting CMMI V3.0 appraisal readiness alongside ISO certification services clearly, building trust through structured guidance, and capturing enquiries through validated forms.

## Project Highlights

- Service pages for CMMI V3.0 (overview, levels & domains) plus ISO and other certification offerings
- Company information pages (profile, methodology, policies, etc.)
- Contact and enquiry flows with validation and CAPTCHA
- Responsive layout for desktop and mobile
- Component-based UI built for maintainability

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui + Radix UI
- React Hook Form + Zod
- Framer Motion

## Folder Overview

- `app/`: Route pages and layouts
- `components/`: Reusable UI and feature components
- `hooks/`: Custom React hooks
- `lib/`: Shared utilities
- `public/`: Static assets
- `styles/`: Global styling and Tailwind-related styles

## Run Locally

### Prerequisites

- Node.js 18+
- pnpm

### Setup

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

### Production

```bash
pnpm build
pnpm start
```

## Enquiry Backend

All forms post to `/api/enquiry`, which checks the captcha, validates the fields and saves to Supabase.

1. Run the SQL in `supabase/migrations/` in the Supabase SQL Editor.
2. Create a Cloudflare Turnstile widget for the site's domains.
3. Copy `.env.example` to `.env.local` and fill it in. Add the same variables in Vercel, then redeploy.
