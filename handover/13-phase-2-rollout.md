# Phase 2 Rollout Plan — The Bathroom Problem

## The Problem
The original "Bathroom Problem" has evolved. The approved direction is now:
1. **Do not hide or block trades** just because they commonly relate to an assembly.
2. Keep `bundles` only as **soft AI hints / metadata**, not as UI control logic.
3. Use **one intelligent recognition pass** to detect all relevant trades for the specific project.
4. Pre-fill each detected trade with project-specific items, then let the builder edit, remove, or add more.
5. Generate a **trade-specific scope** for each trade card — never paste the full project narrative into every trade.
6. Respect completely different dimension models per archetype:
   - **Assembly** (Bathroom): floor-area + wet-area-count + fixture-count
   - **Trade** (Electrical): point-count + circuit-count + panel-count
   - **Element** (Internal Walls): linear-metres + height (fixed 2.7m) + no-width
   - **Compliance** (Fire Safety): unit-count only (smoke alarms have no dimensions)

Current Phase 1 code assumes a single "questions + dimensions" model. The new catX() constructor and archetype flags exist but the UI, engine, and BoQ have not yet been updated to consume them fully.

## 6-Step Execution Plan (Greenlit)

**Step 1: Trade Recognition, Add Flow & Scope Specificity** (✅ Completed, refined)
- One AI recognition call now returns all relevant trades for the project in one pass.
- `bundles` remain in the data model only as soft AI hints; they no longer drive hiding or blocking in the UI.
- Detected trade IDs are normalised against the real category registry (`internalWalls`, `windowsDoors`, `fireSafety`, etc.) before rendering.
- Duplicate detections are merged so "Add" and "Add All" only work against unique, valid categories.
- Each detected trade now gets a short **trade-specific scope**; if AI returns an over-broad project narrative, the app replaces it with a tighter trade summary.
- Bathroom questions were expanded to include **Shower Screen** selection.
- Windows/doors and fire-safety parametric unit category IDs were aligned with real category IDs so pre-fills flow correctly.
- **Builder-visible outcomes:**
  1. No silently unaddable detected trades
  2. No duplicate add-all behaviour
  3. Trade cards show project-specific trade work, not full-project copy/paste
  4. Bathroom details capture shower-screen intent earlier

**Step 2: Archetype-Specific Dimension & Question Engine**
- Replace generic dimension form with archetype-aware renderer.
- Use `dimensionMode` from WorkCategory:
  - 'area-based', 'linear', 'count-only', 'fixture-mix', 'compliance-count'
- Create dedicated input components per mode (no forcing area on smoke alarms).
- Migrate the 4 pilot categories to use their specific question sets.
- Honour `usesParametric` and `supportsPcItems`.

**Step 3: Project Scope vs Category Scope Separation**
- Global "Project Scope" field (AI polished narrative — saved at project level).
- Each category gets its own short, professional "Category Scope" auto-generated from its specific answers.
- Never copy project scope into categories.
- Add AI "Polish Category Scope" button per category.

**Step 4: Realistic Parametric Library Expansion**
- Expand core.ts and extended.ts with 2025 Australian rates.
- Bathroom assembly: realistic tiling, waterproofing, plumbing packages.
- Electrical: power points ($85–$165), GPOs, safety switches.
- Internal Walls: gyprock, insulation, painting per linear metre.
- Fire Safety: smoke alarm install + compliance cert.
- All rates marked "Editable default — verify with current Rawlinsons or supplier quote".
- Add unit tests for pricing engine.

**Step 5: BoQ Engine & Variation Management**
- Update Bill of Quantities to group by archetype.
- Support variations (add variation items with before/after pricing).
- Parametric recalculation on any dimension change.
- Visual diff for variations.
- Export to PDF with professional Australian formatting.

**Step 6: Polish, Testing & Documentation**
- Full end-to-end test with Bathroom + Electrical + Internal Walls + Fire Safety example.
- Fix all items from 09-required-fixes.md and 11-known-issues.md.
- Update all handover docs.
- Performance audit (keep under 300 lines per file).
- Prepare for deployment.

**Workflow Discipline**
- One focused commit per step.
- After each step: run `npm run build`, verify success via tool, update relevant handover/*.md, then STOP.
- Never claim a build passed without running `build_project`.
- Never invent file paths — always verify with list_files first.
- If ambiguity, stop and ask user.

This plan is approved. Begin only on explicit greenlight for Step 1.
