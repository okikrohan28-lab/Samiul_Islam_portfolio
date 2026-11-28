export const PROFILE = {
  name: 'MD Samiul Islam',
  firstName: 'Samiul',
  lastName: 'Islam',
  heroLeftWord: 'MARKETING',
  heroRightWord: 'CREATIVE',
  roleHeadline: 'Marketing & Client Servicing · 3D Visualization & Power BI',
  heroSubtitle:
    'BBA Marketing (MIS Minor) candidate at East West University, Client Servicing at Grey Advertising Bangladesh Ltd, 3D Artist & Power BI Analyst.',
  location: 'Rahmatganj, Chawkbazar, Dhaka, Bangladesh',
  shortLocation: 'Dhaka, Bangladesh',
  phone: '+880 1705 361023',
  phoneHref: 'tel:+8801705361023',
  email: 'islammohammadsamiul1@gmail.com',
  emailHref: 'mailto:islammohammadsamiul1@gmail.com',
  linkedin: 'linkedin.com/in/md-samiul-islam06',
  linkedinHref: 'https://www.linkedin.com/in/md-samiul-islam06',
  availability: 'Available for work',
  aboutLead:
    'Marketing student (BBA, MIS minor) graduating from East West University in 2026, combining agency client servicing on Grameenphone Digital with 23+ 3D visualization & animation deliveries, Power BI analytics, and Bengali AI data engineering.',
  aboutStory: [
    'At Grey Advertising Bangladesh Ltd, I manage day-to-day client servicing for the GP Digital portfolio — including GP Cloud, GP VoLTE, One AI, GPFi, Bioscope+, GP Voice, and GP Data. I translate client briefs into clear creative job lists, align priorities and deadlines, review campaign visuals before client submission, and keep multi-campaign execution moving smoothly.',
    'Alongside agency work, I bridge marketing strategy with Management Information Systems (SQL, Power BI, SPSS) and hands-on 3D production (Blender, Maya, Substance Painter, Unreal Engine) across 23 client projects — spanning 3D Product Visualization animations, 3D Environment Design, and Game Assets — plus 88 audio annotation and 68 transcription projects at Lingo Tribe.'
  ]
};

export const KPI_STATS = [
  { value: 23, suffix: '+', label: '3D Client Projects' },
  { value: 88, suffix: '', label: 'Audio Annotations' },
  { value: 68, suffix: '', label: 'Transcription Projects' }
];

export const SERVICES = [
  {
    id: 'client-servicing',
    number: '1',
    title: 'CLIENT SERVICING & AGENCY',
    summary:
      'End-to-end agency coordination across parallel digital campaigns — keeping briefs crisp, creatives aligned, and deliverables on schedule.',
    bullets: [
      'Multi-campaign servicing for GP Digital (GP Cloud, GP VoLTE, One AI, GPFi, Bioscope+, GP Voice, GP Data)',
      'Structured creative job lists with clear tasks, priorities, and delivery timelines',
      'Client brief translation and constructive visual review prior to client submission',
      'Proactive creative team follow-ups to ensure feedback accuracy and deadline reliability'
    ]
  },
  {
    id: 'product-visualization',
    number: '2',
    title: '3D PRODUCT, ENVIRONMENT & GAME ASSETS',
    summary:
      'Photorealistic 3D product animations, atmospheric Unreal Engine environments, and PBR game-ready assets built across 23+ client commissions.',
    bullets: [
      '3D Product Visualization & Motion Reels (headphones, beauty products, audio hardware, VR, beverages)',
      '3D Environment Design with architectural lighting, composition, and real-time staging in Unreal Engine',
      '3D Game Asset modeling, UV unwrapping, baking, and PBR texturing in Blender, Maya & Substance Painter',
      'Certified Professional 3D Animation training (Creative IT Institute, 2023)'
    ]
  },
  {
    id: 'marketing-analytics',
    number: '3',
    title: 'POWER BI & MIS ANALYTICS',
    summary:
      'Consumer-focused brand strategy backed by interactive Power BI dashboards, SQL queries, and statistical modeling.',
    bullets: [
      'Interactive Power BI executive dashboards for campaign performance, ROAS, and sales funnels',
      'Data querying, cleaning, and statistical testing using SQL, SPSS, and MS Excel',
      'Business case competition problem-solving (BranDIY 2025 & Value String 2023 Finalist)',
      'BBA Major in Marketing & Minor in Management Information Systems (CGPA 3.37)'
    ]
  },
  {
    id: 'ai-data-content',
    number: '4',
    title: 'AI CONTENT & DATA ANNOTATION',
    summary:
      'AI-assisted creative workflows and high-consistency Bengali-language NLP training data curation.',
    bullets: [
      '88 audio annotation and 68 transcription projects delivered for Lingo Tribe',
      'Prompt engineering applied to standardize annotation across Bengali speech dialects',
      'AI-powered content ideation and visual asset workflows with Photoshop, Illustrator, Canva & Framer',
      'Native Bengali and Professional English proficiency for bilingual AI & brand tasks'
    ]
  }
];

export const PROJECTS = [
  {
    slug: 'gp-digital-servicing',
    category: 'Client Servicing',
    title: 'GP DIGITAL MULTI-CAMPAIGN SERVICING',
    year: '2026',
    organization: 'Grey Advertising Bangladesh Ltd',
    client: 'Grameenphone Digital',
    role: 'Client Servicing Intern',
    summary:
      'Coordinating parallel brand and digital campaigns across 7 Grameenphone digital products — bridging client briefs, creative job allocation, and pre-client visual QA.',
    image: '/images/gp-multi-campaign.jpg',
    imageAlt: 'GP Shield Grameenphone digital campaign poster protecting social accounts from viruses and fake links',
    isPoster: true,
    highlights: [
      'Managed servicing workflows across GP Cloud, GP VoLTE, One AI, GPFi, Bioscope+, GP Voice, and GP Data.',
      'Authored structured job lists assigning creative tasks, priority levels, and delivery milestones.',
      'Reviewed campaign key visuals and social assets against client briefs, guiding designers on refinements before client presentation.',
      'Maintained seamless communication loops across multiple concurrent campaign tracks.'
    ],
    tools: ['Client Servicing', 'Brief Handling', 'Creative Review', 'Job Allocation', 'Deadline Management']
  },
  {
    slug: 'gp-futuremakers-reel',
    category: 'Campaign Film',
    title: 'GP FUTUREMAKERS 2026 CAMPAIGN',
    year: '2026',
    organization: 'Grey Advertising Bangladesh Ltd',
    client: 'Grameenphone',
    role: 'Campaign Protagonist & Agency Servicing',
    summary:
      'Featured as the on-screen protagonist in the GP FutureMakers 2026 AI-driven idea competition campaign while supporting agency-side creative coordination.',
    image: '/images/gp-futuremakers-campaign.jpg',
    imageAlt: 'Prompt your future — Join FutureMakers 2026 AI-driven idea competition campaign banner',
    isPoster: true,
    highlights: [
      'Selected as the lead protagonist representing youth digital ambition in the GP FutureMakers campaign reel.',
      'Combined on-camera storytelling presence with first-hand agency production understanding.',
      'Collaborated directly with creative directors and production teams during campaign execution.'
    ],
    tools: ['Campaign Storytelling', 'Brand Representation', 'Agency Coordination', 'On-Camera Delivery']
  },
  {
    slug: 'bengali-ai-nlp-datasets',
    category: 'AI & NLP Data',
    title: 'BENGALI AI AUDIO & TRANSCRIPTION CORPUS',
    year: '2025 – 2026',
    organization: 'Lingo Tribe (lingotribe.world)',
    client: 'AI / NLP Research Datasets',
    role: 'AI Data Contributor & Transcriptionist',
    summary:
      '156 combined speech and text dataset deliverables (88 audio annotations + 68 transcriptions) standardized through prompt engineering across Bengali dialects.',
    image: '/images/project-ai-nlp.jpg',
    imageAlt: 'Dark architectural 3D obsidian prisms intersected by neon-lime and indigo acoustic wave filaments',
    highlights: [
      'Completed 88 audio annotation projects and 68 full transcription projects under remote contract.',
      'Applied structured prompt engineering workflows to improve labeling consistency across regional Bengali speech dialects.',
      'Delivered clean, machine-learning-ready linguistic datasets on strict turnaround schedules.'
    ],
    tools: ['Audio Annotation', 'Bengali Transcription', 'Prompt Engineering', 'NLP Data QA']
  }
];

/* =========================================================
   SEPARATE SECTION 1: 3D ENVIRONMENT DESIGN
   ========================================================= */
export const ENVIRONMENT_DESIGN_ITEMS = [
  {
    slug: 'unreal-monolith-sanctuary-env',
    category: '3D Environment Design',
    title: 'MONOLITH WATER SANCTUARY — REAL-TIME ENVIRONMENT',
    year: '2025 – 2026',
    organization: 'Unreal Engine & Blender Look-Dev',
    client: 'Real-Time Environment Study',
    role: '3D Environment & Lighting Artist',
    summary:
      'Atmospheric architectural environment built with modular stone arches, reflective water shaders, volumetric fog, and golden-hour directional bounce lighting.',
    image: '/images/work-3d-environment.jpg',
    imageAlt: 'Real-time 3D brutalist stone sanctuary environment with misty reflective water and golden-hour rim light',
    highlights: [
      'Modular architectural blockout and hero monolith sculpting modeled in Blender and Maya.',
      'Real-time atmospheric scattering, volumetric height fog, and water reflection tuning in Unreal Engine.',
      'PBR stone weathering and moss/surface roughness variation authored in Substance Painter.'
    ],
    tools: ['Unreal Engine', 'Blender', 'Autodesk Maya', 'Substance Painter', 'Volumetric Lighting']
  }
];

/* =========================================================
   SEPARATE SECTION 2: 3D PRODUCT VISUALIZATION (REAL REELS)
   ========================================================= */
export const PRODUCT_VISUALIZATION_REELS = [
  {
    slug: 'reel-wireless-headphones',
    category: '3D Product Visualization',
    title: 'WIRELESS HEADPHONES — 3D PRODUCT ANIMATION',
    year: '2025',
    organization: 'Commercial 3D Product Reel',
    client: 'Audio Hardware Concept',
    role: '3D Modeler, Look-Dev & Animator',
    summary:
      'Full commercial product animation showcasing cushioned earcups, brushed metallic yokes, acoustic mesh detail, and rhythmic studio camera sweeps.',
    video: '/videos/wireless-headphones-product-animation.mp4',
    highlights: [
      'Sub-division hard-surface modeling and precision bevel work for close-up macro shots.',
      'Layered fabric, matte polymer, and brushed anodized metal shaders.',
      'Choreographed multi-angle product reveal synced to commercial pacing.'
    ],
    tools: ['Blender', 'Substance Painter', 'Product Animation', 'Studio Lighting']
  },
  {
    slug: 'reel-vr-headset',
    category: '3D Product Visualization',
    title: 'VR HEADSET — 3D TECH PRODUCT ANIMATION',
    year: '2025',
    organization: 'Commercial 3D Product Reel',
    client: 'Wearable Tech Concept',
    role: '3D Look-Dev & Motion Artist',
    summary:
      'Futuristic VR headset product reveal featuring curved optical visor reflections, strap ergonomics, and dramatic rim-lit motion sequences.',
    video: '/videos/vr-product-animation.mp4',
    highlights: [
      'Clean optical glass visor shading with subtle Fresnel rim highlights.',
      'Dynamic exploded/angled camera transitions highlighting industrial design lines.',
      'Balanced studio key-fill contrast tailored for digital product launch ads.'
    ],
    tools: ['Blender', 'Autodesk Maya', 'Look-Dev', 'Product Visualization']
  },
  {
    slug: 'reel-beauty-products',
    category: '3D Product Visualization',
    title: 'BEAUTY PRODUCTS — COSMETIC PACKAGING REEL',
    year: '2024 – 2025',
    organization: 'Commercial 3D Product Reel',
    client: 'Skincare & Beauty Packaging',
    role: '3D Visualizer & Animator',
    summary:
      'Luxury beauty packaging animation featuring frosted glass bottles, metallic caps, soft studio diffusion, and editorial product staging.',
    video: '/videos/beauty-products-animation.mp4',
    highlights: [
      'Physically accurate frosted glass transmission and specular highlights.',
      'Clean commercial staging crafted for e-commerce hero banners and social reels.',
      'Smooth easing curves and controlled depth-of-field rack focus.'
    ],
    tools: ['Blender', 'Substance Painter', 'Packaging Design', 'Lighting']
  },
  {
    slug: 'reel-speakers-color-grade',
    category: '3D Product Visualization',
    title: 'SPEAKERS WITH COLOR GRADE — AUDIO HARDWARE REEL',
    year: '2024 – 2025',
    organization: 'Commercial 3D Product Reel',
    client: 'Speaker Product Visualization',
    role: '3D Animator & Color Grader',
    summary:
      'Color-graded 3D speaker animation emphasizing acoustic driver geometry, matte cabinet texture, and punchy commercial contrast.',
    video: '/videos/speakers-color-grade.mp4',
    highlights: [
      'Custom driver cone animation and micro-texture speaker grille detailing.',
      'Cinema-style color grading pass for cohesive highlight roll-off and rich blacks.',
      'Engineered for high-impact social campaign deliverables.'
    ],
    tools: ['Blender', 'Color Grading', 'Product Animation', 'Audio Hardware']
  },
  {
    slug: 'reel-ipod-animation',
    category: '3D Product Visualization',
    title: 'CLASSIC IPOD — FINAL PRODUCT ANIMATION',
    year: '2024',
    organization: 'Commercial 3D Product Reel',
    client: 'Consumer Electronics Tribute',
    role: '3D Modeler & Animator',
    summary:
      'Precision industrial design animation celebrating iconic chamfered aluminum casing, click-wheel tactile geometry, and crisp screen reflections.',
    video: '/videos/ipod-product-animation.mp4',
    highlights: [
      'Accurate chassis proportions, brushed aluminum roughness maps, and chamfered edges.',
      'Clean product-spin choreography with studio softbox reflection cards.',
      'Rendered with balanced specular response across metallic and glass surfaces.'
    ],
    tools: ['Maya', 'Blender', 'Substance Painter', 'Hard-Surface']
  },
  {
    slug: 'reel-wine-bottle',
    category: '3D Product Visualization',
    title: 'WINE BOTTLE — GLASS & LABEL LOOK-DEV REEL',
    year: '2024',
    organization: 'Commercial 3D Product Reel',
    client: 'Beverage Packaging Visualization',
    role: '3D Lighting & Packaging Artist',
    summary:
      'High-end beverage bottle animation highlighting dark glass refraction, embossed foil label shaders, and dramatic studio rim lighting.',
    video: '/videos/wine-bottle-animation.mp4',
    highlights: [
      'Refractive glass absorption and metallic gold-foil label normal/roughness maps.',
      'Controlled rim-light strips accentuating bottle silhouette on dark backdrops.',
      'Commercial turntable and hero-reveal camera framing.'
    ],
    tools: ['Blender', 'Glass Shading', 'Packaging Visualization', 'Look-Dev']
  },
  {
    slug: 'reel-milkshake-bottle',
    category: '3D Product Visualization',
    title: 'MILKSHAKE BOTTLE — FMCG PACKAGING ANIMATION',
    year: '2024',
    organization: 'Commercial 3D Product Reel',
    client: 'FMCG Beverage Packaging',
    role: '3D Product Animator',
    summary:
      'Snappy FMCG beverage bottle motion sequence built for fast-paced digital ads, social loops, and product launch promos.',
    video: '/videos/milkshake-bottle-animation.mp4',
    highlights: [
      'Playful motion timing designed for short-form social advertising.',
      'Clean label UV mapping and appetizing specular finish.',
      'Lightweight, fast-loading commercial reel format.'
    ],
    tools: ['Blender', 'FMCG Visualization', 'Motion Design', 'Photoshop']
  }
];

/* =========================================================
   SEPARATE SECTION 3: 3D GAME ASSET
   ========================================================= */
export const GAME_ASSET_ITEMS = [
  {
    slug: 'tactical-scout-drone-game-asset',
    category: '3D Game Asset',
    title: 'RECON SCOUT DRONE — GAME-READY PBR ASSET',
    year: '2025',
    organization: 'Maya · Substance Painter · Unreal Engine',
    client: 'Real-Time Game Asset Pipeline',
    role: '3D Prop & Hard-Surface Asset Artist',
    summary:
      'Game-ready hard-surface scout drone modeled with clean low-poly topology, high-to-low normal baking, worn titanium PBR textures, and emissive materials.',
    image: '/images/work-3d-game-asset.jpg',
    imageAlt: '3D game-ready hard-surface tactical scout drone render with brushed titanium PBR wear and emissive accents',
    highlights: [
      'High-poly sub-d sculpt baked cleanly onto an optimized game-ready low-poly mesh.',
      '2K/4K PBR texture sets (Base Color, Metallic, Roughness, Normal, Emissive) authored in Substance Painter.',
      'Validated LODs, pivot hierarchy, and real-time shader response inside Unreal Engine.'
    ],
    tools: ['Autodesk Maya', 'Blender', 'Substance Painter', 'Unreal Engine', 'PBR Baking']
  }
];

/* =========================================================
   SEPARATE SECTION 4: POWER BI DASHBOARD
   ========================================================= */
export const POWERBI_DASHBOARD_ITEMS = [
  {
    slug: 'marketing-roas-funnel-powerbi',
    category: 'Power BI Dashboard',
    title: 'EV MARKET PRICE & VALUE — POWER BI DASHBOARD',
    year: '2025 – 2026',
    organization: 'MIS Analytics · Power BI & SQL',
    client: 'Automotive Market Intelligence',
    role: 'Marketing & MIS Data Analyst',
    summary:
      'Interactive Power BI analytics dashboard comparing EV Price vs. Range, Revenue by Model, Market Segment share, Battery Capacity by Brand, and Top 10 Value EVs with dynamic Brand, Segment, and Country slicers.',
    image: '/images/work-powerbi-dashboard.png',
    imageAlt: 'Power BI Price And Value dashboard showing EV Price vs Range scatter plot, Sum of price_usd by model bar chart, Market Segment donut chart, Battery Capacity treemap, and Top 10 Value EVs',
    highlights: [
      'Built interactive Brand, Market Segment, and Country slicers driving multi-visual cross-filtering.',
      'Visualized Price vs. Range scatter distributions, Treemap battery capacity shares, and Price-per-Mile value rankings.',
      'Backed upstream data cleaning and statistical validation with SQL, MS Excel, and SPSS workflows.'
    ],
    tools: ['Power BI', 'SQL', 'SPSS', 'MS Excel', 'DAX & Data Modeling']
  }
];

/* =========================================================
   SEPARATE SECTION 5: CERTIFICATIONS
   ========================================================= */
export const CERTIFICATIONS = [
  {
    id: 'cert-creative-it-3d',
    type: 'Professional Certification',
    title: 'Professional 3D Animation',
    issuer: 'Creative IT Institute',
    year: '2023',
    summary:
      'Comprehensive hands-on certification covering 3D modeling, character & product animation, texturing, lighting, and commercial rendering pipelines.',
    skills: ['3D Animation', 'Maya & Blender', 'Lighting & Rendering']
  },
  {
    id: 'cert-medha-lalon',
    type: 'Academic Merit Award',
    title: 'Medha Lalon Scholarship',
    issuer: 'East West University',
    year: '2025',
    summary:
      'Awarded for strong academic standing in the Bachelor of Business Administration (Marketing Major, MIS Minor — CGPA 3.37).',
    skills: ['Academic Excellence', 'BBA Marketing', 'MIS Minor']
  },
  {
    id: 'cert-brandiy-2025',
    type: 'Competition Credential',
    title: 'Finalist — BranDIY 2025 Business Case Competition',
    issuer: 'East West University Creative Marketing Club',
    year: '2025',
    summary:
      'Recognized among top national/campus finalist teams for consumer insight synthesis, brand positioning strategy, and commercial execution.',
    skills: ['Brand Strategy', 'Consumer Behavior', 'Case Solving']
  },
  {
    id: 'cert-value-string-2023',
    type: 'Competition Credential',
    title: 'Finalist — Value String 2023 Business Case Competition',
    issuer: 'East West University Agro Industrialization Club',
    year: '2023',
    summary:
      'Finalist team credential for structured value-chain analysis, market sizing, and data-backed business recommendations.',
    skills: ['Market Research', 'Business Statistics', 'Strategy']
  }
];

export const ALL_CASE_STUDIES = [
  ...PROJECTS,
  ...ENVIRONMENT_DESIGN_ITEMS,
  ...PRODUCT_VISUALIZATION_REELS,
  ...GAME_ASSET_ITEMS,
  ...POWERBI_DASHBOARD_ITEMS
];

export const MORE_PROJECTS = [
  {
    slug: 'brandiy-2025-case-competition',
    category: 'Brand Strategy',
    title: 'BRANDIY 2025 BUSINESS CASE FINALIST',
    year: '2025',
    organization: 'East West University Creative Marketing Club',
    summary:
      'Reached the finals of BranDIY 2025 by crafting a consumer-insight-driven brand strategy, market positioning plan, and financial viability roadmap.',
    tools: ['Brand Strategy', 'Consumer Behavior', 'Market Research']
  },
  {
    slug: 'value-string-2023-case-competition',
    category: 'Business Strategy',
    title: 'VALUE STRING 2023 CASE FINALIST',
    year: '2023',
    organization: 'EWU Agro Industrialization Club',
    summary:
      'Named Finalist in the Value String 2023 Business Case Competition with a structured value-chain and market-entry strategy.',
    tools: ['Market Research', 'Business Statistics', 'Presentation Design']
  },
  {
    slug: 'mis-data-analytics-toolkit',
    category: 'Analytics & MIS',
    title: 'MARKETING & MIS ANALYTICS WORKFLOWS',
    year: '2024 – 2026',
    organization: 'East West University · MIS Minor',
    summary:
      'Applied SQL queries, Power BI dashboards, SPSS statistical testing, and Excel modeling to turn consumer data into actionable marketing decisions.',
    tools: ['SQL', 'Power BI', 'SPSS', 'MS Excel']
  },
  {
    slug: 'ewu-creative-marketing-club',
    category: 'Leadership',
    title: 'EWU CREATIVE MARKETING CLUB & VOLUNTEERING',
    year: '2023 – 2026',
    organization: 'EWU · Unilever Learn & Lead · Service Combat 3.0',
    summary:
      'Senior General Member at EWU Creative Marketing Club and active volunteer across Unilever Learn & Lead Program, Service Combat 3.0, and Corporate Talks.',
    tools: ['Event Operations', 'Team Coordination', 'Campus Leadership']
  }
];

export const HIGHLIGHTS_BENTO = {
  ref1: {
    badge: 'Agency Reference',
    quote:
      'Supervised MD Samiul Islam during his Client Servicing internship on the GP Digital account at Grey Advertising Bangladesh Ltd — covering brief handling, creative job lists, visual reviews, and multi-campaign coordination.',
    name: 'Saniat Hossain',
    role: 'Account Director, Grey Advertising Bangladesh Ltd',
    phone: '01793467407',
    email: 'saniat.hossain@grey.com'
  },
  awards: {
    badge: 'Case Competitions',
    quote:
      'Two-time university business case finalist (BranDIY 2025 & Value String 2023) and recipient of the Medha Lalon Scholarship (2025) alongside a BBA Marketing & MIS CGPA of 3.37.',
    name: 'Academic & Case Honors',
    role: 'East West University · Dhaka'
  },
  darkStat: {
    description: 'Bengali-language AI/NLP speech datasets delivered at Lingo Tribe',
    value: '156',
    label: '88 Audio + 68 Transcription'
  },
  accentStat: {
    description: 'Commercial 3D product visualization & animation projects delivered',
    value: '23+',
    label: '3D Client Projects'
  },
  ref2: {
    badge: 'Industry Reference',
    quote:
      'Available to speak on Samiul’s analytical discipline, operational rigor, and collaborative professionalism across cross-functional work.',
    name: 'Shahbaz Hossain',
    role: 'Senior Executive, Process & Compliance · Pathao Courier',
    phone: '01883300925',
    email: 'Shahbaz.hossain@pathao.com'
  },
  leadership: {
    badge: 'Campus & Community',
    quote:
      'Senior General Member at EWU Creative Marketing Club and dedicated volunteer for Unilever Learn & Lead Program, Service Combat 3.0, and Corporate Talks.',
    name: 'Extracurricular Leadership',
    role: 'Marketing Club & Industry Events'
  }
};

export const FAQS = [
  {
    q: 'What roles and collaborations is Samiul currently open to?',
    a: 'Graduating with a BBA in Marketing (MIS minor) in 2026, Samiul is open to Client Servicing / Account Executive roles at advertising and digital agencies, Brand & Marketing Analyst (Power BI/SQL) positions, and 3D Visualization commissions.'
  },
  {
    q: 'What did Samiul handle on the GP Digital account at Grey Advertising?',
    a: 'He managed day-to-day client servicing across GP Cloud, GP VoLTE, One AI, GPFi, Bioscope+, GP Voice, and GP Data — preparing prioritized creative job lists, relaying client briefs and feedback, reviewing campaign visuals before client submission, and appearing as the protagonist in the GP FutureMakers campaign reel.'
  },
  {
    q: 'What 3D tools and deliverables does he cover across Products, Environments, and Game Assets?',
    a: 'Across 23+ client projects and a Professional 3D Animation certification from Creative IT Institute (2023), he uses Blender, Autodesk Maya, Substance Painter, and Unreal Engine to build photorealistic product animations, architectural 3D environments, and PBR game-ready assets.'
  },
  {
    q: 'How does the MIS minor and Power BI work strengthen his marketing profile?',
    a: 'Combining Marketing (consumer behavior, market research, brand strategy) with Management Information Systems enables him to build executive Power BI dashboards backed by SQL, SPSS, and MS Excel to turn raw campaign data into strategic decisions.'
  },
  {
    q: 'What did his AI Data & Transcription work at Lingo Tribe involve?',
    a: 'Working remotely on contract (2025–2026), he completed 88 audio annotation projects and 68 transcription projects for Bengali-language AI/NLP training datasets, applying prompt engineering to keep annotations consistent across regional Bengali speech dialects.'
  },
  {
    q: 'How can recruiters or clients verify references and certifications?',
    a: 'All certifications are listed in the dedicated Certifications section, and verified references are listed on the About page: Saniat Hossain (Account Director, Grey Advertising Bangladesh Ltd — saniat.hossain@grey.com) and Shahbaz Hossain (Senior Executive, Pathao Courier — Shahbaz.hossain@pathao.com).'
  }
];

export const INSIGHTS = [
  {
    slug: 'bridging-briefs-and-creatives',
    tag: 'Client Servicing',
    date: '2026',
    title: 'BRIDGING CLIENT BRIEFS AND CREATIVE EXECUTION IN PARALLEL CAMPAIGNS',
    excerpt:
      'Lessons from servicing seven GP Digital product lines simultaneously at Grey Advertising — turning complex briefs into clear creative job lists and crisp pre-client visual reviews.',
    image: '/images/gp-multi-campaign.jpg',
    imageAlt: 'GP Shield Grameenphone digital campaign poster',
    readTime: '4 min read',
    sections: [
      {
        heading: '1. Clarity Starts With the Job List',
        body: 'When multiple campaigns run side by side — from cloud services to streaming platforms like Bioscope+ and AI products like One AI — ambiguity slows down both account teams and designers. Breaking every client brief into a prioritized job list with concrete deliverables and realistic deadlines eliminates guesswork before design even begins.'
      },
      {
        heading: '2. Pre-Client Visual QA Saves Revisions',
        body: 'Reviewing campaign visuals against the original brief before they reach the client is where client servicing adds real creative value. Checking brand tone, hierarchy, product accuracy, and feedback alignment early keeps trust high and reduces late-stage rework.'
      },
      {
        heading: '3. Stepping in Front of the Camera',
        body: 'Being featured as the protagonist in the GP FutureMakers campaign reel offered a rare dual perspective — understanding both the agency coordination behind the shoot and the energy required on set to bring a brand story to life.'
      }
    ]
  },
  {
    slug: '3d-visualization-and-ai-workflows',
    tag: '3D & BI Analytics',
    date: '2026',
    title: 'COMBINING 3D PRODUCT VISUALIZATION WITH POWER BI & AI WORKFLOWS',
    excerpt:
      'How 23 commercial 3D visualization projects, Power BI marketing dashboards, and Bengali NLP dataset engineering intersect in modern brand storytelling.',
    image: '/images/work-powerbi-dashboard.png',
    imageAlt: 'Power BI Price And Value EV analytics dashboard',
    readTime: '5 min read',
    sections: [
      {
        heading: '1. Photorealistic Staging Without Physical Shoots',
        body: 'Across 23 client projects using Blender, Maya, Substance Painter, and Unreal Engine, 3D product visualization lets brands test lighting, materials, and motion angles rapidly before committing to expensive studio photography.'
      },
      {
        heading: '2. Dialect Consistency in Bengali AI Datasets',
        body: 'Across 88 audio annotation and 68 transcription deliverables for Lingo Tribe, applying prompt engineering guidelines helped standardize edge cases across diverse Bengali speech dialects — proving that structured human judgment remains essential for reliable NLP models.'
      },
      {
        heading: '3. Data-Informed Creative Decisions',
        body: 'Pairing creative production with Power BI dashboards, SQL, and SPSS bridges the gap between studio craft and measurable business outcomes.'
      }
    ]
  }
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Business Administration (BBA)',
    period: '2022 – 2026',
    institution: 'East West University, Dhaka',
    details: 'Major: Marketing | Minor: Management Information Systems (MIS)',
    score: 'CGPA: 3.37'
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    period: '2019 – 2021',
    institution: 'Birshreshtha Munshi Abdur Rouf Public College, Dhaka',
    details: 'Higher Secondary Education',
    score: 'GPA: 4.83'
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    period: '2017 – 2019',
    institution: 'Birshreshtha Munshi Abdur Rouf Public College, Dhaka',
    details: 'Secondary Education',
    score: 'GPA: 4.72'
  }
];

export const EXPERIENCE = [
  {
    role: 'Client Servicing Intern',
    period: '2026',
    company: 'Grey Advertising Bangladesh Ltd',
    location: 'Dhaka, Bangladesh',
    bullets: [
      'Handle client servicing for GP Digital: GP Cloud, GP VoLTE, One AI, GPFi, Bioscope+, GP Voice, GP Data',
      'Review campaign visuals against the client brief and guide designers on changes before they go to the client',
      'Pass client briefs and feedback to the creative team across several campaigns running at the same time',
      'Send job lists to the creatives with tasks, priorities and deadlines for each client job',
      'Follow up with creatives on progress so deliverables stay on schedule and match client feedback',
      'Featured as the protagonist in the GP FutureMakers campaign reel'
    ]
  },
  {
    role: 'AI Data Contributor & Transcriptionist',
    period: '2025 – 2026',
    company: 'Lingo Tribe (lingotribe.world)',
    location: 'Remote, Contract',
    bullets: [
      '88 audio annotation + 68 transcription projects for Bengali-language AI/NLP training datasets',
      'Prompt engineering applied to improve annotation consistency across Bengali speech dialects'
    ]
  }
];

export const SKILL_GROUPS = [
  {
    title: 'Marketing & Strategy',
    items: ['Market Research', 'Consumer Behavior', 'Brand Strategy']
  },
  {
    title: 'Client Servicing & Agency',
    items: ['Client Communication', 'Brief Handling', 'Job Allocation & Follow-up', 'Creative Review', 'Deadline Management']
  },
  {
    title: 'Analytics & MIS',
    items: ['SQL', 'Power BI', 'SPSS', 'MS Excel', 'Business Statistics', 'Data-Driven Decision Making']
  },
  {
    title: 'Creative & Marketing Tech',
    items: ['AI Content', 'Product Visualization', 'Product Animation', 'Blender', 'Maya', 'Substance Painter', 'Unreal Engine']
  },
  {
    title: 'Creative & Digital Tools',
    items: ['Adobe Photoshop', 'Illustrator', 'Canva', 'Framer', 'Microsoft Office Suite', 'Google Workspace']
  },
  {
    title: 'AI & Data Annotation',
    items: ['Audio Annotation', 'Transcription', 'Prompt Engineering', 'Bengali AI Model Training']
  }
];

export const ACHIEVEMENTS = [
  'Finalist — BranDIY 2025 Business Case Competition, East West University Creative Marketing Club',
  'Finalist — Value String 2023 Business Case Competition, East West University Agro Industrialization Club',
  'Recipient — Medha Lalon Scholarship, 2025',
  'Certification — Professional 3D Animation, Creative IT Institute, 2023'
];

export const EXTRACURRICULAR = [
  'Senior General Member — EWU Creative Marketing Club, East West University',
  'Volunteer — Unilever Learn & Lead Program | Service Combat 3.0 | Corporate Talks'
];

export const LANGUAGES = [
  { name: 'Bengali', level: 'Native' },
  { name: 'English', level: 'Professional Proficiency' }
];
