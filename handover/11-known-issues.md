# Known Issues

## Current (Post Foundation)
- Category selector still uses legacy cat() in some places instead of fully migrated catX().
- No archetype-specific rendering yet — all categories show the same generic dimension form (to be fixed in Step 2).
- Bundle hiding not implemented — trades still appear in suggestions even after adding an assembly that bundles them.
- Category scopes not yet separated from project scope.
- Parametric rate library is skeleton only — needs full 2025 Australian rates.
- No variation management UI.
- PDF export not implemented.

## Architectural Notes
- Never guess rates. All numbers must be realistic for Australian market (Sydney/Melbourne 2025).
- Assemblies = bundlers. Trades inside bundles cannot be added standalone once the assembly is present.
- Compliance items rarely have complex dimensions.
- Element items (walls) are almost always linear-metres based.

These will be resolved systematically via the 6 steps in 13-phase-2-rollout.md.

Updated after Phase 2 foundation complete.
