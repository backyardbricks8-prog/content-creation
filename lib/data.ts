import type { StaticImageData } from 'next/image';

import heroFalconSculpture from '@/src/assets/images/hero_falcon_sculpture_1796654549804.jpg';
import studioArchitectureAbout from '@/src/assets/images/studio_architecture_about_1796654552451.jpg';
import workBrandingEditorial from '@/src/assets/images/work_branding_editorial_1796654550712.jpg';
import workDigitalFlagship from '@/src/assets/images/work_digital_flagship_1796654550260.jpg';
import workSocialCampaign from '@/src/assets/images/work_social_campaign_1796654551464.jpg';
import workVideoProduction from '@/src/assets/images/work_video_production_1796654551488.jpg';

export const STUDIO_IMAGES = {
  heroFalcon: heroFalconSculpture,
  studioAbout: studioArchitectureAbout,
  workBranding: workBrandingEditorial,
  workDigital: workDigitalFlagship,
  workSocial: workSocialCampaign,
  workVideo: workVideoProduction,
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Our Work', href: '/work' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  outcomeFocus: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media-marketing',
    number: '01',
    title: 'Social Media Marketing',
    shortDesc: 'Build attention, engagement and loyal communities.',
    fullDesc:
      'We architect platform-native editorial calendars, community growth systems, and cultural storytelling that turn passive scrollers into brand advocates.',
    deliverables: [
      'Channel Strategy & Positioning',
      'Editorial Content Calendars',
      'Community & Creator Amplification',
      'Monthly Audience Sentiment Reporting',
    ],
    outcomeFocus: 'Sustained organic reach and high-intent audience retention.',
  },
  {
    id: 'performance-marketing',
    number: '02',
    title: 'Performance Marketing',
    shortDesc: 'Turn advertising budgets into measurable growth.',
    fullDesc:
      'Precision media buying across Meta, Google, LinkedIn, and YouTube engineered around contribution margin, CAC efficiency, and full-funnel attribution.',
    deliverables: [
      'Paid Search & Paid Social Architecture',
      'Creative Hook & Landing Split-Testing',
      'Server-Side Conversion Tracking',
      'Weekly ROAS & Pipeline Optimization',
    ],
    outcomeFocus: 'Scalable customer acquisition backed by transparent unit economics.',
    featured: true,
  },
  {
    id: 'branding-identity',
    number: '03',
    title: 'Branding & Identity',
    shortDesc: 'Create memorable brands with distinctive identities.',
    fullDesc:
      'Swiss-precision visual systems, verbal tone frameworks, and comprehensive brand guidelines built to command category authority across physical and digital touchpoints.',
    deliverables: [
      'Brand Positioning & Verbal Architecture',
      'Logomark, Typography & Color Systems',
      'Packaging & Collateral Direction',
      'Comprehensive Brand Book',
    ],
    outcomeFocus: 'Unmistakable visual recognition and premium pricing power.',
  },
  {
    id: 'website-development',
    number: '04',
    title: 'Website Development',
    shortDesc: 'Build high-performance websites that convert.',
    fullDesc:
      'Bespoke Next.js web flagships and interactive digital experiences combining sub-second performance, editorial motion, and conversion-engineered user journeys.',
    deliverables: [
      'UX Architecture & Wireframing',
      'Custom Next.js & TypeScript Engineering',
      'Interactive Motion & Micro-Interactions',
      'Technical SEO & Analytics Instrumentation',
    ],
    outcomeFocus: 'Flagship web experiences engineered for speed, trust, and lead conversion.',
    featured: true,
  },
  {
    id: 'content-creation',
    number: '05',
    title: 'Content Creation',
    shortDesc: 'Create compelling content that captures attention.',
    fullDesc:
      'Art-directed photography, high-retention editorial copywriting, and campaign asset libraries tailored for modern multi-channel distribution.',
    deliverables: [
      'Campaign Art Direction',
      'Commercial Photography & Retouching',
      'Conversion & Editorial Copywriting',
      'Modular Social Asset Kits',
    ],
    outcomeFocus: 'Consistent visual authority that stops the scroll on every platform.',
  },
  {
    id: 'video-production',
    number: '06',
    title: 'Video Production',
    shortDesc: 'Produce cinematic videos and high-impact reels.',
    fullDesc:
      'From flagship brand films to high-velocity short-form reels, our production team handles scripting, cinema capture, sound design, and color grading.',
    deliverables: [
      'Concepting & Storyboarding',
      'Cinema-Grade Studio & Location Shoots',
      'High-Impact Reels & Ad Cutdowns',
      'Color Grading & Motion Graphics',
    ],
    outcomeFocus: 'Cinema-grade storytelling designed for maximum watch-time and recall.',
  },
  {
    id: 'seo-digital-strategy',
    number: '07',
    title: 'SEO & Digital Strategy',
    shortDesc: 'Improve visibility and build long-term digital growth.',
    fullDesc:
      'Technical site audits, search intent mapping, and authority content roadmaps that compound organic discovery month over month.',
    deliverables: [
      'Technical SEO & Schema Architecture',
      'Search Intent & Topic Clustering',
      'Conversion Rate Audit & Funnel Mapping',
      'Quarterly Digital Growth Roadmaps',
    ],
    outcomeFocus: 'Compounding organic search visibility and lower blended acquisition costs.',
  },
];

export type ProjectCategory =
  | 'All'
  | 'Branding'
  | 'Digital & Web'
  | 'Video & Motion'
  | 'Social & Growth';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Branding',
  'Digital & Web',
  'Video & Motion',
  'Social & Growth',
];

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  servicesUsed: string[];
  year: string;
  isDemo: true;
  demoLabel: string;
  image?: StaticImageData;
  visualAccent: 'blue' | 'silver' | 'obsidian';
  overview: string;
  challenge: string;
  strategy: string;
  execution: string[];
  deliverables: string[];
  scopeHighlights: { label: string; value: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'aurum-arc-identity-system',
    title: 'Aurum Arc — Architectural Brand System',
    subtitle: 'Complete visual identity, tactile packaging, and Swiss monograph design.',
    category: 'Branding',
    servicesUsed: ['Branding & Identity', 'Content Creation'],
    year: '2026',
    isDemo: true,
    demoLabel: 'Demo Case Study · Conceptual Showcase',
    image: workBrandingEditorial,
    visualAccent: 'silver',
    overview:
      'A conceptual luxury hardware and object design brand built to demonstrate Falcon Media’s end-to-end brand identity, print typography, and tactile packaging capabilities.',
    challenge:
      'Emerging design-led brands often suffer from fragmented visual touchpoints that dilute perceived value before a prospect ever experiences the product.',
    strategy:
      'We established a strict Swiss modular grid, paired stark obsidian surfaces with brushed silver foil finishes, and unified digital and physical unboxing guidelines.',
    execution: [
      'Constructed a scalable geometric monogram and custom typographic hierarchy.',
      'Designed rigid matte-black collector packaging with precision foil debossing.',
      'Produced a 48-page architectural brand manual covering print, web, and retail.',
    ],
    deliverables: [
      'Brand Architecture & Positioning',
      'Visual Identity & Typography System',
      'Packaging & Print Collateral',
      'Art-Directed Studio Photography',
    ],
    scopeHighlights: [
      { label: 'Concept Type', value: 'Demo Showcase' },
      { label: 'Primary Focus', value: 'Identity & Print' },
      { label: 'Grid System', value: '12-Col Swiss' },
    ],
  },
  {
    slug: 'vanguard-digital-flagship',
    title: 'Vanguard OS — Digital Flagship & Funnel',
    subtitle: 'High-conversion editorial web platform engineered in Next.js.',
    category: 'Digital & Web',
    servicesUsed: ['Website Development', 'SEO & Digital Strategy'],
    year: '2026',
    isDemo: true,
    demoLabel: 'Demo Case Study · Conceptual Showcase',
    image: workDigitalFlagship,
    visualAccent: 'blue',
    overview:
      'An illustrative B2B enterprise web flagship demonstrating how Falcon Media pairs architectural UI design with fast server-rendered Next.js engineering and technical SEO.',
    challenge:
      'Complex technical products frequently overwhelm visitors with dense copy and sluggish, template-driven landing pages that fail to qualify enterprise buyers.',
    strategy:
      'Restructured the narrative into clear visual modules—proposition, capability proof, and frictionless demo scheduling—backed by clean semantic markup.',
    execution: [
      'Engineered modular responsive layouts optimized for desktop and mobile viewports.',
      'Integrated structured JSON-LD schema and technical metadata across all pages.',
      'Built an interactive product preview architecture with subtle compositor-only motion.',
    ],
    deliverables: [
      'Information Architecture & UX',
      'Next.js App Router Web Build',
      'Technical SEO & Schema Setup',
      'Lead Capture & CRM Webhook Flow',
    ],
    scopeHighlights: [
      { label: 'Concept Type', value: 'Demo Showcase' },
      { label: 'Architecture', value: 'Next.js + TS' },
      { label: 'Core Focus', value: 'Conversion UX' },
    ],
  },
  {
    slug: 'noir-kinetic-cinema-reel',
    title: 'Kinetic Studio — Commercial Launch Film',
    subtitle: 'Cinema-grade product launch film and modular social cutdowns.',
    category: 'Video & Motion',
    servicesUsed: ['Video Production', 'Performance Marketing'],
    year: '2026',
    isDemo: true,
    demoLabel: 'Demo Case Study · Conceptual Showcase',
    image: workVideoProduction,
    visualAccent: 'silver',
    overview:
      'A conceptual studio production demonstrating how Falcon Media captures flagship cinema footage and adapts it into high-retention short-form paid and organic assets.',
    challenge:
      'Single-format video shoots leave brands without enough vertical hooks, aspect ratios, and pacing variations to sustain multi-week paid social campaigns.',
    strategy:
      'Planned a single modular studio shoot engineered for 16:9 flagship hero storytelling alongside 9:16 hook variants tailored for paid social testing.',
    execution: [
      'Directed precision motion-control camera sweeps with sculpted studio rim lighting.',
      'Delivered a 60-second flagship anthem film plus 12 modular hook variations.',
      'Aligned sound design, kinetic typography, and pacing for silent and audio-on feeds.',
    ],
    deliverables: [
      'Creative Direction & Storyboarding',
      '4K Cinema Production',
      '12 Modular Ad Cutdowns',
      'Custom Sound & Color Grade',
    ],
    scopeHighlights: [
      { label: 'Concept Type', value: 'Demo Showcase' },
      { label: 'Asset Formats', value: '16:9 & 9:16' },
      { label: 'Asset Kit', value: '13 Video Edits' },
    ],
  },
  {
    slug: 'monolith-atelier-campaign',
    title: 'Monolith Atelier — Omnichannel Launch',
    subtitle: 'Editorial campaign photography, paid media, and social rollout.',
    category: 'Social & Growth',
    servicesUsed: ['Social Media Marketing', 'Content Creation', 'Performance Marketing'],
    year: '2026',
    isDemo: true,
    demoLabel: 'Demo Case Study · Conceptual Showcase',
    image: workSocialCampaign,
    visualAccent: 'blue',
    overview:
      'An illustrative omnichannel campaign concept uniting luxury editorial art direction with structured paid media distribution and community storytelling.',
    challenge:
      'High-aesthetic brands often struggle to scale paid acquisition without sacrificing editorial poise or descending into generic promotional templates.',
    strategy:
      'Built a cohesive visual system where architectural photography and disciplined typography carry directly from flagship lookbooks into paid social placements.',
    execution: [
      'Art-directed monochrome studio stills on a minimalist architectural set.',
      'Structured a 3-stage launch sequence: teaser anticipation, drop reveal, and retention.',
      'Paired organic creator seeding with disciplined retargeting creative rotation.',
    ],
    deliverables: [
      'Campaign Art Direction',
      'Editorial Lookbook Photography',
      'Social Rollout Calendar',
      'Full-Funnel Paid Media Blueprint',
    ],
    scopeHighlights: [
      { label: 'Concept Type', value: 'Demo Showcase' },
      { label: 'Channels', value: 'IG · YT · Web' },
      { label: 'Core Focus', value: 'Omnichannel' },
    ],
  },
  {
    slug: 'helix-performance-architecture',
    title: 'Helix Mobility — Performance Growth Blueprint',
    subtitle: 'Full-funnel paid acquisition architecture and attribution system.',
    category: 'Social & Growth',
    servicesUsed: ['Performance Marketing', 'SEO & Digital Strategy'],
    year: '2026',
    isDemo: true,
    demoLabel: 'Demo Case Study · Conceptual Typographic Study',
    visualAccent: 'blue',
    overview:
      'A typographic strategy case study illustrating Falcon Media’s analytical framework for restructuring paid search, paid social, and landing page qualification.',
    challenge:
      'Disconnected media channels and uncalibrated conversion events frequently inflate acquisition costs and obscure true pipeline attribution.',
    strategy:
      'Consolidated campaign structures around clean intent tiers, deployed dedicated qualification landing pages, and instituted weekly creative fatigue audits.',
    execution: [
      'Mapped search and social demand across awareness, consideration, and capture.',
      'Defined clean UTM governance and server-side event validation standards.',
      'Built modular landing page templates tailored to distinct buyer segments.',
    ],
    deliverables: [
      'Channel Attribution Audit',
      'Paid Search & Social Structure',
      'Landing Page Wireframes',
      'Creative Testing Matrix',
    ],
    scopeHighlights: [
      { label: 'Concept Type', value: 'Demo Study' },
      { label: 'Methodology', value: 'Full-Funnel' },
      { label: 'Cadence', value: 'Weekly Sprints' },
    ],
  },
  {
    slug: 'krono-search-authority',
    title: 'Krono Precision — Search & Content Engine',
    subtitle: 'Technical SEO architecture and authoritative B2B editorial hub.',
    category: 'Digital & Web',
    servicesUsed: ['SEO & Digital Strategy', 'Content Creation', 'Website Development'],
    year: '2026',
    isDemo: true,
    demoLabel: 'Demo Case Study · Conceptual Typographic Study',
    visualAccent: 'silver',
    overview:
      'A conceptual organic growth blueprint demonstrating how technical site architecture and deep editorial clusters capture high-intent search demand.',
    challenge:
      'Generic blog posts fail to rank in competitive categories when site structure, internal linking, and search intent alignment are neglected.',
    strategy:
      'Engineered an interconnected hub-and-spoke editorial taxonomy backed by clean Schema.org markup and fast static rendering.',
    execution: [
      'Audited crawl architecture, Core Web Vitals, and canonical structure.',
      'Clustered commercial and informational queries into structured pillar pages.',
      'Designed clean editorial templates with distraction-free reading hierarchy.',
    ],
    deliverables: [
      'Technical SEO Blueprint',
      'Keyword & Intent Architecture',
      'Editorial Style Guide',
      'Schema & Sitemap Automation',
    ],
    scopeHighlights: [
      { label: 'Concept Type', value: 'Demo Study' },
      { label: 'Primary Focus', value: 'Organic Search' },
      { label: 'Standards', value: 'Schema + CWV' },
    ],
  },
];

export interface WhyUsPoint {
  number: string;
  title: string;
  description: string;
}

export const WHY_US_POINTS: WhyUsPoint[] = [
  {
    number: '01',
    title: 'Strategy before execution',
    description:
      'Every campaign, website, and visual identity begins with market positioning and commercial clarity—never guesswork.',
  },
  {
    number: '02',
    title: 'Creative thinking backed by data',
    description:
      'We pair high-craft editorial direction with audience telemetry, creative testing, and conversion analytics.',
  },
  {
    number: '03',
    title: 'Transparent communication',
    description:
      'Direct access to senior strategists and makers, clear milestone roadmaps, and honest reporting without vanity metrics.',
  },
  {
    number: '04',
    title: 'Performance-focused execution',
    description:
      'From sub-second web builds to disciplined media buying, every asset is engineered to drive measurable business outcomes.',
  },
  {
    number: '05',
    title: 'Customized growth solutions',
    description:
      'No cookie-cutter retainers. We assemble tailored service engagements calibrated to your stage, category, and goals.',
  },
  {
    number: '06',
    title: 'Long-term partnership mindset',
    description:
      'We operate as an embedded extension of your leadership team, compounding brand equity and pipeline quarter over quarter.',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Understand your brand and goals.',
    detail:
      'We audit your current digital footprint, brand perception, competitive landscape, and commercial objectives through focused stakeholder workshops.',
    outputs: ['Brand & Funnel Audit', 'Audience Insights', 'Competitive Benchmark'],
  },
  {
    step: '02',
    title: 'Strategize',
    summary: 'Build a customized growth roadmap.',
    detail:
      'We translate research into a clear strategic blueprint—defining positioning, channel priorities, creative angles, and KPI instrumentation.',
    outputs: ['Growth Roadmap', 'Channel Architecture', 'Creative Briefs'],
  },
  {
    step: '03',
    title: 'Create',
    summary: 'Develop powerful creative campaigns.',
    detail:
      'Our designers, developers, and filmmakers craft cohesive brand identities, high-converting web flagships, and studio-grade campaign assets.',
    outputs: ['Design Systems', 'Web Engineering', 'Video & Content Suites'],
  },
  {
    step: '04',
    title: 'Launch',
    summary: 'Execute with precision.',
    detail:
      'We deploy campaigns and digital platforms with rigorous QA, verified conversion tracking, and coordinated cross-channel activation.',
    outputs: ['QA & Tracking Verification', 'Campaign Deployment', 'Live Monitoring'],
  },
  {
    step: '05',
    title: 'Optimize',
    summary: 'Analyze, improve and scale.',
    detail:
      'Post-launch, we continuously analyze performance signals, run structured creative and UX iterations, and reallocate effort toward top-performing levers.',
    outputs: ['Attribution Reviews', 'Iterative Split-Testing', 'Scaling Playbooks'],
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  context: string;
  isDemo: true;
}

export const DEMO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-1',
    quote:
      'Falcon Media restructured our entire brand narrative and web flagship from the ground up. Every design decision tied directly to buyer clarity and conversion readiness.',
    author: 'Elena Vance (Demo Profile)',
    role: 'VP of Brand & Growth · Illustrative SaaS Concept',
    context: 'Demo Testimonial · Placeholder Until Verified Client Review',
    isDemo: true,
  },
  {
    id: 'demo-2',
    quote:
      'Working with Falcon felt like adding a senior creative and performance department overnight. Their weekly testing cadence and transparent reporting changed how we allocate budget.',
    author: 'Marcus Lindqvist (Demo Profile)',
    role: 'Founder · Illustrative Design Studio Concept',
    context: 'Demo Testimonial · Placeholder Until Verified Client Review',
    isDemo: true,
  },
  {
    id: 'demo-3',
    quote:
      'Few agencies balance Swiss aesthetic restraint with commercial rigor. From cinema-grade launch reels to technical SEO, the execution was cohesive across every channel.',
    author: 'Nadia Al-Mansoor (Demo Profile)',
    role: 'Head of Digital · Illustrative Commerce Concept',
    context: 'Demo Testimonial · Placeholder Until Verified Client Review',
    isDemo: true,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'What services does Falcon Media provide?',
    answer:
      'Falcon Media provides end-to-end digital growth and creative capabilities across seven core disciplines: Social Media Marketing, Performance Marketing, Branding & Identity, Website Development, Content Creation, Video Production, and SEO & Digital Strategy.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Start by submitting your project details through our contact form, email, or WhatsApp enquiry channel. Within one business day, our strategy team schedules a focused discovery call to review your goals, timeline, and recommended roadmap.',
  },
  {
    question: 'Do you work with startups and established businesses?',
    answer:
      'Yes. We partner with ambitious early-stage ventures establishing category presence from day one as well as established businesses modernizing their brand identity, digital flagship, and acquisition engine.',
  },
  {
    question: 'Can I choose individual services?',
    answer:
      'Absolutely. While many partners engage us for integrated multi-channel retainers, you can select a focused single-discipline engagement—such as a flagship website build, brand identity overhaul, or video production sprint.',
  },
  {
    question: 'How do you measure campaign performance?',
    answer:
      'Before launch, we establish clean conversion tracking and clear KPI benchmarks tailored to your business model—covering qualified lead volume, acquisition efficiency, organic visibility, and creative retention—shared through transparent reporting.',
  },
];

export const BUDGET_OPTIONS = [
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000+',
  'Ongoing Monthly Retainer',
] as const;

const cleanEnv = (val: string | undefined) =>
  (val ?? '').trim().replace(/^["']+|["']+$/g, '').trim();

const configuredWaNumber = cleanEnv(process.env.NEXT_PUBLIC_FALCON_WHATSAPP).replace(/\D/g, '');

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Falcon Media! I am interested in your services. I would like to discuss my project.';

export const STUDIO_CONTACT = {
  email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || 'hello@falconmedia.agency',
  whatsappNumber: configuredWaNumber || '917042096788',
  whatsappDisplay: cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY) || '+91 70420 96788',
  location: 'Global Digital Studio · Remote & On-Site',
  responseSla: 'Within 24 Business Hours',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = (customMessage ?? DEFAULT_WHATSAPP_MESSAGE).trim() || DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
