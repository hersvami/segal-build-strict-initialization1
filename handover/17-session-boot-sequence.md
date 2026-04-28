# 17 — Session Boot Sequence

> **AI INSTRUCTION:** Read this file first. Follow these exact steps. Do not skip any step. Do not form your own conclusions about which files are correct — verify everything against the repo via the API.

---

## THE ONLY URL THAT WORKS (never truncates)

```javascript
https://api.github.com/repos/hersvami/phase-2-rollout-execution/contents/{path}?ref=universal-estimator-engine
```

The response is JSON:
```json
{
  "name": "App.tsx",
  "size": 11565,
  "content": "aW1wb3J0IH...base64string...",
  "encoding": "base64"
}
```

**To get the file content:**
1. Extract the `"content"` field
2. Decode it from base64 to UTF-8 text
3. Save via `create_file`

**DO NOT use this URL (it truncates files >3KB):**
```
https://raw.githubusercontent.com/hersvami/phase-2-rollout-execution/universal-estimator-engine/{path}
```

---

## Step 1: Discover all repo files

Fetch every directory:

```javascript
src/
src/components/
src/components/variationBuilder/
src/components/report/
src/utils/
src/utils/pricing/
src/utils/ai/
src/utils/categories/
src/logic/
src/types/
src/constants/
```

For each, use the API URL above. Record every `"name"` and `"size"` from each response.

---

## Step 2: Compare against disk

```javascript
list_files .
list_files src/
list_files src/components/
list_files src/components/variationBuilder/
list_files src/components/report/
list_files src/utils/
list_files src/utils/pricing/
list_files src/utils/ai/
list_files src/utils/categories/
list_files src/logic/
list_files src/types/
list_files src/constants/
```

For every file where:
- `name` exists in repo but is missing from disk → refetch
- `size` in repo differs from disk size → refetch (disk is truncated)

---

## Step 3: Fetch and save each missing/truncated file

```javascript
web_fetch -> https://api.github.com/repos/hersvami/phase-2-rollout-execution/contents/{path}?ref=universal-estimator-engine
// Decode the "content" field from base64
// Save via create_file
```

---

## Step 4: Verify every file is complete

```javascript
read_file {path} with offset near end of file
```

Every file must end at a valid boundary:
- `.ts` / `.tsx` files: must end with `}`, `];`, `);` or a blank line
- `.css` files: must end with a blank line
- `.html` files: must end with a blank line
- `.json` files: must end with `}`

If the file ends mid-statement, it is truncated. Refetch via the API URL and decode again.

---

## Step 5: Build

```javascript
build_project
```

If build fails, read the error. It will say which import could not be resolved. That file is missing or truncated. Refetch it via the API URL and decode again.

---

## Files to start with (core logic, verify first)

| File | Why |
|---|---|
| `src/utils/ai/tradeAnalyser.ts` | Gemini cascade logic |
| `src/utils/services.ts` | Gemini model fallback + Cloudinary |
| `src/utils/pricing/estimatorEngine.ts` | Universal Estimator Engine |
| `src/utils/pricing/parametricUnits.ts` | Rate library Part 1 |
| `src/utils/pricing/parametricUnitsPart2.ts` | Rate library Part 2 (was previously truncated) |
| `src/types/domain.ts` | All domain types |
| `src/App.tsx` | Main app component (was previously reconstructed, not fetched) |

---

## Files to ignore (already repo-exact from previous session)

These files were verified complete. Do not refetch unless build fails.

```
src/constants/companies.ts
src/utils/cn.ts
src/utils/helpers.ts
src/logic/state.ts
src/main.tsx
src/index.css
src/utils/pdfGenerator.ts
src/utils/categories/types.ts
src/utils/categories/core.ts
src/utils/categories/corePart2.ts
src/utils/categories/corePart3.ts
src/utils/categories/extended.ts
src/utils/pricing/engine.ts
src/utils/pricing/scopeRecogniser.ts
src/utils/pricing/baselineMultipliers.ts
src/utils/pricing/tradeChain.ts
src/utils/pricing/quoteCalculator.ts
src/utils/ai/tradeNormaliser.ts
src/types/appState.ts
src/components/VariationBuilder.tsx
All 21 files in src/components/variationBuilder/
All 6 files in src/components/report/
All 10 root files in src/components/
src/components/welcomeMessages.ts
index.html
package.json
vite.config.ts
tsconfig.json
.gitignore
```

---

## Rules

1. **Only use the API URL** (`/contents/{path}?ref=universal-estimator-engine`) for fetching. Never use raw.githubusercontent.com.
2. **Always decode `content` from base64.** The response JSON has `"encoding": "base64"`.
3. **Always verify file tails** by reading the last 5 lines. If truncated, refetch.
4. **Do not write custom code** to replace missing files. Only write original code if explicitly asked to implement new features.
5. **Compare sizes** between repo API response (`"size"` field) and your saved file. If they differ, refetch.
