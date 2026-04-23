# Current Features

## Phase 1.0 — Complete
- Multi-line project scope textarea with AI "Polish with Gemini" button
- Persistent Gemini API key input (saved to localStorage with "Restored from previous session" badge)
- Baseline project stepper (Quoted Area, Storeys, Site Access Difficulty, Default Ceiling Height)
- Parametric units library for trade-first BoQ pricing (m², lm, ea, allow)
- Full BoQ (Bill of Quantities) editor with add/remove lines, rates, subtotals
- Basic pricing engine wired to parametric library
- "Recognise Categories" button that suggests relevant Work Categories from scope text
- Add Category with archetype awareness (but UI not yet fully consuming it)
- **Welcome Message System:** 5-channel delivery (Gmail, Mail App, Copy, WhatsApp, SMS) with approved professional email body including company header (ABN, Licence), project details, customer email as project/login address, portal access credentials, "What Happens Next" workflow, and portal features list. The send modal now renders the full email body in an on-screen preview instead of a compact summary card.

## Phase 2 Foundation — Complete
- New archetype system: 'assembly' | 'trade' | 'element' | 'compliance'
- Extended WorkCategory interface with:
  - dimensionMode
  - usesParametric
  - supportsPcItems
  - bundles: string[] (kept only as soft AI metadata)
- New `catX()` constructor for Phase 2 categories
- 4 pilot categories fully defined:
  - Bathroom Renovation (manual room template / assembly archetype)
  - Electrical Services (trade)
  - Internal Wall Linings (element)
  - Fire Safety Compliance (compliance)
- UX improvements:
  - Recognise Categories shows feedback pill with count
  - One AI pass returns trade-specific summaries and pre-filled BoQ items
  - Manual room templates are clearly labelled as non-priced by default in the browser/add flow

## Phase 2 Architectural Alignment (Locked In)
- **Trade-First Recognition:** AI detects independent priced trades only. Bathroom, Kitchen, Laundry and Toilet/WC remain manual templates only.
- **Trade-Specific Scope Text:** Each trade gets its own focused scope summary instead of inheriting the full project narrative.
- **Manual Room Templates:** Assemblies remain available for planning notes and question packs, but they do not create duplicate priced lines by default.
- **Baseline Height:** Project baseline now includes default ceiling height, used as a starting point for painting, internal walls, ceilings, cladding and insulation.
- **Bathroom Question Coverage:** Bathroom details now explicitly ask for shower-screen type in addition to tile extent, tile finish, vanity and fixtures.
- **Failover Image Pipeline:** Explicit base64 execution fallback routines when cloud connectivity interruptions occur.

## Not Yet Implemented
- Full trade-by-trade enrichment pass for every category’s AI pre-fills and suggestion logic
- Full Rawlinsons-aligned rate audit across all categories
- PDF export with professional formatting

See 13-phase-2-rollout.md for the exact next steps.
