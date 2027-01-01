---
name: mm-solutions-theme
description: >-
  MM Solutions website design system, color/typography tokens, page archetypes,
  component recipes, form standards, and motion/accessibility rules. Use when
  creating, redesigning, or modifying any page, layout, component, form, or
  style in the MM Solutions Next.js site.
---

# MM Solutions Website Theme Template

Follow these exact tokens and patterns so all new or updated pages match the
existing site. Based on Next.js 15 App Router, Tailwind CSS (`tailwind.config.ts`),
shadcn/ui (`default` style, `neutral` base, `lucide-react` icons), and `Inter`.

> Active global CSS is `app/globals.css` (`styles/globals.css` is unused).

## 1. Color Tokens

### Brand & Accent
| Role | Token / Classes | Notes |
| --- | --- | --- |
| Primary Brand Blue | `#033097` | Headings, brand marks, active links, focus rings (`focus:border-[#033097] focus:ring-[#033097]`), icons. |
| Hero Banner Gradient | `bg-gradient-to-r from-[#033097] via-blue-600 to-blue-800` | Used on every page hero section with `text-white`. |
| Primary Blue CTA Gradient | `bg-gradient-to-r from-[#033097] to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white` | Header/modal/contact-page/enquire buttons and form headers. |
| Form Submit Gradient (Sidebar/Home) | `bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white` | User preference on `components/contact-form.tsx` — keep unless asked. |
| Footer CTA Gradient | `bg-gradient-to-r from-[#063494] via-[#1556d7] to-[#2468ed]` | Top band of `components/footer.tsx`. |
| Footer Body Gradient | `bg-gradient-to-b from-[#0d1d31] to-[#071322]` | Dark navy lower footer; focus ring offset `#08172a`. |
| Footer Wordmark Accent | `text-emerald-400` | "Solutions" under white "MM" in footer only. |
| WhatsApp Brand Green | `bg-[#25D366] hover:bg-[#1ebe57] text-white` | Fixed FAB and footer icon — keep as-is unless asked. |

### Surfaces, Borders & Text
| Role | Light Surface | Dark / Hero Surface |
| --- | --- | --- |
| Page background | `bg-white` | — |
| Band / section background | `bg-gray-50` | — |
| Soft callout box | `bg-blue-50 border border-blue-200 rounded-lg` | — |
| Subtle process section bg | `bg-gradient-to-b from-blue-50 to-purple-50` | — |
| Card / container border | `border-gray-200` | `border-white/10` (footer dividers) |
| Form input border | `border-gray-300` | — |
| Headings / strong text | `text-[#033097]` | `text-white` |
| Subcard headings | `text-gray-800` | — |
| Labels, nav, primary body | `text-gray-700` | `text-slate-200` / `text-slate-300` |
| Body prose / secondary | `text-gray-600 leading-relaxed` | `text-blue-100` (hero subtitle) |
| Muted / metadata | `text-gray-500` | `text-blue-200` (breadcrumb), `text-slate-400` (footer legal) |
| Required asterisk / error | `text-red-700` (`*`), `text-red-600` (`FormError`) | — |

Avoid introducing multi-color "rainbow" cards on new UI — stick to blue/gray
surfaces unless content specifically requires semantic status (e.g., green check
icons `CheckCircle` for benefits/success).

## 2. Typography
Font: `Inter` (`next/font/google`, `subsets: ["latin"]`) applied on `<body>` in
`app/layout.tsx`.

- **Page Hero `<h1>`:** `text-4xl md:text-5xl font-bold tracking-tight text-white mb-4`
  (legal pages: `text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3`)
- **Section `<h2>`:** `text-2xl` or `text-3xl font-bold text-[#033097]`
  (footer CTA: `text-3xl font-bold leading-tight tracking-tight md:text-4xl`)
- **Content `<h3>`:** `text-2xl font-bold text-[#033097]` (Overview) or
  `text-xl font-semibold text-[#033097] mt-8` (subsections)
- **Card / Feature `<h4>`:** `font-semibold text-[#033097]`
- **Body prose:** `text-gray-600 leading-relaxed` (or `text-gray-700 leading-relaxed` on legal/about intros)
- **Desktop top nav:** keep ALL top-level items uniform at `text-sm font-medium text-gray-700 hover:text-[#033097]` (both `<Link>` and `<Button variant="ghost">` dropdown triggers).

## 3. Shape, Elevation & Spacing
- **Buttons / CTAs / Pills / Circular icons:** `rounded-full` (form controls and secondary dialog buttons use shadcn `rounded-md`).
- **Cards, callouts & modal surfaces:** `rounded-lg`.
- **Elevation:** `shadow-sm` (header, legal card, subtle cards), `shadow-lg` (page cards, primary CTAs, WhatsApp FAB), `shadow-xl` (`ContactForm` card).
- **Section rhythm:** `py-16` (`py-12 md:py-16` on legal pages) with `container mx-auto px-4`.
- **Footer containers:** CTA band `max-w-7xl px-5 py-12 sm:px-8 md:py-14`; main grid `max-w-screen-2xl px-5 py-12 sm:px-8 lg:py-14`; bottom legal strip includes **`pb-24`** to clear the floating WhatsApp button.
- **Card padding:** `p-5 sm:p-8` (content cards), `p-4 sm:p-6` (modal/form card header & body), `p-6 sm:p-10` (legal article).

## 4. Page Archetypes (Templates)

Every page wraps in `<div className="min-h-screen bg-white">` with `<Header />`
and `<Footer />`. `<WhatsAppButton />` is mounted once globally in `app/layout.tsx`.

1. **Standard Hero Band** (shared across pages):
   ```tsx
   <section className="bg-gradient-to-r from-[#033097] via-blue-600 to-blue-800 py-16 text-white">
     <div className="container mx-auto px-4 text-center">
       <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-4">
         <Link href="/" className="hover:text-white transition-colors">Home</Link>
         <span className="mx-2">•</span>
         <span>{breadcrumb}</span>
       </nav>
       <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
         {title}
       </h1>
       {subtitle && <p className="text-xl text-blue-100">{subtitle}</p>}
     </div>
   </section>
   ```
2. **About & Certification Pages** — use `components/about-layout.tsx`:
   - Left (`w-full min-w-0 lg:flex-1`): clickable phone strip (`+91 8506070721`) + `prose prose-gray max-w-none`.
   - Right (`w-full lg:w-96 xl:w-[400px] flex-shrink-0`): sticky `lg:top-24` `<ContactForm certificationType={...} />`.
   - Do **not** render `Page ID | Last Updated` or `/placeholder.svg` images.
3. **Contact / Enquire Pages** (`app/contact/page.tsx`, `app/enquire/page.tsx`):
   - `grid lg:grid-cols-2 gap-12` inside `py-16 bg-gray-50`.
   - White cards: `min-w-0 bg-white rounded-lg shadow-lg p-5 sm:p-8`.
   - Embedded iframes (e.g., Google Maps) must have a descriptive `title` and proper spacing between attributes.
4. **Legal Pages** — use `components/legal-page-layout.tsx`:
   - Hero includes `<p className="text-sm text-blue-100">Last updated: {lastUpdated}</p>`.
   - Single centered `<article className="mx-auto max-w-4xl rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-10">`.
5. **Homepage** (`app/page.tsx`):
   - `Header` → `HeroSection` → `MainContent` (`lg:grid-cols-2 gap-12` copy + `ContactForm isHomepage`) → `ProcessSteps` → `Footer`.
   - Note: `homepage-rework` branch owns logo, hero, copy, and process-step rework; avoid duplicating edits there unless requested.

## 5. Forms Standard
All enquiry forms share backend logic and option lists:
- Hook: `useEnquiryForm` (`@/hooks/use-enquiry-form`)
- Options & Zod schema: `certificationOptions` and `enquirySchema` (`@/lib/enquiry-schema`)
- Required components: `<Turnstile key={captchaKey} />`, `<FormError message={error} />`, `<SuccessAnimation />`
- Every field **must** have:
  - A visible `<Label htmlFor={`${idPrefix}-<field>`} className="text-gray-700">` using React `useId()` (so multiple forms on a page never collide)
  - Required indicator: `<span className="text-red-700" aria-hidden="true">*</span>`
  - Appropriate `autoComplete` (`name`, `email`, `tel`, `organization`, `street-address`)
  - `border-gray-300 focus:border-[#033097] focus:ring-[#033097]`
  - `disabled={isSubmitting}`
  - For Radix `<Select>`, place `id={`${idPrefix}-<field>`}` on `<SelectTrigger>`.
- Do **not** add `transition-all duration-300` onto `<Button>` instances (it overrides the 100ms press animation).

## 6. Motion & Accessibility
- **Button press feedback** (inherited from `components/ui/button.tsx`):
  `transition-[color,background-color,border-color,box-shadow,transform] duration-100 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100`.
- **Drawer / sheet timing** (`components/ui/sheet.tsx`): `300ms` open and close with `motion-reduce:transition-none motion-reduce:animate-none`.
- **Framer Motion** (`components/success-animation.tsx`): spring `stiffness: 260, damping: 32`, respecting `useReducedMotion()`.
- **Smooth scroll** (`app/globals.css`): gated behind `(min-width: 769px) and (prefers-reduced-motion: no-preference)`.
- **Links & icon buttons:** clickable `tel:+918506070721` and `mailto:info@mmsolutions.co.in` links, `break-all` on emails inside narrow columns, `aria-label` on icon-only buttons, `focus-visible` rings on interactive footer/header controls.

## 7. Brand Details & SEO Conventions
- **Canonical base URL:** `https://www.mmsolutions.co.in` (always include `www`).
- **Phone:** `+91 8506070721` (`tel:+918506070721`)
- **Email:** `info@mmsolutions.co.in` (`mailto:info@mmsolutions.co.in`)
- **Address:** `217, LSC, Jaina Tower-III, A1 Janakpuri, New Delhi-110058, India`
- **Root metadata:** `app/layout.tsx` defines `metadataBase`, default `title`, `description`, and `alternates: { canonical: "./" }`. Do not accidentally override the homepage title in `app/page.tsx` unless intentionally changing the live title.
- **New routes:** add the path to `app/sitemap.ts`.

## 8. Verification Checklist Before Finishing UI Changes
1. Run `npx tsc --noEmit` (must exit `0`; `next.config.mjs` ignores build-time TS errors).
2. Run `npm run build` for layout/route/metadata changes.
3. Confirm footer `pb-24` still clears the floating WhatsApp button on mobile and desktop.
4. Confirm no `Page ID`, `Last Updated` (except legal pages), or `/placeholder.svg` was introduced.
