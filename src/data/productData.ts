export type FinishOption = 'Anodized Silver' | 'Obsidian Matte' | 'Titanium Gray';

export interface FinishSwatch {
  id: FinishOption;
  label: FinishOption;
  hex: string;
  ringHex: string;
}

export interface EditionPackage {
  id: 'standard' | 'pro' | 'ultra';
  name: string;
  tagline: string;
  price: number;
  cpu: string;
  ram: string;
  battery: string;
  camera: string;
  opticalZoom: string;
  charger: string;
  includedPacks: string[];
  recommended?: boolean;
  image: string;
  imageAlt: string;
}

export interface ModuleOption {
  id: string;
  label: string;
  detail: string;
  priceDelta: number;
}

export interface ModuleSpotlight {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  specs: { label: string; value: string }[];
  image: string;
  imageAlt: string;
}

export interface TimelineMilestone {
  year: string;
  device: string;
  era: 'classic' | 'smartphone' | 'future';
  note: string;
}

export const PRODUCT_IMAGES = {
  darkEcosystem: './assets/aistudio/Gemini_Generated_Image_s0ynbjs0ynbjs0yn_5087edc7.jpg',
  coreUnit: './assets/aistudio/____________bda8b3dc.png',
  whiteFlatlay: './assets/aistudio/Firefly_b326a1fd.png',
  studioKit: './assets/aistudio/Gemini_Generated_Image_h6rh7sh6rh7sh6rh_5b52cd91.jpg',
} as const;

export const FINISH_OPTIONS: FinishSwatch[] = [
  { id: 'Anodized Silver', label: 'Anodized Silver', hex: '#D4D6DA', ringHex: '#9498A0' },
  { id: 'Obsidian Matte', label: 'Obsidian Matte', hex: '#1C1D21', ringHex: '#111113' },
  { id: 'Titanium Gray', label: 'Titanium Gray', hex: '#7B7E85', ringHex: '#52545A' },
];

export const EDITIONS: EditionPackage[] = [
  {
    id: 'standard',
    name: 'Standard Edition',
    tagline: 'Essential modular flagship for everyday adaptability.',
    price: 900,
    cpu: 'MediaTek Dimensity 9500',
    ram: '16 GB RAM',
    battery: '5,000 mAh Battery Module',
    camera: '50 MP Front & Back Camera',
    opticalZoom: '50x Optical Zoom',
    charger: '90W Wireless Charger',
    includedPacks: ['Core Compute Unit', '50 MP Camera Module', '90W Wireless Charger'],
    image: PRODUCT_IMAGES.coreUnit,
    imageAlt: 'MOD-PHONE 1 Standard Edition central compute unit with transparent chassis',
  },
  {
    id: 'pro',
    name: 'Pro Edition',
    tagline: 'Extended endurance, 100 MP optics, and handheld gaming controls.',
    price: 1200,
    cpu: 'MediaTek Dimensity 9600 Pro',
    ram: '32 GB RAM',
    battery: '8,000 mAh Battery Module',
    camera: '100 MP Front & Back Camera',
    opticalZoom: '100x Optical Zoom',
    charger: '120W Wireless Charger',
    includedPacks: ['120W Wireless Charger', 'Magnetic Gamer Pack'],
    recommended: true,
    image: PRODUCT_IMAGES.studioKit,
    imageAlt: 'MOD-PHONE 1 Pro Edition kit with compute core, camera, battery, and magnetic game controllers',
  },
  {
    id: 'ultra',
    name: 'Ultra Edition',
    tagline: 'Peak Snapdragon compute with full gamer and photographer modules.',
    price: 1500,
    cpu: 'Qualcomm Snapdragon 8 Gen 6',
    ram: '48 GB RAM',
    battery: '10,000 mAh Battery Module',
    camera: '100 MP Front & Back Camera',
    opticalZoom: '150x Optical Zoom',
    charger: '240W Wireless Charger',
    includedPacks: ['240W Wireless Charger', 'Gamer Pack', 'Photographer Pack'],
    image: PRODUCT_IMAGES.whiteFlatlay,
    imageAlt: 'MOD-PHONE 1 Ultra Edition complete modular hardware suite',
  },
];

// Elite Edition: Full Customization options matching PDF page 12
export const ELITE_BASE_PRICE = 650;

export const CPU_OPTIONS: ModuleOption[] = [
  {
    id: 'dimensity-9500',
    label: 'MediaTek Dimensity 9500',
    detail: 'Efficient flagship 8-core architecture',
    priceDelta: 120,
  },
  {
    id: 'dimensity-9600-pro',
    label: 'MediaTek Dimensity 9600 Pro',
    detail: 'High-throughput gaming & imaging SoC',
    priceDelta: 220,
  },
  {
    id: 'snapdragon-8-gen-6',
    label: 'Qualcomm Snapdragon 8 Gen 6',
    detail: 'Maximum clock speed & on-device AI NPU',
    priceDelta: 320,
  },
];

export const RAM_OPTIONS: ModuleOption[] = [
  { id: '16gb', label: '16 GB', detail: 'Standard multitasking', priceDelta: 0 },
  { id: '32gb', label: '32 GB', detail: 'Heavy gaming & RAW editing', priceDelta: 90 },
  { id: '48gb', label: '48 GB', detail: 'Pro creative workloads', priceDelta: 170 },
  { id: '128gb', label: '128 GB', detail: 'Local LLM & workstation class', priceDelta: 340 },
  { id: '256gb', label: '256 GB+', detail: 'Maximum expandable DIMM array', priceDelta: 520 },
];

export const STORAGE_OPTIONS: ModuleOption[] = [
  { id: '512gb', label: '512 GB', detail: 'Base high-speed NVMe module', priceDelta: 0 },
  { id: '1tb', label: '1 TB', detail: 'Double-capacity media module', priceDelta: 100 },
  { id: '2tb', label: '2 TB', detail: 'Creator RAW & game library', priceDelta: 220 },
  { id: '3tb', label: '3 TB', detail: 'Workstation storage array', priceDelta: 340 },
  { id: '4tb', label: '4 TB', detail: 'Studio video archive', priceDelta: 460 },
  { id: '5tb', label: '5 TB', detail: 'Maximum modular capacity', priceDelta: 580 },
];

export const BATTERY_OPTIONS: ModuleOption[] = [
  { id: '5000mah', label: '5,000 mAh', detail: 'Slim everyday profile', priceDelta: 0 },
  { id: '8000mah', label: '8,000 mAh', detail: 'All-day heavy performance', priceDelta: 60 },
  { id: '10000mah', label: '10,000 mAh', detail: 'Multi-day expedition cell', priceDelta: 110 },
  { id: '20000mah', label: '20,000 mAh', detail: 'Workstation power bank module', priceDelta: 190 },
];

export const CAMERA_OPTIONS: ModuleOption[] = [
  {
    id: 'cam-50mp-50x',
    label: '50 MP · 50x Optical Zoom',
    detail: 'Dual front & rear sensor array',
    priceDelta: 80,
  },
  {
    id: 'cam-100mp-100x',
    label: '100 MP · 100x Optical Zoom',
    detail: 'Large-format primary + periscope',
    priceDelta: 180,
  },
  {
    id: 'cam-100mp-150x',
    label: '100 MP · 150x Optical Zoom',
    detail: 'Master optical ring & super-telephoto',
    priceDelta: 260,
  },
];

export const CHARGER_OPTIONS: ModuleOption[] = [
  { id: 'charger-90w', label: '90W Wireless Charger', detail: 'Included standard pad', priceDelta: 0 },
  { id: 'charger-120w', label: '120W Wireless Charger', detail: 'Rapid magnetic dock', priceDelta: 45 },
  { id: 'charger-240w', label: '240W Wireless Charger', detail: 'Ultra-fast active cooling dock', priceDelta: 95 },
];

export const ADDON_MODULES: ModuleOption[] = [
  {
    id: 'gamer-pack',
    label: 'Magnetic Gamer Pack',
    detail: 'Left & right ergonomic hall-effect controller grips with pogo-pin dock',
    priceDelta: 130,
  },
  {
    id: 'photographer-pack',
    label: 'Photographer Pack',
    detail: 'Physical aperture ring, shutter grip, and ND filter mount',
    priceDelta: 150,
  },
  {
    id: 'local-ai-module',
    label: 'Local AI Compute Expansion',
    detail: 'Dedicated tensor co-processor module for offline LLM inference',
    priceDelta: 220,
  },
];

export const MODULE_SPOTLIGHTS: ModuleSpotlight[] = [
  {
    id: 'core',
    name: 'Core Compute Unit',
    category: 'Central Chassis',
    headline: 'A phone is also a computer.',
    description:
      'CNC-machined aluminum frame with a transparent tempered glass deck exposing socketed CPU and 4-slot modular RAM. Quad gold pogo-pin magnetic rails deliver 5 GB/s module bandwidth.',
    specs: [
      { label: 'Processors', value: 'Snapdragon 8 Gen 6 / Dimensity 9600 Pro / 9500' },
      { label: 'Memory', value: '16 GB / 32 GB / 48 GB / 128 GB+' },
      { label: 'Protection', value: 'IP69K Water & Dust Resistance' },
    ],
    image: PRODUCT_IMAGES.coreUnit,
    imageAlt: 'MOD-PHONE 1 Core Compute Unit showing exposed CPU, RAM DIMMs, and gold pogo-pin arrays',
  },
  {
    id: 'ecosystem',
    name: 'Full Modular System',
    category: '90% Customizable',
    headline: 'Update only what you need.',
    description:
      'Swap out worn batteries, upgrade camera sensors, or double your RAM in seconds—making repairs faster, dramatically cheaper, and extending hardware lifespan for years.',
    specs: [
      { label: 'Modularity', value: '90% user-swappable architecture' },
      { label: 'Link Speed', value: '5 GB/s wireless & magnetic bus' },
      { label: 'Connectivity', value: 'WiFi 7 · Bluetooth 7.0 · 5G' },
    ],
    image: PRODUCT_IMAGES.darkEcosystem,
    imageAlt: 'Complete MOD-PHONE 1 ecosystem on dark surface showing core, camera, battery, and gamepads',
  },
  {
    id: 'gamer-camera',
    name: 'Camera & Gamer Packs',
    category: 'Snap-On Extensions',
    headline: 'From studio camera to handheld console.',
    description:
      'Snap the 100 MP optical-ring camera module onto the top rail for 150x zoom photography, or attach the dual magnetic ergonomic game controllers for zero-latency handheld gaming.',
    specs: [
      { label: 'Optics', value: 'Up to 100 MP · 150x Optical Zoom' },
      { label: 'Power', value: '5,000 to 20,000 mAh hot-swap packs' },
      { label: 'Charging', value: 'Up to 240W Wireless Charging' },
    ],
    image: PRODUCT_IMAGES.studioKit,
    imageAlt: 'MOD-PHONE 1 snap-on camera module, battery pack, and dual game controller attachments',
  },
];

export const TECHNICAL_SPECS = [
  {
    feature: 'CPU',
    specification: 'Qualcomm Snapdragon 8 Gen 6 / MediaTek Dimensity 9600 Pro / MediaTek Dimensity 9500',
  },
  {
    feature: 'RAM',
    specification: '16 GB / 32 GB / 48 GB / 128 GB (Expandable)',
  },
  {
    feature: 'Storage',
    specification: '512 GB (Base) · 1 TB / 2 TB / 3 TB / 4 TB / 5 TB (Modular NVMe)',
  },
  {
    feature: 'Battery Modules',
    specification: '5,000 mAh / 8,000 mAh / 10,000 mAh / 20,000 mAh',
  },
  {
    feature: 'Camera & Zoom',
    specification: '50 MP or 100 MP Front & Back · 50x / 100x / 150x Optical Zoom',
  },
  {
    feature: 'Wireless Connection Speed',
    specification: '5 GB / second',
  },
  {
    feature: 'Water Resistance',
    specification: 'IP69K',
  },
  {
    feature: 'Connectivity',
    specification: 'WiFi 7, Bluetooth 7.0, 5G',
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  { year: '1973', device: 'Motorola DynaTAC', era: 'classic', note: 'First handheld mobile telephone prototype' },
  { year: '1992', device: 'IBM Simon', era: 'classic', note: 'Early touchscreen personal communicator' },
  { year: '1996', device: 'Motorola StarTAC', era: 'classic', note: 'First mainstream clamshell flip phone' },
  { year: '1999', device: 'Nokia 3210', era: 'classic', note: 'Iconic durable shell with internal antenna' },
  { year: '2002', device: 'Nokia 7650', era: 'classic', note: 'Integrated camera & color display milestone' },
  { year: '2007', device: 'iPhone', era: 'smartphone', note: 'Capacitive multi-touch glass slab era begins' },
  { year: '2010', device: 'iPhone 4', era: 'smartphone', note: 'High-DPI Retina glass & steel sandwich' },
  { year: '2011', device: 'Samsung Galaxy Nexus', era: 'smartphone', note: 'Curved OLED flagship Android reference' },
  { year: '2013', device: 'iPhone 5S', era: 'smartphone', note: '64-bit mobile silicon & biometric Touch ID' },
  { year: '2017', device: 'iPhone X', era: 'smartphone', note: 'Edge-to-edge OLED & facial depth sensing' },
  { year: '2019', device: 'Samsung Galaxy Fold', era: 'smartphone', note: 'First commercial book-style foldable screen' },
  { year: '2021', device: 'Samsung Galaxy Z Flip 3', era: 'smartphone', note: 'Water-resistant compact clamshell foldable' },
  { year: '2024', device: 'Samsung Galaxy S24', era: 'smartphone', note: 'Sealed glass slab with on-device AI features' },
  { year: '2026', device: 'MOD-PHONE 1', era: 'future', note: '90% modular, user-upgradable mobile computer' },
];

export const PURCHASE_STEPS = [
  { step: '01', title: 'Visit our official website', detail: 'Explore editions and technical specifications online.' },
  { step: '02', title: 'Select your preferred edition', detail: 'Pick Standard, Pro, Ultra, or build an Elite custom unit.' },
  { step: '03', title: 'Choose your color and accessories', detail: 'Match chassis finish, battery capacity, and snap-on packs.' },
  { step: '04', title: 'Complete secure payment', detail: 'Review itemized totals in your bag and confirm your demo order.' },
  { step: '05', title: 'Receive order confirmation', detail: 'Get an instant order reference number and build manifest.' },
  { step: '06', title: 'Fast home delivery', detail: 'Modular kit ships sealed and ready to snap together.' },
];
