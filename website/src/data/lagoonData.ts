import promoGoldenHourImg from '../assets/images/promo_golden_hour_final_1797237650594.jpg';

export interface RenderSlide {
  id: string;
  label: string;
  angleTitle: string;
  caption: string;
  src: string;
}

export interface WhyChoosePillar {
  id: string;
  number: string;
  title: string;
  gradientClass: string;
  accentHex: string;
  iconName: 'landmark' | 'ship' | 'shield' | 'droplets' | 'sun' | 'trending';
  investorAngle: {
    headlineMetric: string;
    copy: string;
    bullet: string;
  };
  guestAngle: {
    headlineMetric: string;
    copy: string;
    bullet: string;
  };
}

export interface WaterSupplySegment {
  id: 'ocean' | 'lagoon' | 'other';
  label: string;
  shareOfWaterPercent: number;
  shareOfNationalPercent: number;
  estimatedRooms: number;
  color: string;
  summary: string;
  investorTakeaway: string;
}

export interface MonthlyArrivalPoint {
  month: string;
  arrivals: number;
  highlight?: boolean;
}

export interface ComparisonCriterion {
  id: string;
  category: 'financial' | 'operational';
  criterion: string;
  floatingUnit: string;
  landResort: string;
  advantageTag: string;
}

export interface CharterPackage {
  id: string;
  timeWindow: string;
  title: string;
  subtitle: string;
  description: string;
  idealGuests: string;
  imageSrc: string;
  imageAlt: string;
  gradientBar: string;
  highlights: string[];
}

export interface SafetyStation {
  code: string;
  name: string;
  deck: 'Lower Deck' | 'Upper Deck' | 'Both Decks';
  standard: string;
  detail: string;
}

export interface IsoStandardItem {
  code: string;
  title: string;
  scope: string;
}

export const COMPANY_NAME = 'Serandib Constructions';
export const BRAND_NAME = 'LankaLagoon Cruisers';
export const INQUIRY_EMAIL = 'ConstructionsSerendib@gmail.com';
export const LKR_PER_USD = 300;

export const SKETCHUP_RENDERS: RenderSlide[] = [
  {
    id: 'golden-hour-promo',
    label: 'Golden Hour',
    angleTitle: 'LankaLagoon Cruisers — Golden Hour Promotional Preview',
    caption: '10-passenger twin-hull sanctuary welcoming guests across the upper sky-bar and shaded lower deck.',
    src: promoGoldenHourImg,
  },
  {
    id: 'architectural-lagoon',
    label: 'Lagoon View',
    angleTitle: 'Twin-Hull Dry-Zone Lagoon Cruiser — Architectural Render',
    caption: '10-passenger double-deck 5083 marine aluminum catamaran with upper sky-bar and zero-discharge hull integration.',
    src: '/assets/aistudio/twinhull_dry_zone_lagoon_cruiser_architectural_render__e001fe4d.png',
  },
  {
    id: 'skybar-lifestyle',
    label: 'Sky-Bar Deck',
    angleTitle: '3.0 m × 4.0 m Upper Sky-Bar Lounge Render',
    caption: 'Covered upper sunset deck powered by 900 W silent roof solar canopy over calm dry-zone lagoon waters.',
    src: '/assets/aistudio/upper_sky_bar_lounge_render_dd9fddd8.png',
  },
  {
    id: 'iso-starboard',
    label: 'Isometric & Stairs',
    angleTitle: 'Isometric Starboard & Staircase Elevation',
    caption: 'Twin aluminum hulls supporting 18 m² lower deck, 13-step timber staircase, warm perimeter lights, and upper sky-bar.',
    src: '/assets/aistudio/isometric_starboard_and_staircase_elevation_0d39678e.png',
  },
  {
    id: 'iso-port',
    label: 'Lounge & Galley',
    angleTitle: 'Port Side Lounge & Galley Access View',
    caption: 'Open L-sofa seating concealing the freshwater pump locker, alongside enclosed washroom & pantry.',
    src: '/assets/aistudio/port_side_lounge_and_galley_access_view_9fee2eaa.png',
  },
  {
    id: 'lower-interior',
    label: 'Washroom & Pantry',
    angleTitle: 'Enclosed Washroom, Basin & Galley Pantry Detail',
    caption: 'Full hospitality plumbing routed to zero-discharge 220 L greywater and 150 L blackwater holding tanks.',
    src: '/assets/aistudio/enclose_washroom_7ab3c016.png',
  },
  {
    id: 'profile-starboard',
    label: 'Starboard Profile',
    angleTitle: '6.0 m LOA Twin-Hull Starboard Profile',
    caption: '4 watertight compartments per hull with lockable outer inspection panels (H1–H3 & H5–H7) and end hatches (H4, H8).',
    src: '/assets/aistudio/twin_hull_satrboard_profile_919442a5.png',
  },
  {
    id: 'port-elevation',
    label: 'Port Profile',
    angleTitle: 'Port Side Lounge, Pantry & Solar Canopy Elevation',
    caption: 'Vertical timber louver privacy screen, shaded seating zones, and lightweight rooftop solar integration.',
    src: '/assets/aistudio/side_view_5e00d84a.png',
  },
  {
    id: 'bow-elevation',
    label: 'Bow Profile',
    angleTitle: 'Twin-Hull Bow Profile & 3.0 m Beam Spacing',
    caption: '0.70–0.80 m beam per hull spaced 2.20–2.30 m center-to-center for 45%–55% reserve buoyancy.',
    src: '/assets/aistudio/twinhull_bow_profile_7fb8c8de.png',
  },
  {
    id: 'stern-elevation',
    label: 'Stern View',
    angleTitle: 'Aft Deck Bench, Lifebuoy Station & Stair Access',
    caption: 'Shaded rear guest bench with perimeter lifebuoy recovery mount and illuminated deck fascia.',
    src: '/assets/aistudio/back_view_bf665223.png',
  },
  {
    id: 'roof-plan',
    label: 'Top Plan View',
    angleTitle: 'Top Plan View — Solar Roof & Twin Hull Layout',
    caption: 'Under 20 m² overall footprint with extended bow and stern aluminum hull ends.',
    src: '/assets/aistudio/top_plan_view_d80b6c89.png',
  },
];

export const ENGINEERING_IMAGES = {
  hullHatches: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.23.49__1__09e30df7.jpeg',
  plumbingFlow1: '/assets/aistudio/water_managembt_1_af5f1be9.jpeg',
  plumbingFlow2: '/assets/aistudio/water_management_2_12219a5f.jpeg',
  engineeringDecisions: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.23.48__1__67d67d4a.jpeg',
  safetyLower: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.23.41_8a11c756.jpeg',
  safetyUpper: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.23.41__1__4a5a81c2.jpeg',
  architecturalRender: '/assets/aistudio/twinhull_dry_zone_lagoon_cruiser_architectural_render__e001fe4d.png',
  upperSkybarRender: '/assets/aistudio/upper_sky_bar_lounge_render_dd9fddd8.png',
  lowerInteriorRender: '/assets/aistudio/enclose_washroom_7ab3c016.png',
  staircaseRender: '/assets/aistudio/isometric_starboard_and_staircase_elevation_0d39678e.png',
  portLoungeRender: '/assets/aistudio/port_side_lounge_and_galley_access_view_9fee2eaa.png',
  bowElevationRender: '/assets/aistudio/twinhull_bow_profile_7fb8c8de.png',
  sternElevationRender: '/assets/aistudio/back_view_bf665223.png',
  portElevationRender: '/assets/aistudio/side_view_5e00d84a.png',
  starboardElevationRender: '/assets/aistudio/twin_hull_satrboard_profile_919442a5.png',
  roofPlanRender: '/assets/aistudio/top_plan_view_d80b6c89.png',
  electricalUpperRoof: '/assets/aistudio/Screenshot_2026-12-10_150411_868f2f96.png',
  electricalLowerFloor: '/assets/aistudio/Screenshot_2026-12-10_150344_b4d0a879.png',
};

export interface ElectricalSpecRow {
  item: string;
  value: string;
  unit: string;
  highlight?: boolean;
}

export interface ElectricalCircuitZone {
  id: 'roof' | 'battery' | 'upper' | 'lower';
  title: string;
  badge: string;
  summary: string;
  nodes: string[];
}

export const ELECTRICAL_PLAN_SUMMARY: ElectricalSpecRow[] = [
  { item: 'Design Daily Energy', value: '2.5', unit: 'kWh/day' },
  { item: 'Installed Solar Array', value: '900', unit: 'W (3 × 300 W)', highlight: true },
  { item: 'Solar Margin Over Requirement', value: '13%', unit: 'buffer' },
  { item: 'Roof Area for Panels', value: '5.6', unit: 'm²' },
  { item: 'System Voltage', value: '25.6', unit: 'V DC' },
  { item: 'Battery Energy Installed', value: '5.12', unit: 'kWh', highlight: true },
  { item: 'Usable Battery Energy', value: '4.61', unit: 'kWh' },
  { item: 'Days Without Sun (Autonomy)', value: '1.8', unit: 'days' },
  { item: 'Pure-Sine Inverter', value: '1,500', unit: 'W' },
  { item: 'USB / 12 V Points', value: '6', unit: 'points' },
  { item: '230 V Double Sockets', value: '3', unit: 'sockets' },
  { item: 'Added Electrical Weight', value: '140', unit: 'kg' },
];

export const ELECTRICAL_CIRCUIT_ZONES: ElectricalCircuitZone[] = [
  {
    id: 'roof',
    title: 'Roof Solar Array & Navigation',
    badge: '900 W Peak · 5.6 m²',
    summary:
      'Three 300 W solar panels wired in series/parallel down a sealed roof cable post, paired with a roof-mounted navigation light (NL) and lightning protection terminal (LT).',
    nodes: ['3 × 300 W Solar Panels', 'Sealed Roof Cable Post', 'NL: Navigation Light', 'LT: Lightning Terminal'],
  },
  {
    id: 'battery',
    title: 'Battery Bay, MPPT & Safety Core',
    badge: '25.6 V · 5.12 kWh',
    summary:
      'Isolated beneath the lowest stairs away from water tanks—housing the MPPT solar controller, 5.12 kWh battery bank (4.61 kWh usable), 1,500 W inverter, distribution panel (DP), and always-on safety lines.',
    nodes: ['MPPT Charge Controller', '1,500 W Inverter + DP', 'AL: Always-On Alarms', 'EL: Emergency Light'],
  },
  {
    id: 'upper',
    title: 'Upper Sky-Bar Circuits',
    badge: 'Sky-Bar & Lighting',
    summary:
      'Dedicated power feeds for the upper mini-bar beverage cooler, 230 V AC utility socket, three USB/12 V guest charging points (U), ceiling fan, three L3 bulbs, and E4 extinguisher station.',
    nodes: ['Mini-Bar Cooler + AC Socket', '3 × U (USB / 12 V) Points', '3 × L3 Overhead Bulbs', 'Upper Deck Fan + E4'],
  },
  {
    id: 'lower',
    title: 'Lower Lounge, Pantry & Pump Trunk',
    badge: 'Hospitality & Pressurized Water',
    summary:
      'Protected cable trunk runs from the distribution panel (DP) into the L-sofa pump locker, alongside feeds for the pantry fridge, 3 interior L1 lights, 2 exterior L2 deck lights, 2 fans, AC sockets, and USB points.',
    nodes: ['L-Sofa Freshwater Pump', 'Pantry Fridge + L1 Panel', '3 × L1 Inside + 2 × L2 Outside', '2 × Fans, 2 × AC, 3 × U'],
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    id: 'zero-land',
    number: '01',
    title: 'Zero Land Purchase & Instant Deployment',
    gradientClass: 'from-[#DC2626] via-[#B91C1C] to-[#111827]',
    accentHex: '#DC2626',
    iconName: 'landmark',
    investorAngle: {
      headlineMetric: 'LKR 0 Waterfront Land CapEx',
      copy: 'Skip multi-million-rupee coastal land costs, 30-year state lease delays, and shoreline concrete. Launch immediately from any existing jetty or partner hotel pier.',
      bullet: 'Deploys in months rather than multi-year resort builds',
    },
    guestAngle: {
      headlineMetric: 'Private Mid-Lagoon Sanctuary',
      copy: 'Step off a partner jetty directly into untouched open lagoon waters—surrounded by mangroves and wildlife instead of crowded beachfront concrete.',
      bullet: 'Exclusive floating sanctuary anchored in sheltered bays',
    },
  },
  {
    id: 'hub-spoke',
    number: '02',
    title: 'Smart Towable "Hub-and-Spoke" Engineering',
    gradientClass: 'from-[#111827] via-[#1F2937] to-[#DC2626]',
    accentHex: '#DC2626',
    iconName: 'ship',
    investorAngle: {
      headlineMetric: '1 Tug Manages 1–5 Units',
      copy: 'Engineered to be smoothly towed by a small motorized support boat—eliminating onboard engine cost, fuel smell, and helm clutter while scaling multiple units off one tug.',
      bullet: 'Shared tug handles guest shuttles, supplies & towing',
    },
    guestAngle: {
      headlineMetric: '100% Open Guest Deck Space',
      copy: 'No noisy outboard engines or steering helm eating up deck real estate. Every square meter of both decks belongs exclusively to your 10-guest private group.',
      bullet: 'On-demand shuttle runs whenever guests wish to return',
    },
  },
  {
    id: 'aluminum-5083',
    number: '03',
    title: 'Built to Last: 5083 Marine-Grade Aluminum & Recyclable Eco-Hull',
    gradientClass: 'from-[#374151] via-[#1F2937] to-[#111827]',
    accentHex: '#111827',
    iconName: 'shield',
    investorAngle: {
      headlineMetric: '45%–55% Reserve Buoyancy',
      copy: 'Welded 5083-H116 / H321 marine aluminum with 4 watertight compartments per hull, copper-free foul-release coating, and sacrificial anodes—delivering multi-decade service life.',
      bullet: 'High resale value & relocatable asset liquidity',
    },
    guestAngle: {
      headlineMetric: 'Rock-Steady Twin-Hull Stability',
      copy: 'Twin 6.0 m hulls spaced across a 3.0 m beam provide exceptional roll stability and zero microplastic shedding—safe, steady, and family-friendly even with 12–15 safety margin.',
      bullet: 'Non-slip composite teak decking & full perimeter rails',
    },
  },
  {
    id: 'zero-discharge',
    number: '04',
    title: '100% Zero-Discharge Self-Contained Plumbing',
    gradientClass: 'from-[#DC2626] via-[#EF4444] to-[#991B1B]',
    accentHex: '#DC2626',
    iconName: 'droplets',
    investorAngle: {
      headlineMetric: '250 L Fresh · 220 L Grey · 150 L Black',
      copy: 'Strict wetland & CEA protection with dual 125 L freshwater tanks, a 220 L greywater holding tank, and a 150 L sealed blackwater tank with color-coded shore pump-out.',
      bullet: 'Fast-tracks environmental & lagoon permit approvals',
    },
    guestAngle: {
      headlineMetric: 'Full Resort Washroom & Galley',
      copy: 'Enjoy pressurized freshwater taps (via hidden 24 L pressure tank), an enclosed toilet, wash basin, galley sink, and upper bar sink—while keeping lagoon water pristine.',
      bullet: 'Zero odor vents & sealed sanitation hoses (ISO 8099)',
    },
  },
  {
    id: 'solar-luxury',
    number: '05',
    title: 'Silent Solar-Powered Two-Deck Luxury',
    gradientClass: 'from-[#B91C1C] via-[#DC2626] to-[#111827]',
    accentHex: '#DC2626',
    iconName: 'sun',
    investorAngle: {
      headlineMetric: 'Zero Main-Unit Fuel Burn',
      copy: 'Roof-mounted solar array powers onboard lighting, audio, and the upper sky-bar minibar silently with zero generator fumes—eliminating onboard fuel reliance.',
      bullet: 'Whisper-quiet DC power for lighting & chillers',
    },
    guestAngle: {
      headlineMetric: '18 m² Lounge + 12 m² Sky-Bar',
      copy: 'Relax on the shaded L-sofa lower lounge with roll-down bamboo/timber side blinds for instant sun or breeze control, or step up to the covered 3m × 4m sky-bar.',
      bullet: 'Lightweight bamboo shades move up & down in seconds',
    },
  },
  {
    id: 'supply-gap',
    number: '06',
    title: 'First-Mover Advantage in an 8.4% Supply Gap',
    gradientClass: 'from-[#DC2626] via-[#991B1B] to-[#111827]',
    accentHex: '#DC2626',
    iconName: 'trending',
    investorAngle: {
      headlineMetric: 'Only 8.4% of Water Rooms Are Lagoons',
      copy: 'While 84.5% of water-oriented rooms crowd open ocean beaches, dry-zone lagoons have virtually zero structured social vessels—creating strong destination differentiation.',
      bullet: 'Turnkey B2B charter partnerships with land resorts',
    },
    guestAngle: {
      headlineMetric: 'Untouched Dry-Zone Waterways',
      copy: 'Experience Batticaloa, Trincomalee, Arugam Bay (Pottuvil), and Jaffna lagoons in private double-deck comfort unavailable anywhere else on Sri Lanka’s coastal circuit.',
      bullet: 'Three curated daily time slots for every travel style',
    },
  },
];

export const MONTHLY_ARRIVALS_2026: MonthlyArrivalPoint[] = [
  { month: 'Jan', arrivals: 208253 },
  { month: 'Feb', arrivals: 218350 },
  { month: 'Mar', arrivals: 209181 },
  { month: 'Apr', arrivals: 162410 },
  { month: 'May', arrivals: 138920 },
  { month: 'Jun', arrivals: 146810 },
  { month: 'Jul', arrivals: 194320 },
  { month: 'Aug', arrivals: 201650 },
  { month: 'Sep', arrivals: 169440 },
  { month: 'Oct', arrivals: 212970 },
  { month: 'Nov', arrivals: 220539, highlight: true },
];

export const WATER_SUPPLY_SEGMENTS: WaterSupplySegment[] = [
  {
    id: 'ocean',
    label: 'Ocean Beaches',
    shareOfWaterPercent: 84.5,
    shareOfNationalPercent: 64.7,
    estimatedRooms: 38563,
    color: '#111827',
    summary:
      'Over four-fifths of Sri Lanka’s water-oriented rooms sit along exposed ocean beaches, competing intensely on the same coastal strips.',
    investorTakeaway:
      'High coastal land costs, monsoon swells, and room discounting compress traditional beach resort ROI.',
  },
  {
    id: 'lagoon',
    label: 'Lagoon Properties',
    shareOfWaterPercent: 8.4,
    shareOfNationalPercent: 6.4,
    estimatedRooms: 3834,
    color: '#DC2626',
    summary:
      'Lagoon-facing registered supply sits at just 8.4% of water-oriented inventory (~6.4% of 59,578 national rooms), with structured day-out leisure boats virtually absent.',
    investorTakeaway:
      'Thousands of acres of sheltered dry-zone state waterfront remain open for immediate first-mover monetization.',
  },
  {
    id: 'other',
    label: 'Lakes, Rivers & Bays',
    shareOfWaterPercent: 7.1,
    shareOfNationalPercent: 5.5,
    estimatedRooms: 3240,
    color: '#9CA3AF',
    summary:
      'Inland tanks, river mouths, and coves make up a tiny fraction of formal tourism inventory without double-deck charter hospitality.',
    investorTakeaway:
      'Calm inland & dry-zone waterbodies match the towable catamaran profile for year-round morning and sunset slots.',
  },
];

export const COMPARISON_CRITERIA: ComparisonCriterion[] = [
  {
    id: 'land',
    category: 'financial',
    criterion: 'Land Acquisition & Lease',
    floatingUnit: 'LKR 0 land cost; operates on state-managed lagoons from existing partner jetties.',
    landResort: 'High coastal land prices, title fragmentation, and 30-year state lease delays.',
    advantageTag: 'Zero Land CapEx',
  },
  {
    id: 'capex',
    category: 'financial',
    criterion: 'Upfront CapEx & Deployment Speed',
    floatingUnit: 'Controlled off-site marine aluminum fabrication with rapid water launch in months.',
    landResort: 'Civil foundation cost overruns, contractor bottlenecks, and multi-year timelines.',
    advantageTag: 'Rapid Launch',
  },
  {
    id: 'mobility',
    category: 'operational',
    criterion: 'Mobility & Weather Relocation',
    floatingUnit: 'Relocatable across calm dry-zone lagoons (Batticaloa, Trinco, Arugam Bay/Pottuvil, Jaffna) as monsoons shift.',
    landResort: 'Immovable fixed asset exposed to regional off-season occupancy slumps.',
    advantageTag: 'Season-Proof',
  },
  {
    id: 'eco',
    category: 'operational',
    criterion: 'Environmental & EIA Hurdles',
    floatingUnit: 'Zero shoreline concrete, 100% zero-discharge holding tanks (ISO 8099), and solar DC.',
    landResort: 'Strict coastal setback zones, mangrove buffer rules, and heavy EIA approvals.',
    advantageTag: 'Zero Discharge',
  },
  {
    id: 'experience',
    category: 'operational',
    criterion: 'Acoustic & Guest Experience',
    floatingUnit: '100% silent mid-lagoon positioning with elevated 360° upper sky-bar sightlines.',
    landResort: 'Static shore-bound view shared with road noise and neighboring properties.',
    advantageTag: 'Silent Sanctuary',
  },
  {
    id: 'lifespan',
    category: 'operational',
    criterion: 'Maintenance & Hull Lifespan (5083 Aluminum)',
    floatingUnit: 'Welded 5083-H116 aluminum with 4 watertight compartments, copper-free bottom coat & anodes.',
    landResort: 'Salt-air concrete spalling, roof timber rot, and high continuous structural upkeep.',
    advantageTag: 'Multi-Decade Hull',
  },
  {
    id: 'liquidity',
    category: 'financial',
    criterion: 'Asset Resale Liquidity',
    floatingUnit: 'Standalone titled marine vessel with straightforward resale, charter lease, or fleet transfer.',
    landResort: 'Illiquid single-site real estate dependent on local zoning and land buyers.',
    advantageTag: 'Movable Equity',
  },
];

export const CHARTER_PACKAGES: CharterPackage[] = [
  {
    id: 'birding-safari',
    timeWindow: '6:30 AM – 9:30 AM',
    title: 'Morning Solar Eco & Birding Safari',
    subtitle: 'Silent Mangrove Edge Cruising',
    description:
      'Glide silently along untouched dry-zone mangrove edges with zero engine noise, giving birdwatchers and nature photographers elevated 360° views of resident and migratory waders.',
    idealGuests: 'Up to 10 Guests · Eco & Wildlife',
    imageSrc: '/assets/aistudio/twin_hull_satrboard_profile_919442a5.png',
    imageAlt: 'Twin-hull cruiser positioned beside dry-zone mangroves and wading flamingos on calm lagoon water',
    gradientBar: 'from-[#DC2626] to-[#111827]',
    highlights: ['Zero-decibel solar positioning', 'Elevated 3m × 4m upper spotting deck', 'Ceylon tea & breakfast pantry service'],
  },
  {
    id: 'family-dayout',
    timeWindow: '11:00 AM – 3:00 PM',
    title: 'Private Family Lagoon Day-Out',
    subtitle: 'Shaded Lower Lounge & Swim Access',
    description:
      'Four unhurried hours in sheltered lagoon waters with an 18 m² shaded lower deck, L-sofa lounge, enclosed washroom, boarding swim ladder, and on-demand support boat shuttles.',
    idealGuests: 'Up to 10 Guests · Private Group',
    imageSrc: '/assets/aistudio/isometric_starboard_and_staircase_elevation_0d39678e.png',
    imageAlt: 'Overhead render of the two-deck floating sanctuary with shaded lower lounge, lifebuoys, and calm water',
    gradientBar: 'from-[#111827] to-[#DC2626]',
    highlights: ['18 m² shaded lower deck & L-sofa', 'Pressurized 250 L fresh water + enclosed WC', 'Boarding entrance & swim ladder'],
  },
  {
    id: 'sunset-sundowner',
    timeWindow: '4:30 PM – 7:30 PM',
    title: 'Upper-Deck Sunset Sundowner & Stargazing',
    subtitle: 'Elevated Sky-Bar Hospitality',
    description:
      'Signature dry-zone golden-hour experience featuring an elevated sky-bar counter with stools, curated mocktails and coastal bites, transitioning into serene lagoon stargazing.',
    idealGuests: 'Up to 10 Guests · Sky-Bar & Twilight',
    imageSrc: '/assets/aistudio/upper_sky_bar_lounge_render_dd9fddd8.png',
    imageAlt: 'Warm sunset light across the upper sky-bar counter, bar stools, and lagoon shoreline',
    gradientBar: 'from-[#DC2626] to-[#991B1B]',
    highlights: ['Covered upper mini-bar & stools', 'Curated mocktails & coastal bites service', 'Warm solar LED twilight illumination'],
  },
];

export const SAFETY_STATIONS: SafetyStation[] = [
  { code: 'E1, E3, E4', name: 'Portable Fire Extinguishers', deck: 'Both Decks', standard: 'ISO 9094', detail: 'Mounted at lower entrance (E1), galley/pantry (E3), and upper mini-bar stair head (E4).' },
  { code: 'FB', name: 'Marine Fire Blanket', deck: 'Lower Deck', standard: 'ISO 9094', detail: 'Rapid-pull deployment adjacent to the galley pantry prep counter.' },
  { code: 'AL', name: 'Fire & Heat Alarms', deck: 'Lower Deck', standard: 'ISO 9094 / 10133', detail: 'DC-powered thermal/smoke sensors covering stair void and galley bay.' },
  { code: 'EL', name: 'Emergency Lighting', deck: 'Lower Deck', standard: 'ISO 10133', detail: 'Battery-backed extra-low-voltage DC illumination at stair base and exit.' },
  { code: 'LJ', name: 'Personal Flotation Locker', deck: 'Lower Deck', standard: 'ISO 12402', detail: '12–15 adult & child lifejackets matching maximum safety-margin capacity.' },
  { code: 'LB1 & LB2', name: 'Lifebuoys with Throwing Line', deck: 'Lower Deck', standard: 'ISO 15085', detail: 'Bow & stern perimeter-mounted man-overboard recovery rings + boarding ladder.' },
];

export const ISO_STANDARDS: IsoStandardItem[] = [
  { code: 'ISO 12215 (Pt 5 & 7)', title: 'Multihull Scantlings', scope: '5–6 mm bottom & 4–5 mm side shell 5083 aluminum plating' },
  { code: 'ISO 12217-1 / -3', title: 'Intact Stability & Buoyancy', scope: '45%–55% reserve buoyancy across 3,725–5,675 kg displacement' },
  { code: 'ISO 15083', title: 'Bilge-Pumping Systems', scope: 'Dedicated electric + manual bilge pickup per watertight compartment' },
  { code: 'ISO 9093', title: 'Seacocks & Through-Hulls', scope: 'Welded aluminum bosses & marine-grade seacocks' },
  { code: 'ISO 8099-1 / -2', title: 'Zero-Discharge Retention', scope: '220 L greywater + 150 L blackwater sealed tanks & shore pump-out' },
  { code: 'ISO 9094', title: 'Small Craft Fire Protection', scope: 'E1, E3, E4 extinguishers, fire blanket FB & dual AL alarms' },
  { code: 'ISO 10133', title: 'ELV DC Electrical Systems', scope: 'Isolated battery bay under lowest stairs + emergency light EL' },
  { code: 'ISO 12402', title: 'Personal Flotation Devices', scope: 'Dedicated LJ locker sized for 10 guests + 12–15 safety buffer' },
  { code: 'ISO 15085', title: 'Man-Overboard Recovery', scope: 'Dual LB1 & LB2 lifebuoys with lines + perimeter safety rails' },
  { code: 'ABYC H-41', title: 'Reboarding & Handholds', scope: 'Side boarding entrance + marine reboarding ladder & stair rails' },
];

export interface BuildCostLineItem {
  id: string;
  category: string;
  specSummary: string;
  singleUnitLkr: number;
  batchUnitLkr: number;
  sharePercent: number;
  colorHex: string;
}

export const SINGLE_UNIT_BUILD_COST_LKR = 5350000;
export const BATCH_UNIT_BUILD_COST_LKR = 4850000;
export const SHARED_TUG_COST_LKR = 1850000;

export const BUILD_COST_LINE_ITEMS: BuildCostLineItem[] = [
  {
    id: 'aluminum-hulls',
    category: '5083 Marine Aluminum Twin Hulls & Cross-Beams',
    specSummary:
      '1,030–1,480 kg welded 5083-H116/H321 plate (4–6 mm) & extrusions, 5–6 cross-beams, 4 watertight bays/hull, 8 hatches, copper-free bottom coat & sacrificial anodes.',
    singleUnitLkr: 2450000,
    batchUnitLkr: 2220000,
    sharePercent: 45.8,
    colorHex: '#111827',
  },
  {
    id: 'superstructure',
    category: 'Double-Deck Timber/Composite Structure & Furniture',
    specSummary:
      '18 m² lower deck + 12 m² upper deck, 13-step staircase, vertical slat cladding, enclosed washroom, galley pantry, L-sofa, upper mini-bar + 3 stools & pitched roof.',
    singleUnitLkr: 1350000,
    batchUnitLkr: 1230000,
    sharePercent: 25.2,
    colorHex: '#DC2626',
  },
  {
    id: 'solar-electrical',
    category: '900 W Solar & 5.12 kWh Off-Grid Electrical (Option A)',
    specSummary:
      '3 × 300 W solar panels, 25.6 V / 5.12 kWh battery bank, MPPT, 1,500 W pure-sine inverter, DP, pantry fridge, bar cooler, 3 fans, L1/L2/L3/NL lights & outlets (140 kg).',
    singleUnitLkr: 680000,
    batchUnitLkr: 620000,
    sharePercent: 12.7,
    colorHex: '#EF4444',
  },
  {
    id: 'plumbing-tanks',
    category: 'Zero-Discharge Plumbing & 620 L Tank System',
    specSummary:
      '2 × 125 L fresh tanks, 220 L greywater tank, 150 L blackwater tank, 24 L pressure tank, marine pump, filter, toilet, basin, galley & bar sinks, bilge pickups & shore pump-outs.',
    singleUnitLkr: 480000,
    batchUnitLkr: 430000,
    sharePercent: 9.0,
    colorHex: '#4B5563',
  },
  {
    id: 'safety-survey',
    category: 'ISO / DGMS Safety Equipment & Survey Prep',
    specSummary:
      '3 fire extinguishers (E1/E3/E4), fire blanket (FB), dual alarms (AL), emergency light (EL), 12–15 lifejackets (LJ), 2 lifebuoys (LB1/LB2), swim ladder & survey prep.',
    singleUnitLkr: 250000,
    batchUnitLkr: 225000,
    sharePercent: 4.7,
    colorHex: '#991B1B',
  },
  {
    id: 'bamboo-shades',
    category: 'Lightweight Retractable Bamboo / Timber Side Shades',
    specSummary:
      'Breathable woven bamboo & slim treated-timber slat roll-up blinds (~28 kg total) with marine cord pulleys along lower & upper side rails—raise or lower on demand.',
    singleUnitLkr: 140000,
    batchUnitLkr: 125000,
    sharePercent: 2.6,
    colorHex: '#D1D5DB',
  },
];

export interface TeamMember {
  id: string;
  order: number;
  name: string;
  initials: string;
  role: string;
  discipline: 'naval' | 'systems' | 'venture';
  focus: string;
  avatarSrc?: string;
  avatarPosition?: string;
  accentBg: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'nisaga-gunathilake',
    order: 1,
    name: 'Nisaga Gunathilake',
    initials: 'NG',
    role: 'Project Lead & Structural Integration',
    discipline: 'venture',
    focus: 'Coordinates cross-discipline vessel engineering, regulatory sign-offs, and pilot launch readiness.',
    avatarSrc: '/assets/aistudio/Nisaga_Gunathilake_9dc0efa8.jpeg',
    avatarPosition: 'object-[50%_20%]',
    accentBg: 'from-[#DC2626] to-[#991B1B]',
  },
  {
    id: 'lithum-dissanayaka',
    order: 2,
    name: 'Lithum Vidusahan Dissanayaka',
    initials: 'LD',
    role: 'Naval Architecture & 5083 Hull Lead',
    discipline: 'naval',
    focus: 'Twin-hull scantling sizing, 45%–55% reserve buoyancy balance, and watertight compartment layout.',
    avatarSrc: '/assets/aistudio/Lithum_Vidusahan_Dissanayaka_6368e1ef.jpeg',
    avatarPosition: 'object-[50%_18%]',
    accentBg: 'from-[#111827] to-[#374151]',
  },
  {
    id: 'wanuja-thisun',
    order: 3,
    name: 'Wanuja Thisun',
    initials: 'WT',
    role: 'Marine Operations & Charter Safety',
    discipline: 'venture',
    focus: 'Hub-and-spoke tow logistics, ISO lifejacket/lifebuoy station drills, and guest boarding safety.',
    avatarSrc: '/assets/aistudio/Wanuja_Thisun_3c279c6e.jpeg',
    avatarPosition: 'object-[50%_56%]',
    accentBg: 'from-[#DC2626] to-[#991B1B]',
  },
  {
    id: 'naily-panditharatne',
    order: 4,
    name: 'Naily Panditharatne',
    initials: 'NP',
    role: 'CapEx Structuring & Investor Relations',
    discipline: 'venture',
    focus: 'Economical yard BOM structuring, batch build CapEx optimization, and investor briefings.',
    avatarSrc: '/assets/aistudio/Naily_Panditharatne_bd1a925e.jpeg',
    avatarPosition: 'object-[50%_45%]',
    accentBg: 'from-[#111827] to-[#374151]',
  },
  {
    id: 'udula-banda',
    order: 5,
    name: 'Udula Banda',
    initials: 'UB',
    role: 'Deck Interiors & Bamboo Shade Craft',
    discipline: 'naval',
    focus: '18 m² lower lounge ergonomics, upper sky-bar styling, and lightweight roll-up bamboo blinds.',
    avatarSrc: '/assets/aistudio/Udula_Banda_1d57a7a2.jpeg',
    avatarPosition: 'object-[50%_28%]',
    accentBg: 'from-[#DC2626] to-[#991B1B]',
  },
  {
    id: 'anuhas-kodithuwakku',
    order: 6,
    name: 'Anuhas Kodithuwakku',
    initials: 'AK',
    role: 'Solar PV & Off-Grid Electrical Lead',
    discipline: 'systems',
    focus: '900 W solar array, 25.6 V / 5.12 kWh LiFePO4 battery bank, MPPT, and isolated stair-base bay.',
    avatarSrc: '/assets/aistudio/Anuhas_Kodithuwakku_35aefa54.jpeg',
    avatarPosition: 'object-[50%_10%]',
    accentBg: 'from-[#111827] to-[#374151]',
  },
  {
    id: 'nuwanjana-narayana',
    order: 7,
    name: 'Nuwanjana Narayana',
    initials: 'NN',
    role: 'Commercial Strategy & Resort Partnerships',
    discipline: 'venture',
    focus: 'Dry-zone hospitality alliances, B2B charter contracts, and SLTDA tourism compliance.',
    avatarSrc: '/assets/aistudio/Nuwanjana_Narayana_56875a86.jpeg',
    avatarPosition: 'object-[50%_18%]',
    accentBg: 'from-[#DC2626] to-[#991B1B]',
  },
  {
    id: 'sanuja-deshabandu',
    order: 8,
    name: 'Sanuja Deshabandu',
    initials: 'SD',
    role: 'Marine Yard Fabrication & Assembly',
    discipline: 'naval',
    focus: 'Welded aluminum cross-beam erection, deck framing, and shipyard QA/QC inspection.',
    avatarSrc: '/assets/aistudio/Sanuja_Deshabandu_a19747a2.jpeg',
    avatarPosition: 'object-[50%_22%]',
    accentBg: 'from-[#111827] to-[#374151]',
  },
  {
    id: 'hiruna-hewapathirana',
    order: 9,
    name: 'Hiruna Hewapathirana',
    initials: 'HH',
    role: 'Zero-Discharge Plumbing & Bilge Systems',
    discipline: 'systems',
    focus: '620 L symmetrical tankage (fresh, grey, black), concealed L-sofa pump locker, and bilge pickups.',
    avatarSrc: '/assets/aistudio/Hiruna_Hewapathirana_be7ecf98.jpeg',
    avatarPosition: 'object-[50%_20%]',
    accentBg: 'from-[#DC2626] to-[#991B1B]',
  },
  {
    id: 'nikeshi-fernando',
    order: 10,
    name: 'Nikeshi Fernando',
    initials: 'NF',
    role: 'Eco-Compliance & Lagoon Conservation',
    discipline: 'systems',
    focus: 'CEA wetland preservation, copper-free bottom coat standards, and zero-emission charter guidelines.',
    avatarSrc: '/assets/aistudio/Nikeshi_Fernando_39b7c095.jpeg',
    avatarPosition: 'object-[50%_18%]',
    accentBg: 'from-[#111827] to-[#374151]',
  },
];

export interface MasterEngineeringSpec {
  system: string;
  specification: string;
  investorValue: string;
}

export const MASTER_ENGINEERING_SPECS: MasterEngineeringSpec[] = [
  {
    system: 'Platform & Footprint',
    specification: 'Twin welded 5083 marine-grade aluminum hulls (with 5083/6061-T6 extrusions) supporting an 18.0 m² (3.0 m × 6.0 m) lower deck',
    investorValue: '100% recyclable, zero resin/VOC fabrication, no microplastic shedding, low maintenance, and long asset life',
  },
  {
    system: 'Hull Dimensions & Buoyancy',
    specification: '~6.0 m LOA per hull, 0.70–0.80 m beam per hull, 0.85–1.00 m hull depth; 6.5–8.0 m³ combined volume (45%–55% reserve buoyancy)',
    investorValue: 'High stability on calm lagoons; shallow draft suited for brackish channels and sandbar-adjacent waters',
  },
  {
    system: 'Watertight Subdivision',
    specification: '4 sealed compartments per hull (8 bays total: H1–H4, H5–H8) with gasketed inspection hatches + bilge pickups',
    investorValue: 'High survivability and clear marine survey verification',
  },
  {
    system: 'Guest Capacity',
    specification: 'Designed for ~10 guests normal operation; sized for 12–15 persons safety margin',
    investorValue: 'Reliable 10-guest operational capacity with built-in regulatory safety buffer',
  },
  {
    system: 'Off-Grid Solar & Power',
    specification: '900 W solar (3 × 300 W over 5.6 m²), 25.6 V system, 5.12 kWh battery (4.61 kWh usable), 1,500 W inverter',
    investorValue: 'Zero utility grid connection required; 1.8 days autonomy at 2.5 kWh/day design load (4.5 peak sun hrs, 70% derate assumed)',
  },
  {
    system: 'Onboard Power Points',
    specification: '6 × USB/12 V points, 3 × 230 V double sockets, dedicated battery bay under stairs',
    investorValue: 'Supports guest charging, bar/galley appliances, and isolated safety circuits',
  },
  {
    system: 'Fresh Water System',
    specification: '250 L total (2 × 125 L baffled tanks in H3 & H7) + pressure pump + 24 L pressure tank',
    investorValue: 'Steady water pressure across lower basin, pantry, toilet flush, and upper mini bar without cross-hull slosh',
  },
  {
    system: 'Zero-Discharge Waste',
    specification: '220 L grey water tank (H2) + 150 L black water holding tank (H6) with odor-filtered vents & deck pump-outs',
    investorValue: 'Zero overboard waste discharge; engineered to prevent lagoon contamination',
  },
  {
    system: 'Marine Safety Suite',
    specification: 'Extinguishers (E1, E3, E4), fire blanket (FB), always-on alarms (AL), emergency lights (EL), lifejackets (LJ), 2 lifebuoys with lines (LB1, LB2), boarding ladder',
    investorValue: 'Built to align with ISO small-craft fire, electrical, flotation, and man-overboard standards',
  },
];

export interface DryZoneLagoonSite {
  id: string;
  name: string;
  province: string;
  scaleMetric: string;
  highlights: string;
  diligenceNote: string;
}

export const DRY_ZONE_LAGOON_SITES: DryZoneLagoonSite[] = [
  {
    id: 'batticaloa',
    name: 'Batticaloa Lagoon',
    province: 'Eastern Province',
    scaleMetric: '~50 km Sheltered Waterway',
    highlights: 'Calm brackish stretches near Batticaloa and Pasikudah with strong cultural and heritage appeal.',
    diligenceNote: 'Site routing accounts for local mudflats, fishing/prawn gear, and northeast monsoon wind shifts (Nov–Jan).',
  },
  {
    id: 'trincomalee',
    name: 'Trincomalee / Koddiyar Bay Lagoons',
    province: 'Eastern Province',
    scaleMetric: 'Sheltered Hub & High Solar Yield',
    highlights: 'High-profile tourism corridor featuring calm sheltered coves and dependable dry-zone sunshine.',
    diligenceNote: 'Mooring zones stay strictly clear of naval/port restricted areas and commercial shipping lanes with coastal clearances.',
  },
  {
    id: 'arugam-bay',
    name: 'Arugam Bay / Pottuvil Lagoon',
    province: 'Ampara · Southeastern Dry Zone',
    scaleMetric: 'Peak Dry Season ~Apr–Sep',
    highlights: 'Dry, sunny main season paired with strong eco-safari, mangrove, and experiential tourism demand.',
    diligenceNote: 'Pre-deployment verification covers seasonal water depth, sandbar openings, and wildlife/elephant corridors.',
  },
  {
    id: 'jaffna',
    name: 'Jaffna Lagoon & Northern Lagoons',
    province: 'Northern Province',
    scaleMetric: 'Expansive Low-Crowding Basin',
    highlights: 'Scenic shallow lagoon network offering low vessel crowding and distinctive northern cultural tourism appeal.',
    diligenceNote: 'Requires site-specific depth checks across tidal flats, bird sanctuary buffer zones, and shore pump-out access.',
  },
];

export interface InvestorInsightCard {
  id: string;
  title: string;
  summary: string;
}

export const INVESTOR_REGULATORY_FIT: InvestorInsightCard[] = [
  {
    id: 'sltda-fit',
    title: 'Clear SLTDA Vessel & House-Boat Fit',
    summary:
      'SLTDA’s leisure boat and small vessel registration framework recognizes twin-hulled catamarans and house-boats equipped with living facilities (galley/pantry and toilet) operating under DGMS marine survey and seaworthiness rules.',
  },
  {
    id: 'seaworthiness',
    title: 'Built-In Seaworthiness & Structural Credibility',
    summary:
      'Twin welded 5083 marine aluminum hulls, 4 watertight compartments per hull, 45%–55% reserve buoyancy, and ISO small-craft standards support marine survey verification and hull insurance.',
  },
  {
    id: 'zero-discharge-cea',
    title: 'Zero Overboard Discharge & CEA / MEPA Alignment',
    summary:
      'Retaining 220 L grey water and 150 L black water onboard with deck pump-out fittings and copper-free bottom coating aligns with zero-pollution expectations across SLTDA sustainability criteria, CEA, MEPA, and coastal/local authorities.',
  },
  {
    id: 'offgrid-safety',
    title: 'Off-Grid Autonomy & Integrated Safety',
    summary:
      '900 W solar + 5.12 kWh battery + 1,500 W inverter eliminates shore grid delays, while integrated fire suppression, alarms, emergency lighting, lifejackets, lifebuoys, and boarding ladder address core marine safety rules.',
  },
];

export const INVESTOR_GROUND_REALITIES: InvestorInsightCard[] = [
  {
    id: 'shore-logistics',
    title: 'Shore Logistics Are Essential',
    summary:
      'Zero overboard discharge and off-grid solar keep the hut self-contained on the water, but reliable operations still depend on scheduled shore pump-out, 250 L fresh water resupply, safe mooring/tender access, and compliant waste disposal.',
  },
  {
    id: 'power-loads',
    title: 'Power Modeling vs. Peak Loads',
    summary:
      'The electrical plan (4.5 peak sun hours, 70% derate, 2.5 kWh/day design load, 1.8 days autonomy) assumes disciplined energy use; heavy cooling appliances or extended cloudy spells require load management or battery/solar upsizing.',
  },
  {
    id: 'prelaunch-permitting',
    title: 'Pre-Launch Permitting & Site Due Diligence',
    summary:
      'Investors should budget timeline and runway for DGMS marine survey and registration, environmental/coastal/local clearances, SLTDA licensing, qualified crew onboarding, and seasonal lagoon depth checks.',
  },
];



