# MM Solutions — Project Design & Engineering Guardrails

For any UI, page, component, form, or styling change, load and follow the
`mm-solutions-theme` skill (`.agents/skills/mm-solutions-theme/SKILL.md`).

## Non-Negotiable Constraints
- **Brand primary blue:** `#033097` (do not introduce new competing brand colors).
- **Preserve the WhatsApp FAB** (`components/whatsapp-button.tsx`): keep `#25D366`
  / hover `#1ebe57` with white icon/label, bottom-right fixed position, and footer
  `pb-24` clearance unless explicitly asked to change it.
- **Preserve the orange Submit button gradient** in `components/contact-form.tsx`
  (`from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600`)
  unless explicitly asked to change it.
- **No placeholder/template artifacts:** do not add `Page ID | Last Updated`
  lines or `/placeholder.svg` images to user-facing pages.
- **Canonical domain:** always use `https://www.mmsolutions.co.in` (with `www`)
  for `metadataBase`, canonicals, `sitemap.ts`, `robots.ts`, and JSON-LD.
- **Active stylesheet:** edit `app/globals.css` only (ignore `styles/globals.css`).
- **Verify types:** run `npx tsc --noEmit` after edits — `next.config.mjs` sets
  `ignoreBuildErrors: true`, so `next build` alone will hide TypeScript errors.
