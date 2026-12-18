import type {
  DnaMetric,
  ProductProfile,
  ReviewItem,
  TopicInsight,
  ViralAlert,
} from '@/types/review';

export interface ProductSeed {
  id: string;
  name: string;
  aliases: string[];
  category: string;
  totalReviewsAnalyzed: number;
  platformsCount: number;
  botFilteredCount: number;
  dnaMetrics: DnaMetric[];
  topics: TopicInsight[];
  viralAlerts: ViralAlert[];
  reviews: ReviewItem[];
  profile: ProductProfile;
}

export const QUICK_PICK_PRODUCTS = [
  'iPhone 15 Pro',
  "Baldur's Gate 3",
  'Tesla Model 3',
  'Starbucks',
  'Sony WH-1000XM5',
  'Rolex Submariner',
] as const;

export const PRODUCT_SEEDS: ProductSeed[] = [
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    aliases: ['iphone', 'iphone 15', 'iphone 15 pro', 'apple iphone'],
    category: 'Flagship Smartphone',
    totalReviewsAnalyzed: 18420,
    platformsCount: 4,
    botFilteredCount: 612,
    profile: {
      productType: 'Flagship Smartphone (Consumer Electronics)',
      subCategory: 'Aerospace Titanium Handheld Computer & Pro Camera System',
      summary:
        'A flagship iOS smartphone engineered by Apple Inc., replacing surgical-grade stainless steel with brushed Grade 5 titanium, introducing a 3nm A17 Pro chip, a customizable Action Button, and USB 3 speeds over USB-C.',
      materials: [
        {
          name: 'Grade 5 Titanium (Ti-6Al-4V)',
          role: 'Outer Chassis Band',
          detail:
            'High strength-to-weight aerospace alloy bonded around the perimeter, cutting weight by 19g compared to the stainless-steel iPhone 14 Pro.',
        },
        {
          name: '100% Recycled Aluminum',
          role: 'Internal Structural Frame',
          detail:
            'Thermal-dissipating internal chassis bonded directly to the titanium outer band using solid-state diffusion.',
        },
        {
          name: 'Ceramic Shield Glass',
          role: 'Front Display Cover',
          detail:
            'Corning dual-ion-exchanged glass infused with nano-ceramic crystals for high drop and shatter resistance.',
        },
        {
          name: 'Recycled Rare Earths & Cobalt',
          role: 'Magnets, Taptic Engine & Battery',
          detail:
            '100% recycled rare earth elements in all magnets and 100% recycled cobalt in the lithium-ion battery cell.',
        },
      ],
      howItsMade: [
        {
          step: '01',
          title: 'Solid-State Titanium-Aluminum Bonding',
          detail:
            'Precision-machined Grade 5 titanium bars are thermo-mechanically diffused onto an internal 100% recycled aluminum frame without glue.',
        },
        {
          step: '02',
          title: '14-Hour PVD Color Finishing',
          detail:
            'Physical Vapor Deposition (PVD) coats the brushed titanium band in microscopic metallic oxide layers for durability.',
        },
        {
          step: '03',
          title: '3nm Silicon & Tetraprism Optics Assembly',
          detail:
            'TSMC-fabricated A17 Pro 3nm SoC, OLED Super Retina XDR panel, and 48MP / 5x optical sensor assemblies are aligned in cleanrooms.',
        },
        {
          step: '04',
          title: 'Calibration & Environmental Sealing',
          detail:
            'Each unit undergoes TrueDepth Face ID optical calibration, acoustic chamber testing, and IP68 water-seal verification.',
        },
      ],
      inventorAndHistory: {
        creatorOrFounder:
          'Apple Inc. (founded by Steve Jobs, Steve Wozniak & Ronald Wayne in 1976; iPhone line pioneered under Steve Jobs in 2007)',
        yearIntroduced: 'September 12, 2023 (Original iPhone: January 9, 2007)',
        originLocation: 'Cupertino, California, USA (Final assembly in China & India)',
        story:
          'Building on the 2007 original iPhone that fused a multi-touch screen, mobile web communicator, and iPod into one slate, the 15 Pro debuted Apple’s first titanium smartphone body and first universal USB-C port on a Pro iPhone.',
      },
      fameAndImpact: {
        headlineStat: '2.3B+ Cumulative iPhones Sold Globally',
        reachSummary:
          'One of the most recognizable consumer hardware lineages ever created, shaping mobile photography, app economies, and handheld computing.',
        milestones: [
          'First smartphone commercially shipping a 3-nanometer processor (A17 Pro) capable of native hardware ray tracing.',
          'Transitioned the Pro lineup from Lightning to USB-C (up to 10 Gbps USB 3 external SSD ProRes recording).',
          'Adopted widely by mobile filmmakers and photojournalists for ACES color workflow and ProRes Log output.',
        ],
        culturalImpact:
          'Transformed pocket photography into a default creative medium and forced industry-wide shifts toward USB-C, titanium alloys, and computational optics.',
      },
      factReliabilityLabel: 'Verified Specifications & Historical Record',
      sources: [
        {
          label: 'Wikipedia — iPhone 15 Pro',
          url: 'https://en.wikipedia.org/wiki/IPhone_15_Pro',
        },
        {
          label: 'Apple Newsroom — iPhone 15 Pro Specs',
          url: 'https://www.apple.com/newsroom/2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/',
        },
      ],
    },
    dnaMetrics: [
      { metric: 'Performance', score: 95 },
      { metric: 'Reliability', score: 82 },
      { metric: 'Value', score: 74 },
      { metric: 'Innovation', score: 91 },
      { metric: 'Support', score: 79 },
    ],
    topics: [
      { topic: 'Camera & Low-Light Video', percentage: 86 },
      { topic: 'Titanium Build & Weight', percentage: 71 },
      { topic: 'Thermal Throttling', percentage: 44 },
      { topic: 'Battery Endurance', percentage: 63 },
      { topic: 'USB-C Transfer Speeds', percentage: 52 },
    ],
    viralAlerts: [
      {
        id: 'iphone-thermal',
        title: 'Thermal Spike Under Fast Charging',
        detail:
          'Mentions of warm chassis temperatures during 4K ProRes capture and MagSafe fast charging rose across early Reddit threads before iOS 17.0.3 thermal tuning.',
        severity: 'critical',
        deltaLabel: '+185% 48h',
      },
      {
        id: 'iphone-standby',
        title: 'Background Drain on Early Patch',
        detail:
          'Overnight standby drain increased temporarily for early adopters indexing large photo libraries.',
        severity: 'warning',
        deltaLabel: '+42% 7d',
      },
    ],
    reviews: [
      {
        id: 'ip-1',
        source: 'Reddit',
        author: 'u/optics_nerd',
        timestamp: '6h ago',
        rating: 5,
        text: 'The telephoto lens and ProRes Log footage on iPhone 15 Pro completely replaced my travel B-cam. Low-light stabilization is unreal.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'ip-2',
        source: 'Amazon',
        author: 'M. Castellano',
        timestamp: '1d ago',
        rating: 4,
        text: 'Titanium frame feels dramatically lighter in the hand than the 14 Pro, and USB-C finally lets me offload raw files straight to an SSD.',
        sentiment: 'Positive',
        emotion: 'Satisfied',
        verifiedHuman: true,
      },
      {
        id: 'ip-3',
        source: 'Reddit',
        author: 'u/thermal_check',
        timestamp: '1d ago',
        rating: 2,
        text: 'Gets noticeably hot near the camera plateau when gaming or charging simultaneously. Battery drops faster than expected on 5G.',
        sentiment: 'Negative',
        emotion: 'Frustrated',
        verifiedHuman: true,
      },
      {
        id: 'ip-4',
        source: 'Google',
        author: 'Priya Nair',
        timestamp: '2d ago',
        rating: 5,
        text: 'Action Button mapped to voice memos and camera saved me dozens of missed moments. Display brightness outdoors is crisp.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'ip-5',
        source: 'App Store',
        author: 'Devon K.',
        timestamp: '3d ago',
        rating: 3,
        text: 'Solid upgrade if coming from an iPhone 12, though battery endurance feels roughly similar to last generation and the price remains steep.',
        sentiment: 'Neutral',
        emotion: 'Mixed',
        verifiedHuman: true,
      },
      {
        id: 'ip-6',
        source: 'Amazon',
        author: 'Elena R.',
        timestamp: '4d ago',
        rating: 5,
        text: 'A17 Pro handles demanding games smoothly and FaceTime Voice Isolation works remarkably well in crowded airports.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'ip-7',
        source: 'Google',
        author: 'Tariq Mahmood',
        timestamp: '5d ago',
        rating: 2,
        text: 'Support replaced my unit smoothly, but waiting 9 days for stock in my storage tier was frustrating.',
        sentiment: 'Negative',
        emotion: 'Disappointed',
        verifiedHuman: true,
      },
      {
        id: 'ip-8',
        source: 'Reddit',
        author: 'u/clean_tech_bot',
        timestamp: '6d ago',
        rating: 5,
        text: 'Best phone ever buy now five stars amazing product highly recommend every friend buy today.',
        sentiment: 'Positive',
        emotion: 'Satisfied',
        verifiedHuman: false,
      },
    ],
  },
  {
    id: 'baldurs-gate-3',
    name: "Baldur's Gate 3",
    aliases: ['baldurs gate', "baldur's gate 3", 'bg3', 'larian'],
    category: 'Fantasy Role-Playing Video Game (CRPG)',
    totalReviewsAnalyzed: 34210,
    platformsCount: 4,
    botFilteredCount: 280,
    profile: {
      productType: 'Interactive Role-Playing Video Game (Software / Entertainment)',
      subCategory: 'Single-Player & Co-op Turn-Based CRPG (D&D 5th Edition)',
      summary:
        'A sprawling narrative-driven RPG created by Belgian studio Larian Studios, translating Dungeons & Dragons 5th Edition rules into a reactive, fully voice-acted and motion-captured digital campaign.',
      materials: [
        {
          name: 'Divinity 4.0 Proprietary Engine',
          role: 'Core Simulation & Rendering Codebase',
          detail:
            'Custom C++ engine powering turn-based combat physics, Vulkan / DirectX 12 rendering, and branching world-state persistence.',
        },
        {
          name: 'Full-Body Motion & Facial Capture',
          role: 'Character Performance',
          detail:
            'Over 248 voice and motion-capture performers recorded full cinematic scenes rather than static dialogue portraits.',
        },
        {
          name: 'D&D 5th Edition Systems',
          role: 'Combat & Dice Mechanics',
          detail:
            'Digital simulation of tabletop classes, dice rolls, vertical terrain, and elemental spell interactions.',
        },
        {
          name: 'Digital & Physical Disc Media',
          role: 'Distribution Format',
          detail:
            'Shipped DRM-free/standard digital downloads (~150 GB) and multi-disc Deluxe collector editions with zero microtransactions.',
        },
      ],
      howItsMade: [
        {
          step: '01',
          title: 'Branching Narrative Scripting',
          detail:
            'Writers mapped thousands of interconnected quest outcomes and companion approval arcs across three massive acts.',
        },
        {
          step: '02',
          title: 'Performance Capture Studio Production',
          detail:
            'Actors performed full scenes in mocap rigs to capture micro-expressions, posture, and cinematic camera framing.',
        },
        {
          step: '03',
          title: 'Systemic Physics & Encounter Design',
          detail:
            'Designers built interactive environments where water conducts lightning, grease ignites, and verticality alters combat odds.',
        },
        {
          step: '04',
          title: 'Three-Year Early Access Telemetry',
          detail:
            'Millions of Act 1 Early Access playthroughs guided pacing, UI improvements, and edge-case reactivity before the August 2023 launch.',
        },
      ],
      inventorAndHistory: {
        creatorOrFounder:
          'Larian Studios (founded by Swen Vincke in 1996; original Baldur’s Gate created by BioWare in 1998)',
        yearIntroduced: 'August 3, 2023 (Full PC Launch; Early Access began Oct 2020)',
        originLocation: 'Ghent, Belgium (with global Larian studios)',
        story:
          'Independent studio Larian Studios pitched Wizards of the Coast for years to revive the classic Baldur’s Gate RPG series, financing an ambitious AAA-scale production without live-service monetization.',
      },
      fameAndImpact: {
        headlineStat: 'First Game to Sweep All 5 Major GOTY Awards',
        reachSummary:
          'Won Game of the Year at The Game Awards, BAFTA, D.I.C.E., GDC, and Golden Joystick Awards while sparking industry debate over single-player value.',
        milestones: [
          'Reached 875,343 peak concurrent players on Steam within weeks of launch.',
          'Earned universal critical acclaim (96 Metascore on PC) and Overwhelmingly Positive Steam user consensus.',
          'Shipped complete without battle passes, loot boxes, or paid cosmetic shops.',
        ],
        culturalImpact:
          'Proved that deep, turn-based tabletop RPG mechanics and uncompromising single-player storytelling can achieve mainstream blockbuster status.',
      },
      factReliabilityLabel: 'Verified Historical & Technical Record',
      sources: [
        {
          label: "Wikipedia — Baldur's Gate 3",
          url: 'https://en.wikipedia.org/wiki/Baldur%27s_Gate_3',
        },
      ],
    },
    dnaMetrics: [
      { metric: 'Performance', score: 81 },
      { metric: 'Reliability', score: 86 },
      { metric: 'Value', score: 98 },
      { metric: 'Innovation', score: 97 },
      { metric: 'Support', score: 93 },
    ],
    topics: [
      { topic: 'Branching Narrative & Choice', percentage: 92 },
      { topic: 'Turn-Based Combat Depth', percentage: 78 },
      { topic: 'Act 3 Frame Pacing', percentage: 41 },
      { topic: 'Co-op & Companion Writing', percentage: 84 },
      { topic: 'Zero Microtransactions', percentage: 69 },
    ],
    viralAlerts: [
      {
        id: 'bg3-act3',
        title: 'Act 3 Crowd CPU Bottleneck',
        detail:
          'Dense city areas trigger frame-time dips on older 6-core CPUs; community recommends toggling dynamic crowds.',
        severity: 'warning',
        deltaLabel: '+68% 7d',
      },
      {
        id: 'bg3-mods',
        title: 'Patch Mod-Order Conflicts',
        detail:
          'Major patches temporarily require updating community mod frameworks on heavily customized saves.',
        severity: 'warning',
        deltaLabel: '+54% 48h',
      },
    ],
    reviews: [
      {
        id: 'bg-1',
        source: 'Reddit',
        author: 'u/dnd_tactician',
        timestamp: '4h ago',
        rating: 5,
        text: "180 hours in and I'm still discovering dialogue trees and environmental combat combos I missed on two prior runs. Worth every penny.",
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'bg-2',
        source: 'Google',
        author: 'Hannah Brooks',
        timestamp: '1d ago',
        rating: 5,
        text: 'Voice acting and companion arcs set a new benchmark for RPGs. No battle pass, no cash shop, just pure craftsmanship.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'bg-3',
        source: 'Amazon',
        author: 'lucas_v',
        timestamp: '2d ago',
        rating: 4,
        text: 'Combat strategy is deeply rewarding, though inventory management across four party members gets tedious late game.',
        sentiment: 'Positive',
        emotion: 'Satisfied',
        verifiedHuman: true,
      },
      {
        id: 'bg-4',
        source: 'Reddit',
        author: 'u/frame_hunter',
        timestamp: '3d ago',
        rating: 3,
        text: 'Act 1 and Act 2 run like butter, but Lower City in Act 3 still stutters noticeably during dense encounters.',
        sentiment: 'Neutral',
        emotion: 'Mixed',
        verifiedHuman: true,
      },
      {
        id: 'bg-5',
        source: 'App Store',
        author: 'CrossSaveUser',
        timestamp: '4d ago',
        rating: 5,
        text: 'Cross-progression works seamlessly, and Larian patches keep fixing community edge cases.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'bg-6',
        source: 'Google',
        author: 'Kenji Sato',
        timestamp: '5d ago',
        rating: 2,
        text: 'Steep learning curve for newcomers unfamiliar with 5e rules, and split-screen camera occasionally clips during dialogue.',
        sentiment: 'Negative',
        emotion: 'Disappointed',
        verifiedHuman: true,
      },
      {
        id: 'bg-7',
        source: 'Amazon',
        author: 'Claire D.',
        timestamp: '6d ago',
        rating: 5,
        text: 'Co-op chaos with friends made this our favorite game of the decade.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
    ],
  },
  {
    id: 'tesla-model-3',
    name: 'Tesla Model 3',
    aliases: ['tesla', 'model 3', 'tesla model 3', 'ev'],
    category: 'Electric Sedan (Automotive)',
    totalReviewsAnalyzed: 15890,
    platformsCount: 4,
    botFilteredCount: 740,
    profile: {
      productType: 'Battery-Electric Compact Executive Sedan (Automotive)',
      subCategory: 'Zero-Emission Mass-Market Electric Vehicle',
      summary:
        'A four-door battery-electric sedan built by Tesla, Inc., engineered around a flat underfloor battery pack, minimalist central touchscreen cockpit, and integrated Supercharger fast-charging ecosystem.',
      materials: [
        {
          name: 'High-Strength Steel & Aluminum',
          role: 'Body-in-White Safety Cage',
          detail:
            'Mixed-metal chassis pairs ultra-high-strength martensitic steel around the passenger cell with aluminum closures and subframes.',
        },
        {
          name: 'LFP / NCA Lithium-Ion Cells',
          role: 'Underfloor Battery Pack',
          detail:
            'Standard-range variants utilize cobalt-free Lithium Iron Phosphate (LFP) chemistry; Long Range & Performance use high-energy nickel-rich cells.',
        },
        {
          name: 'Acoustic Laminated Glass',
          role: 'Roof & Cabin Windows',
          detail:
            'Double-pane acoustic glass (expanded to rear windows in the 2023+ refresh) reduces wind and highway road noise.',
        },
        {
          name: 'Synthetic Polyurethane Leather',
          role: 'Vegan Interior Trim',
          detail:
            'Animal-free seating upholstery designed for stain resistance and thermal durability alongside recycled cabin textiles.',
        },
      ],
      howItsMade: [
        {
          step: '01',
          title: 'Automated Stamping & Mixed-Metal Body Welding',
          detail:
            'High-tonnage presses stamp steel and aluminum panels, which robotic welders and structural adhesives join into a rigid safety shell.',
        },
        {
          step: '02',
          title: 'Underfloor Battery & Drive-Unit Marriage',
          detail:
            'Thermal-managed battery modules and permanent-magnet synchronous reluctance electric motors are bolted directly from beneath the body.',
        },
        {
          step: '03',
          title: 'Minimalist Interior & Software Flashing',
          detail:
            'Single horizontal touchscreen, heat-pump HVAC system, and multi-camera vision hardware are installed and flashed with Tesla OS.',
        },
        {
          step: '04',
          title: 'Dynamometer, Water-Test & Track Calibration',
          detail:
            'Finished cars pass high-pressure monsoon leak chambers, wheel alignment, and camera self-calibration checks.',
        },
      ],
      inventorAndHistory: {
        creatorOrFounder:
          'Tesla, Inc. (founded 2003 by Martin Eberhard & Marc Tarpenning; funded & led into mass production with Elon Musk, JB Straubel & Ian Wright)',
        yearIntroduced: 'Unveiled March 31, 2016; First deliveries July 28, 2017',
        originLocation: 'Fremont, California, USA & Gigafactory Shanghai, China',
        story:
          'Designed to deliver Tesla’s "Part 3" master plan goal—an affordable, high-volume electric sedan with long range and access to a proprietary high-speed charging network.',
      },
      fameAndImpact: {
        headlineStat: 'First EV to Exceed 1 Million Global Cumulative Sales',
        reachSummary:
          'Became the world’s top-selling plug-in electric car for consecutive years (2018–2020) and proved mass-market demand for battery EVs.',
        milestones: [
          'Over 400,000 refundable reservations placed within weeks of its March 2016 unveiling.',
          'Earned 5-star crash ratings across NHTSA, Euro NCAP, and ANCAP safety assessments.',
          'Pioneered over-the-air (OTA) vehicle firmware updates and unified Supercharger route planning.',
        ],
        culturalImpact:
          'Forced legacy automakers worldwide to accelerate electric platform investments and popularized minimalist software-defined cockpits.',
      },
      factReliabilityLabel: 'Verified Automotive & Historical Record',
      sources: [
        {
          label: 'Wikipedia — Tesla Model 3',
          url: 'https://en.wikipedia.org/wiki/Tesla_Model_3',
        },
      ],
    },
    dnaMetrics: [
      { metric: 'Performance', score: 94 },
      { metric: 'Reliability', score: 75 },
      { metric: 'Value', score: 86 },
      { metric: 'Innovation', score: 93 },
      { metric: 'Support', score: 56 },
    ],
    topics: [
      { topic: 'Supercharger Network & Range', percentage: 88 },
      { topic: 'Instant Acceleration & Handling', percentage: 79 },
      { topic: 'Service Center Wait Times', percentage: 58 },
      { topic: 'Minimalist Stalkless Controls', percentage: 51 },
      { topic: 'Cabin Quietness (Refreshed)', percentage: 64 },
    ],
    viralAlerts: [
      {
        id: 'tm3-service',
        title: 'Service Appointment Backlog',
        detail:
          'Owners in dense metro regions report multi-week waits for cosmetic warranty adjustments and glass replacement.',
        severity: 'critical',
        deltaLabel: '+210% 7d',
      },
      {
        id: 'tm3-wiper',
        title: 'Auto-Wiper False Triggers',
        detail:
          'Camera-based auto-wipers occasionally trigger in dry twilight glare across recent firmware builds.',
        severity: 'warning',
        deltaLabel: '+75% 48h',
      },
    ],
    reviews: [
      {
        id: 'tm-1',
        source: 'Reddit',
        author: 'u/ev_commuter',
        timestamp: '8h ago',
        rating: 5,
        text: 'Refreshed cabin acoustics are night-and-day quieter on the highway, and the Supercharger route planner removes road-trip anxiety.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'tm-2',
        source: 'Google',
        author: 'Marcus Vance',
        timestamp: '1d ago',
        rating: 4,
        text: 'Running costs are a fraction of my old sedan and instant torque makes merging effortless.',
        sentiment: 'Positive',
        emotion: 'Satisfied',
        verifiedHuman: true,
      },
      {
        id: 'tm-3',
        source: 'Reddit',
        author: 'u/stalk_miss',
        timestamp: '2d ago',
        rating: 2,
        text: 'Removing physical turn-signal stalks for steering-wheel buttons is frustrating in roundabouts. Service rescheduling took 18 days.',
        sentiment: 'Negative',
        emotion: 'Frustrated',
        verifiedHuman: true,
      },
      {
        id: 'tm-4',
        source: 'App Store',
        author: 'Nadia P.',
        timestamp: '3d ago',
        rating: 5,
        text: 'Phone-as-key, preconditioning from the app, and Sentry Mode work effortlessly every morning.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'tm-5',
        source: 'Google',
        author: 'Owen Carter',
        timestamp: '4d ago',
        rating: 3,
        text: 'Great drivetrain and infotainment responsiveness, but phantom braking triggered once near an overpass shadow.',
        sentiment: 'Neutral',
        emotion: 'Mixed',
        verifiedHuman: true,
      },
      {
        id: 'tm-6',
        source: 'Amazon',
        author: 'S. Lin',
        timestamp: '5d ago',
        rating: 1,
        text: 'Picked up with minor trunk alignment gap; automated support chat kept looping instead of connecting a live advisor.',
        sentiment: 'Very Negative',
        emotion: 'Frustrated',
        verifiedHuman: true,
      },
      {
        id: 'tm-7',
        source: 'Reddit',
        author: 'u/range_tracker',
        timestamp: '6d ago',
        rating: 4,
        text: 'Real-world winter efficiency dropped ~18% in freezing rain, though cabin heat pump recovers quickly.',
        sentiment: 'Positive',
        emotion: 'Satisfied',
        verifiedHuman: true,
      },
    ],
  },
  {
    id: 'starbucks',
    name: 'Starbucks',
    aliases: ['starbucks', 'coffee', 'sbux'],
    category: 'Specialty Coffeehouse & Beverage Brand',
    totalReviewsAnalyzed: 22640,
    platformsCount: 4,
    botFilteredCount: 910,
    profile: {
      productType: 'Global Specialty Coffeehouse Chain & Packaged Beverage Brand',
      subCategory: 'Third-Wave Espresso Retail & Mobile Loyalty Ecosystem',
      summary:
        'An American multinational chain of coffeehouses and roasteries headquartered in Seattle, famous for dark-roasted Arabica espresso drinks, customizable cold beverages, and mobile order-ahead infrastructure.',
      materials: [
        {
          name: '100% Arabica Coffee Beans',
          role: 'Core Botanical Ingredient',
          detail:
            'High-elevation Coffea arabica sourced across Latin America, East Africa, and Asia-Pacific under C.A.F.E. ethical sourcing practices.',
        },
        {
          name: 'Dairy & Plant-Based Milks',
          role: 'Beverage Base',
          detail:
            'Whole, 2%, nonfat dairy alongside oat, almond, soy, and coconut barista blends formulated for micro-foam steaming.',
        },
        {
          name: 'Water (Triple-Filtered) & Syrups',
          role: 'Extraction & Flavoring',
          detail:
            'Over 98% of brewed coffee is mineral-balanced filtered water paired with natural/flavored syrups and botanical extracts.',
        },
        {
          name: 'Paperboard & Polypropylene Cups',
          role: 'Serving Packaging',
          detail:
            'Double-walled recyclable paper hot cups and recycled-content cold cups engineered for temperature retention.',
        },
      ],
      howItsMade: [
        {
          step: '01',
          title: 'High-Altitude Harvesting & Processing',
          detail:
            'Ripe coffee cherries are picked, washed or naturally processed to extract green beans, dried, milled, and graded.',
        },
        {
          step: '02',
          title: 'Signature Drum Roasting Curves',
          detail:
            'Regional roasting plants apply precise time-temperature curves (Blonde, Medium, Dark) and seal beans in nitrogen-flushed bags.',
        },
        {
          step: '03',
          title: '9-Bar Espresso Extraction',
          detail:
            'In-store automated Mastrena machines grind beans on demand and force 90°C+ filtered water through compacted grounds at ~9 bars.',
        },
        {
          step: '04',
          title: 'Micro-Foam Steaming & Mobile Queueing',
          detail:
            'Baristas texture milk or cold-foam toppings and sequence drive-thru, counter, and mobile-app order tickets.',
        },
      ],
      inventorAndHistory: {
        creatorOrFounder:
          'Jerry Baldwin, Zev Siegl & Gordon Bowker (1971); café expansion led by Howard Schultz (1987)',
        yearIntroduced: 'March 30, 1971 (Pike Place Market, Seattle)',
        originLocation: 'Seattle, Washington, USA',
        story:
          'Opened originally as a single Seattle store selling roasted whole coffee beans and equipment, Starbucks pivoted in the late 1980s after Howard Schultz visited Milan espresso bars and brought the Italian café concept to North America.',
      },
      fameAndImpact: {
        headlineStat: '38,000+ Stores Across 80+ Countries Worldwide',
        reachSummary:
          'The world’s largest coffeehouse chain, turning daily espresso runs into a global third-place cultural ritual and mobile-payment powerhouse.',
        milestones: [
          'Introduced North America to Italian-inspired size lexicon (Tall, Grande, Venti) and customized espresso drinks.',
          'Pioneered one of the largest retail stored-value & mobile order-ahead apps globally.',
          'Expanded ready-to-drink grocery bottling and Reserve Roastery experiential flagship cafés.',
        ],
        culturalImpact:
          'Normalized specialty coffee prices globally and transformed cafés into ubiquitous remote-work and social meeting hubs.',
      },
      factReliabilityLabel: 'Verified Historical & Culinary Record',
      sources: [
        {
          label: 'Wikipedia — Starbucks',
          url: 'https://en.wikipedia.org/wiki/Starbucks',
        },
      ],
    },
    dnaMetrics: [
      { metric: 'Performance', score: 80 },
      { metric: 'Reliability', score: 73 },
      { metric: 'Value', score: 54 },
      { metric: 'Innovation', score: 82 },
      { metric: 'Support', score: 68 },
    ],
    topics: [
      { topic: 'Mobile Order Speed & Convenience', percentage: 81 },
      { topic: 'Menu Pricing & Upcharges', percentage: 76 },
      { topic: 'Drink Consistency Across Stores', percentage: 59 },
      { topic: 'Loyalty Stars Program Changes', percentage: 49 },
      { topic: 'Seasonal Beverage Quality', percentage: 67 },
    ],
    viralAlerts: [
      {
        id: 'sbux-price',
        title: 'Modifier Price Sensitivity Surge',
        detail:
          'Customer feedback around specialty syrups and cold-foam surcharges climbed across App Store and Reddit threads.',
        severity: 'critical',
        deltaLabel: '+145% 7d',
      },
      {
        id: 'sbux-rush',
        title: 'Morning Mobile Queue Bottlenecks',
        detail:
          'Peak morning pickup estimates lag actual wait times by 10–14 minutes at busy drive-thru locations.',
        severity: 'warning',
        deltaLabel: '+88% 48h',
      },
    ],
    reviews: [
      {
        id: 'sb-1',
        source: 'App Store',
        author: 'Rachel G.',
        timestamp: '5h ago',
        rating: 5,
        text: 'Order-ahead on the mobile app lets me customize espresso shots and grab my iced oat latte on the way to the train with zero line.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'sb-2',
        source: 'Google',
        author: 'Benito M.',
        timestamp: '1d ago',
        rating: 2,
        text: 'Paid nearly $8 for a medium drink after modifications and my mobile order still sat unmade for 15 minutes behind drive-thru tickets.',
        sentiment: 'Negative',
        emotion: 'Frustrated',
        verifiedHuman: true,
      },
      {
        id: 'sb-3',
        source: 'Reddit',
        author: 'u/espresso_daily',
        timestamp: '2d ago',
        rating: 3,
        text: 'Consistency varies wildly by store—my neighborhood baristas nail it every time, while airport kiosks burn the milk.',
        sentiment: 'Neutral',
        emotion: 'Mixed',
        verifiedHuman: true,
      },
      {
        id: 'sb-4',
        source: 'Google',
        author: 'Chloe W.',
        timestamp: '3d ago',
        rating: 4,
        text: 'Friendly staff and reliable Wi-Fi make it my go-to remote work stop between client meetings.',
        sentiment: 'Positive',
        emotion: 'Satisfied',
        verifiedHuman: true,
      },
      {
        id: 'sb-5',
        source: 'App Store',
        author: 'Jason T.',
        timestamp: '4d ago',
        rating: 1,
        text: 'Rewards tiers keep requiring more stars for a basic brewed coffee. Customer support refunded my missing order quickly though.',
        sentiment: 'Very Negative',
        emotion: 'Frustrated',
        verifiedHuman: true,
      },
      {
        id: 'sb-6',
        source: 'Amazon',
        author: 'K. Patel',
        timestamp: '5d ago',
        rating: 4,
        text: 'Pike Place and Blonde Roast whole bean bags deliver consistent home pour-overs when on sale.',
        sentiment: 'Positive',
        emotion: 'Satisfied',
        verifiedHuman: true,
      },
    ],
  },
  {
    id: 'sony-wh-1000xm5',
    name: 'Sony WH-1000XM5',
    aliases: ['sony', 'wh-1000xm5', 'xm5', 'sony headphones'],
    category: 'Wireless Noise-Canceling Headphones',
    totalReviewsAnalyzed: 11340,
    platformsCount: 4,
    botFilteredCount: 310,
    profile: {
      productType: 'Wireless Active Noise-Canceling Over-Ear Headphones (Audio Hardware)',
      subCategory: 'Dual-Processor ANC Acoustic Transducer Headset',
      summary:
        'Flagship wireless over-ear headphones by Sony Corporation pairing eight microphones with dual noise-canceling processors (QN1 + Integrated Processor V1) and newly engineered 30mm carbon-fiber composite drivers.',
      materials: [
        {
          name: 'Recycled Automotive ABS Plastic',
          role: 'Outer Shell & Headband',
          detail:
            'Acrylonitrile-butadiene-styrene (ABS) resin reclaimed from recycled automobile components for a lightweight 250g matte chassis.',
        },
        {
          name: 'Carbon-Fiber Composite Dome',
          role: '30mm Acoustic Driver Unit',
          detail:
            'High-rigidity, low-mass carbon-fiber composite speaker dome paired with a soft thermoplastic polyurethane edge for high-frequency clarity.',
        },
        {
          name: 'Soft-Fit Synthetic Leather',
          role: 'Ear Cushions & Headband Pad',
          detail:
            'Newly developed supple vegan leather engineered to reduce pressure points around the ears and improve passive acoustic isolation.',
        },
        {
          name: 'Zero-Plastic Bamboo & Sugarcane Paper',
          role: 'Retail Packaging',
          detail:
            'Sony’s Original Blended Material made from bamboo, sugarcane fibers, and post-consumer recycled paper.',
        },
      ],
      howItsMade: [
        {
          step: '01',
          title: 'Carbon-Fiber Driver Diaphragm Molding',
          detail:
            '30mm speaker domes are molded from carbon-fiber composite and bonded with precision voice coils for low-distortion acoustic output.',
        },
        {
          step: '02',
          title: 'Eight-Mic Array & Dual-Chip PCB Assembly',
          detail:
            'HD Noise Canceling Processor QN1 and Integrated Processor V1 are surface-mounted onto compact earcup boards alongside 8 MEMS microphones.',
        },
        {
          step: '03',
          title: 'Stepless Slider & Hinge Calibration',
          detail:
            'Silent, stepless metal-reinforced headband sliders and swivel hinges are fitted inside the recycled-ABS shells.',
        },
        {
          step: '04',
          title: 'Anechoic Acoustic & ANC Calibration',
          detail:
            'Each pair is sweep-tested in acoustic chambers to verify LDAC wireless bitrate stability, call beamforming, and frequency response.',
        },
      ],
      inventorAndHistory: {
        creatorOrFounder:
          'Sony Corporation (founded in 1946 in Tokyo by Masaru Ibuka & Akio Morita; 1000X ANC line launched in 2016)',
        yearIntroduced: 'May 12, 2022',
        originLocation: 'Tokyo, Japan (Manufactured in Malaysia)',
        story:
          'Sony completely redesigned its iconic 1000X silhouette for the fifth generation, replacing the folding hinge with a sleeker stepless frame and doubling the microphone count from 4 to 8.',
      },
      fameAndImpact: {
        headlineStat: 'Benchmark Consumer ANC Headphones Worldwide',
        reachSummary:
          'Consistently ranked among the top wireless noise-canceling headphones by audio reviewers, commuters, and frequent flyers.',
        milestones: [
          'Doubled ambient sensing array to 8 microphones for industry-leading mid/high-frequency noise attenuation.',
          'Supports Sony LDAC high-resolution wireless audio transmission up to 990 kbps.',
          'Delivers up to 30 hours of ANC playback with USB-PD 3-minute quick charge for 3 hours of listening.',
        ],
        culturalImpact:
          'Became a visual staple in modern hybrid offices, airports, and university libraries as a symbol of quiet focus.',
      },
      factReliabilityLabel: 'Verified Acoustic & Historical Record',
      sources: [
        {
          label: 'Sony Official — WH-1000XM5 Specifications',
          url: 'https://electronics.sony.com/audio/headphones/headband/p/wh1000xm5-b',
        },
      ],
    },
    dnaMetrics: [
      { metric: 'Performance', score: 94 },
      { metric: 'Reliability', score: 83 },
      { metric: 'Value', score: 84 },
      { metric: 'Innovation', score: 90 },
      { metric: 'Support', score: 77 },
    ],
    topics: [
      { topic: 'Active Noise Cancellation', percentage: 91 },
      { topic: 'Call Microphone Clarity', percentage: 73 },
      { topic: 'Non-Folding Carry Case Size', percentage: 52 },
      { topic: 'Multipoint Bluetooth', percentage: 64 },
      { topic: '30h Battery Life', percentage: 78 },
    ],
    viralAlerts: [
      {
        id: 'xm5-hinge',
        title: 'Swivel Hinge Stress Reports',
        detail:
          'A subset of Reddit owners advise storing the non-folding headphones inside the included rigid case to avoid swivel stress.',
        severity: 'warning',
        deltaLabel: '+62% 7d',
      },
    ],
    reviews: [
      {
        id: 'xm-1',
        source: 'Amazon',
        author: 'Nikhil S.',
        timestamp: '10h ago',
        rating: 5,
        text: 'Plane cabin drone and office chatter completely vanish. Call quality in windy streets is leagues ahead of my old XM3.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'xm-2',
        source: 'Reddit',
        author: 'u/audiophile_commute',
        timestamp: '1d ago',
        rating: 4,
        text: 'Warm, punchy tuning right out of the box and multipoint switching between laptop and phone works smoothly. Miss the compact fold though.',
        sentiment: 'Positive',
        emotion: 'Satisfied',
        verifiedHuman: true,
      },
      {
        id: 'xm-3',
        source: 'Google',
        author: 'Sarah L.',
        timestamp: '3d ago',
        rating: 3,
        text: 'Great ANC and comfort, but the carry case takes up noticeably more backpack space because the earcups only lay flat.',
        sentiment: 'Neutral',
        emotion: 'Mixed',
        verifiedHuman: true,
      },
      {
        id: 'xm-4',
        source: 'App Store',
        author: 'Dev Patel',
        timestamp: '4d ago',
        rating: 5,
        text: 'Sony Headphones Connect equalizer dials in vocals cleanly and battery genuinely lasts a full work week.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'xm-5',
        source: 'Reddit',
        author: 'u/hinge_care',
        timestamp: '5d ago',
        rating: 2,
        text: 'Plastic yoke near the right swivel cracked after 14 months of tossing them loose in a bag—always use the hard case.',
        sentiment: 'Negative',
        emotion: 'Disappointed',
        verifiedHuman: true,
      },
    ],
  },
  {
    id: 'rolex-submariner',
    name: 'Rolex Submariner',
    aliases: ['rolex', 'submariner', 'rolex submariner', 'watch'],
    category: 'Mechanical Luxury Dive Watch (Horology)',
    totalReviewsAnalyzed: 6840,
    platformsCount: 4,
    botFilteredCount: 195,
    profile: {
      productType: 'Automatic Mechanical Luxury Dive Watch (Swiss Horology)',
      subCategory: '300m Waterproof Chronometer Tool Watch',
      summary:
        'An iconic Swiss-made self-winding diver’s wristwatch crafted by Rolex SA, featuring a screw-down Triplock crown, unidirectional Cerachrom timing bezel, and COSC-certified in-house mechanical caliber.',
      materials: [
        {
          name: 'Oystersteel (904L Stainless Steel)',
          role: 'Monobloc Case & Oyster Bracelet',
          detail:
            'High-chromium, nickel-molybdenum superalloy more commonly used in chemical & aerospace engineering for extreme corrosion resistance and polish.',
        },
        {
          name: 'Cerachrom Monobloc Ceramic',
          role: 'Unidirectional 60-Minute Bezel',
          detail:
            'Virtually scratchproof, UV-fadeproof ceramic insert with engraved numerals PVD-coated in platinum or 18k yellow gold.',
        },
        {
          name: 'Synthetic Sapphire Crystal',
          role: 'Dial Shield & Cyclops Lens',
          detail:
            'Scratch-resistant corundum crystal engineered to withstand 300 meters (1,000 ft) of hydrostatic pressure.',
        },
        {
          name: 'Parachrom Blue Hairspring & Chromalight',
          role: 'Movement Oscillator & Dial Lume',
          detail:
            'Paramagnetic niobium-zirconium alloy balance spring inside Caliber 3230/3235 plus long-lasting blue-glowing dial indices.',
        },
      ],
      howItsMade: [
        {
          step: '01',
          title: 'In-House Foundry & Cold Stamping',
          detail:
            'Rolex melts alloys in its own Plan-les-Ouates foundry and stamps 904L Oystersteel or gold blocks across dozens of high-pressure machining steps.',
        },
        {
          step: '02',
          title: 'Sintering Cerachrom Bezels',
          detail:
            'Ceramic powder is molded and fired at ~1,500°C, laser-engraved, and coated via PVD in platinum or gold before diamond-polishing.',
        },
        {
          step: '03',
          title: 'Hand-Assembled Mechanical Caliber',
          detail:
            'Watchmakers assemble the Chronergy escapement and Parachrom hairspring inside Caliber 3230/3235 (70-hour power reserve) at Bienne.',
        },
        {
          step: '04',
          title: 'Superlative Chronometer & Hyperbaric Testing',
          detail:
            'After Swiss COSC certification, cased watches undergo Rolex’s -2/+2 seconds/day precision test and 300m+ water-pressure trials.',
        },
      ],
      inventorAndHistory: {
        creatorOrFounder:
          'Rolex SA (founded by Hans Wilsdorf & Alfred Davis in 1905 in London; moved to Geneva in 1919)',
        yearIntroduced: '1953 (Publicly unveiled at the 1954 Basel Watch Fair)',
        originLocation: 'Geneva, Switzerland',
        story:
          'Created in 1953 as commercial and military scuba diving emerged, the Submariner was the first diver’s wristwatch waterproof to 100 meters (330 ft), establishing the visual template for nearly all modern dive watches.',
      },
      fameAndImpact: {
        headlineStat: '70+ Years as the Archetype of the Modern Dive Watch',
        reachSummary:
          'Worn by deep-sea explorers like Jacques Cousteau’s teams and cinema’s Sean Connery as James Bond, becoming arguably the most famous mechanical wristwatch ever designed.',
        milestones: [
          '1953 Ref. 6204 debuted rotating timing bezel and 100m water resistance; modern references achieve 300m depth rating.',
          'Featured across classic James Bond films from Dr. No (1962) onward, cementing global pop-culture fame.',
          'Modern 41mm references (124060 / 126610) retain -2/+2 sec/day Superlative Chronometer tolerance.',
        ],
        culturalImpact:
          'Defined the aesthetic DNA of tool watches worldwide and commands one of the highest collector retention curves in luxury horology.',
      },
      factReliabilityLabel: 'Verified Horological & Historical Record',
      sources: [
        {
          label: 'Wikipedia — Rolex Submariner',
          url: 'https://en.wikipedia.org/wiki/Rolex_Submariner',
        },
      ],
    },
    dnaMetrics: [
      { metric: 'Performance', score: 95 },
      { metric: 'Reliability', score: 98 },
      { metric: 'Value', score: 89 },
      { metric: 'Innovation', score: 88 },
      { metric: 'Support', score: 85 },
    ],
    topics: [
      { topic: '904L Steel & Glidelock Clasp', percentage: 87 },
      { topic: 'Authorized Dealer Waitlists', percentage: 82 },
      { topic: 'Caliber 3230/3235 Accuracy', percentage: 74 },
      { topic: 'Cerachrom Bezel Action', percentage: 68 },
      { topic: 'Long-Term Collector Value', percentage: 79 },
    ],
    viralAlerts: [
      {
        id: 'rolex-ad',
        title: 'Authorized Dealer Allocation Bottleneck',
        detail:
          'Retail buyers report multi-year Authorized Dealer waitlists at MSRP, pushing impatient shoppers toward secondary grey-market premiums.',
        severity: 'warning',
        deltaLabel: '+94% 7d',
      },
    ],
    reviews: [
      {
        id: 'rx-1',
        source: 'Reddit',
        author: 'u/horology_daily',
        timestamp: '12h ago',
        rating: 5,
        text: 'Glidelock clasp micro-adjustments on warm summer afternoons are pure genius. Keeping +0.8 seconds per day after two years.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
      {
        id: 'rx-2',
        source: 'Google',
        author: 'Vikram Rao',
        timestamp: '2d ago',
        rating: 5,
        text: 'Built like an heirloom tank—went straight from ocean snorkeling to a black-tie dinner without looking out of place.',
        sentiment: 'Very Positive',
        emotion: 'Satisfied',
        verifiedHuman: true,
      },
      {
        id: 'rx-3',
        source: 'Reddit',
        author: 'u/ad_waitlist',
        timestamp: '4d ago',
        rating: 3,
        text: 'The watch itself is a 10/10 engineering icon, but waiting 18 months at an Authorized Dealer to buy one at retail sours the experience.',
        sentiment: 'Neutral',
        emotion: 'Mixed',
        verifiedHuman: true,
      },
      {
        id: 'rx-4',
        source: 'Google',
        author: 'A. Mercer',
        timestamp: '6d ago',
        rating: 5,
        text: 'Cerachrom bezel clicks cleanly with zero backplay and Chromalight lume stays legible until sunrise.',
        sentiment: 'Very Positive',
        emotion: 'Excited',
        verifiedHuman: true,
      },
    ],
  },
];

// Preserved legacy exports for compatibility
export const MOCK_REVIEWS = PRODUCT_SEEDS[0].reviews.map((r) => r.text);
export const MOCK_DNA_METRICS = PRODUCT_SEEDS[0].dnaMetrics;
export const MOCK_TOPICS = PRODUCT_SEEDS[0].topics;
