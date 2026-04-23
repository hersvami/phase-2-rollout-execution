/* ─── Segal Build — Parametric Unit Library ───────────────────────────────────
 * Rawlinsons 2025 methodology rates — labour + materials per unit, ex GST.
 * All rates are EDITABLE DEFAULTS — verify against current Rawlinsons edition
 * or supplier quotes before issuing to clients.
 * ─────────────────────────────────────────────────────────────────────────── */

export type ParametricUnit = {
  id: string;
  categoryId: string;
  label: string;
  description: string;
  unit: 'each' | 'lm' | 'm2' | 'allow';
  rate: number;        // AUD inc. labour & materials, ex GST
  trade: string;
  defaultQty?: number;
};

export const PARAMETRIC_UNITS: ParametricUnit[] = [

  // ─── ELECTRICAL ────────────────────────────────────────────────────────────
  { id: 'el-gpo-double',    categoryId: 'electrical', label: 'Double GPO (power point)',      description: 'Supply & install double GPO',                    unit: 'each',  rate: 110,  trade: 'Electrical',  defaultQty: 4 },
  { id: 'el-gpo-usb',       categoryId: 'electrical', label: 'USB GPO (double + USB)',        description: 'Supply & install double GPO with USB charging',  unit: 'each',  rate: 145,  trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-downlight',     categoryId: 'electrical', label: 'LED Downlight',                 description: 'Supply & install dimmable LED downlight',        unit: 'each',  rate: 85,   trade: 'Electrical',  defaultQty: 6 },
  { id: 'el-switch',        categoryId: 'electrical', label: 'Light Switch (single)',          description: 'Supply & install single gang light switch',      unit: 'each',  rate: 65,   trade: 'Electrical',  defaultQty: 2 },
  { id: 'el-switch-2g',     categoryId: 'electrical', label: 'Light Switch (double gang)',     description: 'Supply & install double gang light switch',      unit: 'each',  rate: 75,   trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-exhaust-fan',   categoryId: 'electrical', label: 'Exhaust Fan (ducted)',           description: 'Supply & install exhaust fan ducted to outside', unit: 'each',  rate: 350,  trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-heat-lamp',     categoryId: 'electrical', label: 'Bathroom Heat Lamp / Fan Unit', description: 'Supply & install 3-in-1 heat lamp, fan, light',  unit: 'each',  rate: 450,  trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-smoke-alarm',   categoryId: 'electrical', label: 'Smoke Alarm (240V)',            description: '240V photoelectric interconnected smoke alarm',  unit: 'each',  rate: 150,  trade: 'Electrical',  defaultQty: 2 },
  { id: 'el-data-cat6',     categoryId: 'electrical', label: 'Data Point (Cat6)',             description: 'Cat6 data point — wired to patch panel',        unit: 'each',  rate: 195,  trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-tv-point',      categoryId: 'electrical', label: 'TV Antenna Point',              description: 'Supply & install TV antenna outlet',             unit: 'each',  rate: 120,  trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-outside-light', categoryId: 'electrical', label: 'External Light Point',          description: 'Supply & install external light fitting',        unit: 'each',  rate: 195,  trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-sensor-light',  categoryId: 'electrical', label: 'Sensor Light (security)',       description: 'Supply & install motion sensor security light',  unit: 'each',  rate: 220,  trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-switchboard',   categoryId: 'electrical', label: 'Switchboard Upgrade',           description: 'Upgrade switchboard with safety switches',       unit: 'allow', rate: 2200, trade: 'Electrical',  defaultQty: 1 },
  { id: 'el-circuit',       categoryId: 'electrical', label: 'New Power Circuit',             description: 'Run new dedicated power circuit from board',     unit: 'each',  rate: 380,  trade: 'Electrical',  defaultQty: 1 },

  // ─── PLUMBING & DRAINAGE ───────────────────────────────────────────────────
  { id: 'pl-water-pt',      categoryId: 'plumbing', label: 'Water Point (Rough-In)',          description: 'Rough-in hot or cold water service point',       unit: 'each',  rate: 180,  trade: 'Plumbing',    defaultQty: 3 },
  { id: 'pl-drain-pt',      categoryId: 'plumbing', label: 'Drainage Point (Rough-In)',       description: 'Rough-in waste drainage point',                  unit: 'each',  rate: 220,  trade: 'Plumbing',    defaultQty: 3 },
  { id: 'pl-toilet-suite',  categoryId: 'plumbing', label: 'Toilet Suite (Back-to-Wall)',     description: 'Supply & install back-to-wall toilet suite',     unit: 'each',  rate: 650,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-shower-mixer',  categoryId: 'plumbing', label: 'Shower Mixer + Rose',             description: 'Supply & install shower mixer tap + shower rose',unit: 'each',  rate: 380,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-basin-mixer',   categoryId: 'plumbing', label: 'Basin Mixer Tap',                 description: 'Supply & install basin mixer tapware',           unit: 'each',  rate: 280,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-floor-waste',   categoryId: 'plumbing', label: 'Floor Waste',                     description: 'Supply & install chrome floor waste grate',      unit: 'each',  rate: 120,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-hw-sys',        categoryId: 'plumbing', label: 'Hot Water System (26L Gas)',       description: 'Supply & install continuous flow gas HW system', unit: 'allow', rate: 2500, trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-hw-elec',       categoryId: 'plumbing', label: 'Hot Water System (Electric)',      description: 'Supply & install electric storage HW system',    unit: 'allow', rate: 1800, trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-pressure-test', categoryId: 'plumbing', label: 'Pressure Test',                   description: 'Pressure test all new plumbing lines',           unit: 'allow', rate: 250,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-garden-tap',    categoryId: 'plumbing', label: 'Garden Tap (External)',            description: 'Supply & install external garden tap hose cock', unit: 'each',  rate: 180,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-washing-taps',  categoryId: 'plumbing', label: 'Washing Machine Taps',            description: 'Supply & install cold + hot washing machine taps',unit: 'each', rate: 220,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'pl-isolation-valve',categoryId:'plumbing', label: 'Isolation Valve',                 description: 'Supply & install inline isolation valve',        unit: 'each',  rate: 85,   trade: 'Plumbing',    defaultQty: 2 },
  { id: 'pl-gas-bayonet',   categoryId: 'plumbing', label: 'Gas Bayonet Point',               description: 'Supply & install gas bayonet outlet',            unit: 'each',  rate: 280,  trade: 'Plumbing',    defaultQty: 1 },

  // ─── TILING ────────────────────────────────────────────────────────────────
  { id: 'tl-floor-std',     categoryId: 'tiling', label: 'Floor Tile (Standard Ceramic)',     description: 'Supply & lay standard ceramic floor tiles',      unit: 'm2',    rate: 95,   trade: 'Tiling',      defaultQty: 5 },
  { id: 'tl-floor-prem',    categoryId: 'tiling', label: 'Floor Tile (Rectified Porcelain)',  description: 'Supply & lay rectified porcelain floor tiles',   unit: 'm2',    rate: 145,  trade: 'Tiling',      defaultQty: 5 },
  { id: 'tl-wall-std',      categoryId: 'tiling', label: 'Wall Tile (Standard Ceramic)',      description: 'Supply & lay standard ceramic wall tiles',       unit: 'm2',    rate: 105,  trade: 'Tiling',      defaultQty: 10 },
  { id: 'tl-wall-prem',     categoryId: 'tiling', label: 'Wall Tile (Large Format Premium)',  description: 'Supply & lay large format premium wall tiles',   unit: 'm2',    rate: 165,  trade: 'Tiling',      defaultQty: 10 },
  { id: 'tl-waterproof',    categoryId: 'tiling', label: 'Waterproofing Membrane',            description: 'Class III liquid membrane per AS3740',           unit: 'm2',    rate: 55,   trade: 'Tiling',      defaultQty: 5 },
  { id: 'tl-tile-trim',     categoryId: 'tiling', label: 'Tile Trim / Edge Strip',            description: 'Supply & install aluminium tile trim',           unit: 'lm',    rate: 25,   trade: 'Tiling',      defaultQty: 6 },
  { id: 'tl-grout-seal',    categoryId: 'tiling', label: 'Grout Sealer',                      description: 'Apply grout sealer to all tiled surfaces',       unit: 'm2',    rate: 12,   trade: 'Tiling',      defaultQty: 10 },
  { id: 'tl-shower-screen', categoryId: 'tiling', label: 'Frameless Shower Screen',           description: 'Supply & install frameless shower screen',       unit: 'each',  rate: 1800, trade: 'Tiling',      defaultQty: 1 },

  // ─── WATERPROOFING ─────────────────────────────────────────────────────────
  { id: 'wp-liquid-mem',    categoryId: 'waterproofing', label: 'Liquid Membrane (Class III)', description: 'Liquid membrane per AS3740 — floor + junctions', unit: 'm2',   rate: 55,   trade: 'Waterproofing', defaultQty: 8 },
  { id: 'wp-sheet-mem',     categoryId: 'waterproofing', label: 'Sheet Membrane',              description: 'Sheet membrane for wet area floor',             unit: 'm2',    rate: 65,   trade: 'Waterproofing', defaultQty: 5 },
  { id: 'wp-bond-breaker',  categoryId: 'waterproofing', label: 'Bond Breaker Tape',           description: 'Bond breaker tape at wall/floor junctions',     unit: 'lm',    rate: 18,   trade: 'Waterproofing', defaultQty: 10 },
  { id: 'wp-flood-test',    categoryId: 'waterproofing', label: 'Flood Test',                  description: 'Flood test all waterproofed areas',             unit: 'allow', rate: 180,  trade: 'Waterproofing', defaultQty: 1 },

  // ─── PAINTING ──────────────────────────────────────────────────────────────
  { id: 'pt-walls-int',     categoryId: 'painting', label: 'Interior Wall Paint (2 coat)',    description: 'Two coats premium acrylic — walls',              unit: 'm2',    rate: 18,   trade: 'Painting',    defaultQty: 40 },
  { id: 'pt-ceiling',       categoryId: 'painting', label: 'Ceiling Paint (2 coat)',          description: 'Two coats ceiling white — ceilings',             unit: 'm2',    rate: 15,   trade: 'Painting',    defaultQty: 15 },
  { id: 'pt-trim-door',     categoryId: 'painting', label: 'Door + Trim Paint',               description: 'Paint doors, architraves, skirting',             unit: 'each',  rate: 120,  trade: 'Painting',    defaultQty: 2 },
  { id: 'pt-walls-ext',     categoryId: 'painting', label: 'Exterior Wall Paint (2 coat)',    description: 'Two coats exterior acrylic — external walls',    unit: 'm2',    rate: 28,   trade: 'Painting',    defaultQty: 20 },
  { id: 'pt-prep',          categoryId: 'painting', label: 'Surface Prep & Fill',             description: 'Prep, fill, sand all surfaces before paint',     unit: 'm2',    rate: 8,    trade: 'Painting',    defaultQty: 40 },

  // ─── FLOORING ──────────────────────────────────────────────────────────────
  { id: 'fl-carpet',        categoryId: 'flooring', label: 'Carpet + Underlay',               description: 'Supply & lay carpet with premium underlay',      unit: 'm2',    rate: 65,   trade: 'Flooring',    defaultQty: 12 },
  { id: 'fl-timber-eng',    categoryId: 'flooring', label: 'Engineered Timber Floor',         description: 'Supply & lay engineered timber flooring',        unit: 'm2',    rate: 120,  trade: 'Flooring',    defaultQty: 15 },
  { id: 'fl-vinyl-plank',   categoryId: 'flooring', label: 'Vinyl Plank (LVP)',               description: 'Supply & lay luxury vinyl plank flooring',       unit: 'm2',    rate: 75,   trade: 'Flooring',    defaultQty: 15 },
  { id: 'fl-tile',          categoryId: 'flooring', label: 'Floor Tiles (Flooring)',           description: 'Supply & lay ceramic/porcelain floor tiles',     unit: 'm2',    rate: 95,   trade: 'Flooring',    defaultQty: 10 },
  { id: 'fl-subfloor-prep', categoryId: 'flooring', label: 'Subfloor Prep & Levelling',       description: 'Prepare and level subfloor before covering',     unit: 'm2',    rate: 35,   trade: 'Flooring',    defaultQty: 15 },

  // ─── KITCHEN ───────────────────────────────────────────────────────────────
  { id: 'kt-cabinetry',     categoryId: 'kitchen', label: 'Base + Wall Cabinetry',            description: 'Supply & install modular kitchen cabinetry',     unit: 'lm',    rate: 1100, trade: 'Cabinetry',   defaultQty: 4 },
  { id: 'kt-bench-lam',     categoryId: 'kitchen', label: 'Laminate Benchtop',                description: 'Supply & install laminate benchtop',             unit: 'lm',    rate: 280,  trade: 'Cabinetry',   defaultQty: 4 },
  { id: 'kt-bench-stone',   categoryId: 'kitchen', label: 'Stone Benchtop (Caesarstone)',     description: 'Supply & install 20mm Caesarstone benchtop',     unit: 'lm',    rate: 850,  trade: 'Cabinetry',   defaultQty: 4 },
  { id: 'kt-sink',          categoryId: 'kitchen', label: 'Kitchen Sink (Undermount)',         description: 'Supply & install undermount kitchen sink',        unit: 'each',  rate: 450,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'kt-tap',           categoryId: 'kitchen', label: 'Kitchen Mixer Tap',                description: 'Supply & install kitchen mixer tapware',          unit: 'each',  rate: 280,  trade: 'Plumbing',    defaultQty: 1 },
  { id: 'kt-appliance-con', categoryId: 'kitchen', label: 'Appliance Connection',             description: 'Connect oven, cooktop or dishwasher',            unit: 'each',  rate: 220,  trade: 'Electrical',  defaultQty: 2 },
  { id: 'kt-splashback',    categoryId: 'kitchen', label: 'Tile Splashback',                  description: 'Supply & lay tile splashback behind bench',       unit: 'm2',    rate: 160,  trade: 'Tiling',      defaultQty: 2 },

  // ─── CABINETRY & JOINERY ───────────────────────────────────────────────────
  { id: 'cb-bir',           categoryId: 'cabinetry', label: 'Built-in Robe (BIR)',            description: 'Supply & install built-in wardrobe',             unit: 'lm',    rate: 750,  trade: 'Cabinetry',   defaultQty: 2 },
  { id: 'cb-vanity',        categoryId: 'cabinetry', label: 'Bathroom Vanity Unit',           description: 'Supply & install vanity unit with basin',        unit: 'each',  rate: 1200, trade: 'Cabinetry',   defaultQty: 1 },
  { id: 'cb-mirror',        categoryId: 'cabinetry', label: 'Bathroom Mirror / Cabinet',      description: 'Supply & install bathroom mirror or cabinet',    unit: 'each',  rate: 350,  trade: 'Cabinetry',   defaultQty: 1 },
  { id: 'cb-shelving',      categoryId: 'cabinetry', label: 'Adjustable Shelving',            description: 'Supply & install adjustable shelf system',       unit: 'lm',    rate: 180,  trade: 'Cabinetry',   defaultQty: 3 },

  // ─── WINDOWS & DOORS ───────────────────────────────────────────────────────
  { id: 'wd-door-int',      categoryId: 'windowsDoors', label: 'Internal Door (Flush Panel)', description: 'Supply & install internal flush panel door',    unit: 'each',  rate: 650,  trade: 'Carpentry',   defaultQty: 2 },
  { id: 'wd-door-ext',      categoryId: 'windowsDoors', label: 'External Door (Solid Core)',  description: 'Supply & install solid core external door',     unit: 'each',  rate: 1200, trade: 'Carpentry',   defaultQty: 1 },
  { id: 'wd-window-alum',   categoryId: 'windowsDoors', label: 'Aluminium Window (Single)',   description: 'Supply & install aluminium framed window',      unit: 'each',  rate: 850,  trade: 'Carpentry',   defaultQty: 2 },
  { id: 'wd-window-dg',     categoryId: 'windowsDoors', label: 'Window (Double Glazed)',      description: 'Supply & install double glazed window unit',    unit: 'each',  rate: 1400, trade: 'Carpentry',   defaultQty: 1 },
  { id: 'wd-sliding-door',  categoryId: 'windowsDoors', label: 'Sliding Door (Alum Frame)',   description: 'Supply & install aluminium sliding door',       unit: 'each',  rate: 2200, trade: 'Carpentry',   defaultQty: 1 },
  { id: 'wd-door-hardware', categoryId: 'windowsDoors', label: 'Door Hardware Set',           description: 'Supply & install lever handle set per door',    unit: 'each',  rate: 120,  trade: 'Carpentry',   defaultQty: 2 },
  { id: 'wd-door-closer',   categoryId: 'windowsDoors', label: 'Door Closer (Fire Door)',     description: 'Supply & install hydraulic door closer',        unit: 'each',  rate: 180,  trade: 'Carpentry',   defaultQty: 1 },

  // ─── HVAC ──────────────────────────────────────────────────────────────────
  { id: 'hv-split-2.5',     categoryId: 'hvac', label: '2.5kW Split System',                  description: 'Supply & install 2.5kW split system AC',        unit: 'each',  rate: 1800, trade: 'HVAC',        defaultQty: 1 },
  { id: 'hv-split-7kw',     categoryId: 'hvac', label: '7.0kW Split System',                  description: 'Supply & install 7.0kW split system AC',        unit: 'each',  rate: 2800, trade: 'HVAC',        defaultQty: 1 },
  { id: 'hv-ducted',        categoryId: 'hvac', label: 'Ducted System (full)',                 description: 'Supply & install ducted HVAC system',           unit: 'allow', rate: 12500,trade: 'HVAC',        defaultQty: 1 },
  { id: 'hv-vent',          categoryId: 'hvac', label: 'Return Air / Vent Grill',             description: 'Supply & install return air box and grill',     unit: 'each',  rate: 450,  trade: 'HVAC',        defaultQty: 1 },
  { id: 'hv-duct-zone',     categoryId: 'hvac', label: 'Ducted Zone (add-on)',                description: 'Add a zone to existing ducted system',           unit: 'each',  rate: 850,  trade: 'HVAC',        defaultQty: 1 },

  // ─── FIRE & SAFETY ─────────────────────────────────────────────────────────
  { id: 'fs-smoke',         categoryId: 'fireSafety', label: 'Smoke Alarm (240V)',            description: '240V photoelectric smoke alarm, interconnected', unit: 'each',  rate: 150,  trade: 'Compliance',  defaultQty: 2 },
  { id: 'fs-co-detector',   categoryId: 'fireSafety', label: 'CO Detector',                   description: 'Supply & install carbon monoxide detector',     unit: 'each',  rate: 180,  trade: 'Compliance',  defaultQty: 1 },
  { id: 'fs-fire-blanket',  categoryId: 'fireSafety', label: 'Fire Blanket',                  description: 'Supply & install fire blanket (kitchen)',        unit: 'each',  rate: 65,   trade: 'Compliance',  defaultQty: 1 },
  { id: 'fs-extinguisher',  categoryId: 'fireSafety', label: 'Fire Extinguisher',             description: 'Supply & install 1kg dry powder extinguisher',  unit: 'each',  rate: 95,   trade: 'Compliance',  defaultQty: 1 },

  // ─── SMART HOME & DATA ─────────────────────────────────────────────────────
  { id: 'sm-cat6',          categoryId: 'smartHome', label: 'Cat6 Data Point',                description: 'Data point wired to patch panel',               unit: 'each',  rate: 195,  trade: 'Data',        defaultQty: 2 },
  { id: 'sm-cctv',          categoryId: 'smartHome', label: 'CCTV Camera',                    description: 'Supply & install IP CCTV camera',               unit: 'each',  rate: 450,  trade: 'Data',        defaultQty: 2 },
  { id: 'sm-intercom',      categoryId: 'smartHome', label: 'Intercom Station',               description: 'Supply & install video intercom station',        unit: 'each',  rate: 850,  trade: 'Data',        defaultQty: 1 },
  { id: 'sm-sensor',        categoryId: 'smartHome', label: 'Smart Motion Sensor',            description: 'Supply & install smart motion sensor',           unit: 'each',  rate: 180,  trade: 'Data',        defaultQty: 2 },
  { id: 'sm-doorbell',      categoryId: 'smartHome', label: 'Video Doorbell',                 description: 'Supply & install video doorbell unit',           unit: 'each',  rate: 280,  trade: 'Data',        defaultQty: 1 },

  // ─── INSULATION ────────────────────────────────────────────────────────────
  { id: 'in-ceiling-batts', categoryId: 'insulation', label: 'Ceiling Batts (R3.5)',           description: 'Supply & install R3.5 ceiling insulation batts', unit: 'm2',    rate: 18,   trade: 'Insulation',  defaultQty: 20 },
  { id: 'in-wall-batts',    categoryId: 'insulation', label: 'Wall Batts (R2.0)',              description: 'Supply & install R2.0 wall insulation batts',    unit: 'm2',    rate: 25,   trade: 'Insulation',  defaultQty: 30 },
  { id: 'in-underfloor',    categoryId: 'insulation', label: 'Underfloor Insulation',          description: 'Supply & install reflective underfloor foil',    unit: 'm2',    rate: 22,   trade: 'Insulation',  defaultQty: 20 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getUnitsForCategory(categoryId: string): ParametricUnit[] {
  return PARAMETRIC_UNITS.filter((u) => u.categoryId === categoryId);
}

export function getUnitById(unitId: string): ParametricUnit | undefined {
  return PARAMETRIC_UNITS.find((u) => u.id === unitId);
}

export function hasParametricUnits(categoryId: string): boolean {
  return PARAMETRIC_UNITS.some((u) => u.categoryId === categoryId);
}

export function calcParametricTotal(items: { rate: number; quantity: number }[]): number {
  return items.reduce((sum, it) => sum + (it.rate * it.quantity), 0);
}
