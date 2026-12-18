---
name: project-guard
description: Enforce ReviewSphere AI architectural guardrails, edge-case checks, strict TypeScript/build gates, and live browser verification after every code change.
---

# ReviewSphere AI — Project Guard Skill

Run through this checklist on every feature addition, refactor, or bug fix in **ReviewSphere AI** (`Next.js 15 App Router + TypeScript + Tailwind + Recharts + Genkit`).

## 1. Architecture & Boundaries
- Keep [`src/app/page.tsx`](../../../src/app/page.tsx) as a thin view/state shell. Place domain logic in `src/lib/` (`review-engine.ts`, `export.ts`), types in `src/types/`, datasets in `src/data/`, server boundaries in `src/ai/`, and UI components in `src/components/{layout,hero,dashboard,ui}/`.
- Never import server-only Genkit flows directly into client components without passing through `'use server'` actions in `src/ai/actions.ts`.
- Never place raw mock arrays directly inside presentation charts (`SentimentDistribution`, `ReviewDNAChart`); pass typed `ProductAnalysis` slices as props.

## 2. State, Async & AI Edge-Case Rules
- **No stale React state in event handlers:** Whenever a button/chip sets an input and triggers an async search/submit in the same click, pass the string directly as `queryOverride` instead of reading React state on the same render tick.
- **Race-condition guards:** Guard async transitions with sequence IDs (`requestSeqRef`) and unmount checks (`mountedRef`) so stale responses never overwrite newer queries.
- **Zod + Null safety on Genkit flows:** Every flow in `src/ai/flows/*.ts` must enforce `.trim().min(1)` on required strings/arrays and explicitly check `if (!output) throw ...` instead of `output!`.
- **Dual-mode AI resilience:** Always check `isGeminiConfigured()` before calling Gemini flows and fall back cleanly to `src/lib/review-engine.ts` if the API key is missing or a request fails.

## 3. UI, Motion & Accessibility Rules
- Every non-submit `<button>` must include `type="button"`. Every icon-only button must include `aria-label`.
- Avoid `@keyframes pulse` in `globals.css` (use `@keyframes pulse-slow`) so Tailwind's `animate-pulse` is never overridden.
- Use GPU-accelerated `transform` / `opacity` animations only, and keep `@media (prefers-reduced-motion: reduce)` fallbacks intact.
- Keep `html` / `body` free of horizontal overflow on both `390x844` mobile and `1440x900` desktop viewports.

## 4. Mandatory Verification Commands
After any edit:
1. `npm run typecheck` (`tsc --noEmit`) — must exit `0` with zero errors (`next.config.ts` must NOT re-enable `typescript.ignoreBuildErrors`).
2. `npm run build` (`next build`) — must exit `0` on Windows and Unix.
3. Verify affected user flows (`Hero -> Quick-Pick / Search -> Dashboard -> Filter Tabs -> AI Assistant -> Battle Arena -> Export`) in a live browser at desktop (`1440x900`) and mobile (`390x844`) with zero console errors.
