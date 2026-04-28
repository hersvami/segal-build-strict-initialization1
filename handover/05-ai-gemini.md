# 05 — AI & Gemini (FREE Tier Only)

> **⚠️ STOP — CRITICAL RULES:**
> 1. **You do NOT have access to the code** — you MUST ask the user for files
> 2. **NEVER create from scratch** — ask "Please provide: [filename]" first
> 3. **READ before editing** — never overwrite without reading
> 4. **FREE TIER ONLY** — no paid Gemini models, no billing
>
> **AI INSTRUCTION:** Read this module if you need to work on AI features.

---

## Other Modules You May Need
- Pricing categories: `handover/04-pricing-categories.md`
- Data types: `handover/06-data-types.md`

## Files To Request
- `src/utils/services.ts` — main AI logic
- `src/components/variationBuilder/ScopeStep.tsx` — UI that calls AI
- `src/utils/pricing/scopeRecogniser.ts` — keyword fallback

---

## Free Model Cascade
| Priority | Model | Free RPM | Free RPD | Quality |
|---|---|---|---|---|
| 1st | gemini-2.5-flash | 10 | 250 | Best free quality |
| 2nd | gemini-2.5-flash-lite | 15 | 1,000 | Most generous quota |
| 3rd | gemini-1.5-flash | 15 | 1,500 | Legacy — highest daily |
| 4th | Keyword fallback | ∞ | ∞ | No API needed |

### How Cascade Works
1. App tries gemini-2.5-flash first
2. If 429 or 503: tries next model
3. If ALL models fail: keyword matching
4. After 65 seconds, rate-limited models are retried

## Getting Your Free API Key
1. Go to https://aistudio.google.com/apikey
2. Sign in with any Google account
3. Click "Create API Key"
4. Copy the key — **No credit card required**

## AI Features
- **Scope Recognition:** AI identifies categories from scope text
- **Scope Polishing:** AI rewrites rough notes into professional scope
- **Category Classification:** AI maps free-text to 43 categories
