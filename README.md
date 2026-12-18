# The Product Chronicle

An authentic archival **broadsheet newspaper UI** for product intelligence—built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS + shadcn/ui**, **Recharts**, **Live Wikipedia Verification**, and **Firebase Genkit (`@genkit-ai/google-genai`)**.

---

## Sliding Broadsheet Structure

Every product inquiry prints a 5-sheet stacked newspaper edition you can slide across via page tabs, corner turn buttons, `←` / `→` arrow keys, or horizontal touch swipe:

1. **Page 1 — Front Page:** Product classification banner (what type of product it is), specimen plate, lead story, at-a-glance fact ledger, and verified source citations.
2. **Page 2 — Materials & Craft:** Core materials/composition breakdown and step-by-step manufacturing chronicle (*how it is made*).
3. **Page 3 — Inventor & Fame:** Creator/founder history, debut timeline, origin location, headline milestones, and cultural impact.
4. **Page 4 — Public Verdict:** Print-ink Product DNA & Sentiment Pulse charts, viral alerts, executive summaries, filterable customer dispatches, and the **Correspondent Q&A Desk**.
5. **Page 5 — Comparison Ledger:** Side-by-side broadsheet comparison for up to 3 products across materials, origin, fame, and sentiment.

---

## Accuracy & Verification Pipeline

- **Curated Verified Archive:** Audited dossiers (`iPhone 15 Pro`, `Baldur's Gate 3`, `Tesla Model 3`, `Starbucks`, `Sony WH-1000XM5`, `Rolex Submariner`).
- **Live Wikipedia Lookup (`src/lib/wiki-lookup.ts`):** Queries any product outside the curated archive live from Wikipedia with clickable citations—never inventing fake facts if no verified record exists.
- **Optional Gemini 2.5 Flash Structuring (`GEMINI_API_KEY`):** Configure `.env` with `GEMINI_API_KEY` to enable live Genkit dossier structuring, summaries, topic mining, and conversational Q&A.

---

## Commands

```bash
npm install
npm run dev       # http://localhost:9002
npm run typecheck # tsc --noEmit
npm run build     # production Next.js build
```
