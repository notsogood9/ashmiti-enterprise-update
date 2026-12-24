# Archived Unused Code

This folder stores components removed from active `src/` builds because they currently have zero imports across the site. They are excluded from `tsconfig.json` and `eslint.config.mjs` so they do not affect builds, type-checking, or linting, while staying preserved for future reuse.

## Archived Files

| File | Original Path | Purpose | Why Archived |
| --- | --- | --- | --- |
| `missionVision.tsx` | `src/app/componets/missionVision.tsx` | "Our Values / What Drives Us Forward" 4-card grid + Mission & Vision two-column cards | Replaced during the About Us page restructure (`src/app/aboutus/page.tsx`) |
| `whatWeDo.tsx` | `src/app/componets/whatWeDo.tsx` | "Reduce. Renew. Reuse." sustainability overview + "Our Belief" card | Superseded by `src/app/componets/HomeWhatWeDo.tsx` on the homepage |

## How to Restore

1. Copy or move the file back into `src/app/componets/`.
2. Import and render it in the desired page (for example `src/app/aboutus/page.tsx`).
3. Run `npm run typecheck && npm run lint` to verify.
