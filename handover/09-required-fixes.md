# Required Fixes — Do Not Re-break These

## Critical
1. **Add button must never be fully blocked.** Even on duplicate categories, show amber "Add Anyway" with tooltip explaining the architectural implication.
2. **Gemini key persistence** — must restore with "Restored from previous session" badge. Never lose on refresh.
3. **Project scope is GLOBAL** — do not copy the polished narrative into individual category scopes.
4. **Dimension audit** — honour dimensionMode per archetype. No generic "length x width" for all categories.
5. **Bundle logic** — when Bathroom (assembly) is added, Plumbing/Tiling/Waterproofing must be completely removed from suggestions (not just warned).

## UX
- Recognise Categories button must show count of recognised items in a pill.
- All monetary values in AUD with $ symbol and proper formatting.
- Rates must show disclaimer tooltip: "Editable default — verify against current Rawlinsons or supplier quotes (2025 rates)"

## Technical
- Keep every React component/file under 300 lines (except data files).
- Use cn() utility for all conditional classes.
- All state must survive page refresh via localStorage where appropriate.
- Pricing engine must recalculate totals on ANY dimension change.

These have been fixed in the foundation but must not regress during Phase 2 rollout.
