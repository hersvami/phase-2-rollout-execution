# Data Types — Phase 2

## Core Types

```ts
export type Archetype = 'assembly' | 'trade' | 'element' | 'compliance';

export type DimensionMode =
  | 'area-based'
  | 'linear'
  | 'count-only'
  | 'fixture-mix'
  | 'compliance-count';

export interface WorkCategory {
  id: string;
  name: string;
  archetype: Archetype;
  dimensionMode: DimensionMode;
  usesParametric: boolean;
  supportsPcItems: boolean;
  bundles?: string[]; // soft AI hints / common related trades only
  baseRate?: number;
  unit?: string;
  questions: string[];
  description: string;
}

export interface Project {
  id: string;
  name: string;
  scope: string; // Global PROJECT narrative
  floorArea: number;
  storeys: number;
  siteAccess: 'easy' | 'moderate' | 'difficult';
  ceilingHeightM: number;
  categories: CategoryInstance[];
  variations: Variation[];
  geminiKey: string;
}

export interface CategoryInstance {
  id: string;
  categoryId: string;
  archetype: Archetype;
  scope: string; // Short CATEGORY / TRADE scope (auto-generated)
  dimensions: Record<string, number | string>;
  lines: QuoteLine[];
  isTemplate?: boolean; // manual room template only
}

export interface QuoteLine {
  id: string;
  description: string;
  unit: string;
  quantity: number;
  rate: number;
  total: number;
  isParametric?: boolean;
  parametricKey?: string;
  isVariation?: boolean;
}
```

**Key Rules:**
- `dimensionMode` is sacred — never ask for width on Internal Walls, never ask area for smoke alarms.
- `bundles` are metadata only in the current trade-first workflow. They do not hide, block, or auto-price categories.
- Room assemblies (Bathroom, Kitchen, Laundry, Toilet/WC) remain manual templates only unless the builder explicitly adds them.
- Category/trade scope is derived per category, never copies the global project scope wholesale.
- Baseline `ceilingHeightM` is a project default for painting, internal walls, ceilings, cladding and insulation, with per-trade overrides allowed in Details.
- All rates remain editable defaults with the note: "Verify against current Rawlinsons edition or supplier quotes."

See `handover/04-pricing-categories.md` for the category structure and `handover/13-phase-2-rollout.md` for the current trade-first rollout direction.
