export interface Course {
  id: string;
  title: string;
  category: 'Development' | 'Marketing' | 'Design & Commerce';
  shortDescription: string;
  fullDescription: string;
  image?: string;
  visualType: 'photo' | 'seo-vector';
  topics: string[];
  outcomes: string[];
  idealFor: string;
  durationNote: string;
  feeNote: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface TrainerProfile {
  id: string;
  departmentCode: string;
  role: string;
  specialty: string;
  description: string;
  focusAreas: string[];
  iconKey: 'code' | 'megaphone' | 'palette' | 'bag';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Computer Labs' | 'Workshops' | 'Design & Dev' | 'E-Commerce';
  caption: string;
  image: string;
  aspect: 'wide' | 'standard';
}

export const HERO_IMAGE = '/src/assets/images/hero_coding_lab_1798544978520.jpg';
export const WORKSHOP_IMAGE = '/src/assets/images/gallery_software_team_1798544980513.jpg';

export const COURSES: Course[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    category: 'Development',
    shortDescription:
      'Build responsive, modern websites and full-stack web applications through structured coding labs and guided project milestones.',
    fullDescription:
      'This practical Web Development track walks learners from core HTML, CSS, and JavaScript foundations through modern component-based interfaces, server logic, databases, and deployment workflows inside a lab environment.',
    image: '/src/assets/images/course_web_dev_v2_1798546147944.jpg',
    visualType: 'photo',
    topics: [
      'Semantic HTML5, responsive CSS layouts, and Tailwind styling',
      'Core JavaScript, ES6+ syntax, and interactive DOM engineering',
      'Modern frontend component architecture and state management',
      'REST API integration, backend fundamentals, and version control',
    ],
    outcomes: [
      'Plan and build responsive multi-section business websites',
      'Collaborate using Git workflows and structured project reviews',
      'Deploy clean portfolio projects ready for client or employer review',
    ],
    idealFor: 'Beginners, university students, and aspiring software developers.',
    durationNote: 'Schedule & duration provided upon inquiry',
    feeNote: 'Fee structure shared by admissions office',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Marketing',
    shortDescription:
      'Plan measurable online campaigns across social media, search ads, content strategy, and audience analytics.',
    fullDescription:
      'Learn how modern brands attract, engage, and convert audiences online. Sessions pair platform mechanics with practical campaign structuring, creative briefs, and transparent reporting.',
    image: '/src/assets/images/course_digital_marketing_v2_1798546147844.jpg',
    visualType: 'photo',
    topics: [
      'Social media strategy and organic content calendars',
      'Paid advertising setup across search and social networks',
      'Conversion funnels, landing page messaging, and copywriting',
      'Campaign tracking, audience segmentation, and performance reporting',
    ],
    outcomes: [
      'Draft complete digital marketing plans for local or global brands',
      'Structure, monitor, and refine paid social and search campaigns',
      'Interpret traffic and conversion metrics to guide budget decisions',
    ],
    idealFor: 'Business owners, freelancers, and marketing career starters.',
    durationNote: 'Schedule & duration provided upon inquiry',
    feeNote: 'Fee structure shared by admissions office',
  },
  {
    id: 'seo',
    title: 'SEO',
    category: 'Marketing',
    shortDescription:
      'Master keyword research, on-page structure, technical audits, and sustainable search visibility practices.',
    fullDescription:
      'A focused track covering how search engines crawl, index, and rank websites. Learners practice real audit checklists, content mapping, internal linking, and ethical authority building.',
    image: '/src/assets/images/course_seo_v2_1798546148945.jpg',
    visualType: 'photo',
    topics: [
      'Search intent mapping and competitive keyword research',
      'On-page optimization, metadata structure, and semantic headings',
      'Technical SEO audits, Core Web Vitals, and schema markup',
      'Local SEO for regional businesses and off-page link strategy',
    ],
    outcomes: [
      'Execute complete technical and content SEO site audits',
      'Optimize business websites and service pages for organic discovery',
      'Track rankings, impressions, and organic growth in reporting tools',
    ],
    idealFor: 'Content writers, web developers, and digital marketers.',
    durationNote: 'Schedule & duration provided upon inquiry',
    feeNote: 'Fee structure shared by admissions office',
  },
  {
    id: 'graphic-designing',
    title: 'Graphic Designing',
    category: 'Design & Commerce',
    shortDescription:
      'Develop strong visual judgment across brand identity, typography, social creatives, and digital layout systems.',
    fullDescription:
      'Build practical visual design fluency using industry-standard workflows. Every module emphasizes composition, hierarchy, color discipline, and real client brief interpretation.',
    image: '/src/assets/images/course_graphic_design_v2_1798546148493.jpg',
    visualType: 'photo',
    topics: [
      'Design fundamentals: grid systems, balance, contrast, and typography',
      'Brand identity assets, logo construction, and style guidelines',
      'Social media campaign visuals, print collateral, and packaging basics',
      'Digital prototyping handoff and client-ready file preparation',
    ],
    outcomes: [
      'Produce cohesive brand identity kits and marketing creatives',
      'Prepare print-safe and web-optimized assets to specification',
      'Present creative work clearly within a structured design portfolio',
    ],
    idealFor: 'Visual thinkers, aspiring designers, and creative freelancers.',
    durationNote: 'Schedule & duration provided upon inquiry',
    feeNote: 'Fee structure shared by admissions office',
  },
  {
    id: 'shopify-dropshipping',
    title: 'Shopify & Dropshipping',
    category: 'Design & Commerce',
    shortDescription:
      'Launch and optimize online stores with structured product research, storefront setup, and conversion workflows.',
    fullDescription:
      'Understand the end-to-end process of building a functional e-commerce storefront on Shopify—from niche evaluation and supplier sourcing to theme customization, checkout readiness, and marketing integration.',
    image: '/src/assets/images/course_ecommerce_shopify_v2_1798546148792.jpg',
    visualType: 'photo',
    topics: [
      'Storefront architecture, domain setup, and theme customization',
      'Product research criteria, supplier evaluation, and pricing logic',
      'Product page copywriting, visual merchandising, and trust signals',
      'Order fulfillment workflows, policies, and store analytics basics',
    ],
    outcomes: [
      'Configure a clean, responsive Shopify store from scratch',
      'Organize collections, shipping rules, and customer-ready policies',
      'Evaluate store performance and optimize product conversion paths',
    ],
    idealFor: 'Entrepreneurs, online sellers, and e-commerce service providers.',
    durationNote: 'Schedule & duration provided upon inquiry',
    feeNote: 'Fee structure shared by admissions office',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    tagline: 'Fast, responsive websites engineered for clarity and reliability.',
    description:
      'We design and build modern corporate sites, institutional portals, and landing pages tuned for accessibility, mobile responsiveness, and search engine visibility.',
    deliverables: [
      'Responsive Frontend Engineering',
      'SEO-Ready Page Architecture',
      'Performance & Security Hygiene',
    ],
    featured: true,
  },
  {
    id: 'ecommerce-development',
    number: '02',
    title: 'E-commerce Development',
    tagline: 'Online stores built to present products clearly and simplify checkout.',
    description:
      'From custom Shopify storefronts to tailored catalog platforms, we streamline navigation, mobile shopping, inventory organization, and order management.',
    deliverables: [
      'Custom Storefront Design',
      'Catalog & Collection Setup',
      'Conversion-Focused Cart Flows',
    ],
  },
  {
    id: 'custom-software',
    number: '03',
    title: 'Custom Software Development',
    tagline: 'Purpose-built web systems aligned with your internal workflows.',
    description:
      'We engineer maintainable business software, internal dashboards, and client portals that remove repetitive manual tasks and keep operations organized.',
    deliverables: [
      'Workflow & Portal Engineering',
      'API & Database Architecture',
      'Ongoing Maintenance Support',
    ],
    featured: true,
  },
  {
    id: 'ui-ux-design',
    number: '04',
    title: 'UI/UX Design',
    tagline: 'Structured interfaces grounded in usability and clean visual hierarchy.',
    description:
      'Our design team creates wireframes, interactive prototypes, and cohesive component libraries so products feel intuitive across desktop and mobile screens.',
    deliverables: [
      'User Flows & Wireframing',
      'Design Systems & Components',
      'Interactive Clickable Prototypes',
    ],
  },
  {
    id: 'digital-marketing-service',
    number: '05',
    title: 'Digital Marketing',
    tagline: 'Audience strategy, search visibility, and measurable campaign execution.',
    description:
      'We partner with businesses to plan SEO foundations, social media presence, and structured digital campaigns centered on qualified inquiries and clear reporting.',
    deliverables: [
      'Search Engine Optimization',
      'Paid & Social Campaign Setup',
      'Analytics & Conversion Audits',
    ],
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Practical Training',
    description:
      'Sessions prioritize guided workstation practice over passive lectures so learners build muscle memory with real tools.',
  },
  {
    number: '02',
    title: 'Experienced Trainers',
    description:
      'Instruction is structured around current industry workflows, clear explanations, and responsive mentorship inside the classroom.',
  },
  {
    number: '03',
    title: 'Career-Focused Learning',
    description:
      'Curricula emphasize employable skills, client communication habits, and freelance readiness aligned with market demand.',
  },
  {
    number: '04',
    title: 'Hands-on Projects',
    description:
      'Every track incorporates milestone assignments that translate concepts into tangible portfolio pieces you can demonstrate.',
  },
  {
    number: '05',
    title: 'Professional Development',
    description:
      'Beyond technical tools, learners practice presentation clarity, problem decomposition, and collaborative project standards.',
  },
];

export const TRAINER_PROFILES: TrainerProfile[] = [
  {
    id: 'trainer-web',
    departmentCode: '01',
    role: 'Web Development Faculty',
    specialty: 'Frontend & Full-Stack Engineering',
    description:
      'Guides learners through structured coding labs covering responsive layouts, JavaScript fundamentals, modern interfaces, and project deployment.',
    focusAreas: ['Modern Web UI', 'JavaScript & APIs', 'Code Reviews'],
    iconKey: 'code',
  },
  {
    id: 'trainer-marketing',
    departmentCode: '02',
    role: 'Digital Marketing & SEO Faculty',
    specialty: 'Search Strategy & Performance Media',
    description:
      'Covers organic search audits, keyword planning, social media campaigns, and practical analytics interpretation for real business goals.',
    focusAreas: ['Technical SEO', 'Campaign Strategy', 'Analytics'],
    iconKey: 'megaphone',
  },
  {
    id: 'trainer-design',
    departmentCode: '03',
    role: 'Graphic & UI/UX Design Faculty',
    specialty: 'Visual Identity & Digital Interfaces',
    description:
      'Mentors students on composition, typography, brand identity construction, and interface prototyping through structured critique sessions.',
    focusAreas: ['Brand Systems', 'Typography', 'UI Wireframes'],
    iconKey: 'palette',
  },
  {
    id: 'trainer-shopify',
    departmentCode: '04',
    role: 'Shopify & E-Commerce Faculty',
    specialty: 'Store Architecture & Operations',
    description:
      'Walks participants through storefront configuration, product research criteria, merchandising structure, and checkout readiness workflows.',
    focusAreas: ['Shopify Setup', 'Product Research', 'Conversion UX'],
    iconKey: 'bag',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Computer Training Lab',
    category: 'Computer Labs',
    caption: 'Structured dual-display workstations designed for guided coding sessions and daily lab practice.',
    image: '/src/assets/images/hero_coding_lab_1798544978520.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Software Development & Seminar Session',
    category: 'Workshops',
    caption: 'Collaborative walkthroughs connecting system planning concepts with hands-on software engineering.',
    image: '/src/assets/images/gallery_software_team_1798544980513.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Web Engineering Workstation',
    category: 'Computer Labs',
    caption: 'Dedicated developer setup for frontend architecture, responsive layouts, and project debugging.',
    image: '/src/assets/images/course_web_dev_v2_1798546147944.jpg',
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Graphic & UI Design Studio',
    category: 'Design & Dev',
    caption: 'Calibrated displays and drawing tablets supporting visual identity, typography, and interface design.',
    image: '/src/assets/images/course_graphic_design_v2_1798546148493.jpg',
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Digital Strategy & Analytics Desk',
    category: 'Workshops',
    caption: 'Focused environment for planning search campaigns, content calendars, and campaign analytics reviews.',
    image: '/src/assets/images/course_digital_marketing_v2_1798546147844.jpg',
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title: 'E-Commerce Storefront Lab',
    category: 'E-Commerce',
    caption: 'Practical workspace for storefront merchandising, wireframe planning, and Shopify configuration.',
    image: '/src/assets/images/course_ecommerce_shopify_v2_1798546148792.jpg',
    aspect: 'standard',
  },
];

export const CONTACT_INFO = {
  instituteName: 'Technolangs IT Training Institute',
  subdivision: 'IT Training Institute & Software House',
  addressLine1: 'Exact building & street address to be confirmed',
  addressLine2: 'D-Ground, Faisalabad, Punjab, Pakistan',
  phonePlaceholder: 'Official phone number to be provided',
  emailPlaceholder: 'Official email address to be provided',
  hoursPlaceholder: 'Campus hours to be confirmed',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=D-Ground+Faisalabad+Pakistan',
};

export interface ActionNotice {
  id: string;
  title: string;
  subtitle: string;
  urgent?: boolean;
  targetSection: string;
  coursePrefill?: string;
}

export const ACTION_REQUIRED_NOTICES: ActionNotice[] = [
  {
    id: 'notice-admissions',
    title: 'Admission Counseling & Seat Inquiry',
    subtitle: 'Batch registration dates will be announced soon',
    urgent: true,
    targetSection: 'admissions',
  },
  {
    id: 'notice-outline',
    title: 'Course Outlines & Fee Details',
    subtitle: 'Confirm latest schedule directly with admissions',
    targetSection: 'courses',
  },
  {
    id: 'notice-visit',
    title: 'Campus Location Verification',
    subtitle: 'D-Ground, Faisalabad · Exact address pending',
    targetSection: 'contact',
  },
];

export interface BookmarkOption {
  id: string;
  label: string;
  iconKey: 'graduation' | 'briefcase' | 'help' | 'code' | 'megaphone' | 'search' | 'palette' | 'bag';
  targetSection: string;
  courseTitle?: string;
  serviceTitle?: string;
}

export const BOOKMARK_OPTIONS: BookmarkOption[] = [
  {
    id: 'bm-training',
    label: 'Training Tracks',
    iconKey: 'graduation',
    targetSection: 'courses',
  },
  {
    id: 'bm-services',
    label: 'Software House',
    iconKey: 'briefcase',
    targetSection: 'services',
  },
  {
    id: 'bm-helpdesk',
    label: 'Admission Desk',
    iconKey: 'help',
    targetSection: 'admissions',
  },
  {
    id: 'bm-web',
    label: 'Web Development',
    iconKey: 'code',
    targetSection: 'admissions',
    courseTitle: 'Web Development',
  },
  {
    id: 'bm-marketing',
    label: 'Digital Marketing',
    iconKey: 'megaphone',
    targetSection: 'admissions',
    courseTitle: 'Digital Marketing',
  },
  {
    id: 'bm-seo',
    label: 'SEO Course',
    iconKey: 'search',
    targetSection: 'admissions',
    courseTitle: 'SEO',
  },
  {
    id: 'bm-design',
    label: 'Graphic Designing',
    iconKey: 'palette',
    targetSection: 'admissions',
    courseTitle: 'Graphic Designing',
  },
  {
    id: 'bm-shopify',
    label: 'Shopify & E-Commerce',
    iconKey: 'bag',
    targetSection: 'admissions',
    courseTitle: 'Shopify & Dropshipping',
  },
];

