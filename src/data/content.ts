export interface DeveloperLogoItem {
  id: string;
  src: string;
  width: number;
  height: number;
  renderWidth: number;
  renderHeight: number;
  alt: string;
}

export interface HowItWorksStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  screenSrc: string;
  screenWidth: number;
  screenHeight: number;
  screenAlt: string;
}

export interface LightFeatureCardData {
  id: "new-launch" | "road-show" | "market-insights" | "agent-collab";
  title: string;
  subtitleLines: [string, string];
  badge?: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  cardHeight: number;
  defaultImgW: number;
  defaultImgH: number;
  hoverImgW: number;
  hoverImgH: number;
  hoverRadius?: number;
  hoverShadow?: string;
  hoverBorder?: string;
  column: 1 | 2;
}

export interface AdvantageItem {
  id: string;
  name: string;
  description: string;
  icon: "free" | "verified" | "speed" | "shield" | "building" | "globe";
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  description: string;
  price: string;
  period: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  text: string;
  avatarSrc: string;
  avatarWidth: number;
  avatarHeight: number;
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface MosaicGlowSpec {
  color: string;
  glowHex: string;
}

export interface MosaicColumnSpec {
  count: number;
  glows?: Record<number, MosaicGlowSpec>;
}

export const DUSEAT_LINKS = {
  appStore:
    "https://apps.apple.com/ae/app/duseat-connect-invest/id6776383565",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.duseat.app",
  email: "mailto:contact@duseat.com",
  emailText: "contact@duseat.com",
  triplexPortal: "https://www.triplexportal.com/",
  globalInvestor: "/globalinvestor",
  globalAgents: "/globalagents",
  developerList: "/developer",
  about: "/about",
  pricing: "/#plans",
  faq: "/#faq",
  kbInvestor: "/knowledge-base/investor",
  kbAgent: "/knowledge-base/agent",
  blog: "/blog",
  blogMarketInsights: "/blog?category=Market+Insights",
  blogInvestmentGuides: "/blog?category=Investment+Guides",
  blogTrending: "/blog?category=Trending+Now",
  terms: "/privacy-policy#terms",
  privacy: "/privacy-policy#privacy",
  cookies: "/privacy-policy#cookies",
} as const;

export const UAE_DEVELOPERS_TICKER: DeveloperLogoItem[] = [
  {
    id: "emaar",
    src: "/svg/developers/emaar.svg",
    width: 1617,
    height: 321,
    renderWidth: 111,
    renderHeight: 22,
    alt: "Emaar Properties",
  },
  {
    id: "damac",
    src: "/svg/developers/damac.svg",
    width: 75,
    height: 10,
    renderWidth: 120,
    renderHeight: 16,
    alt: "DAMAC Properties",
  },
  {
    id: "nakheel",
    src: "/svg/developers/nakheel.svg",
    width: 132,
    height: 23,
    renderWidth: 121,
    renderHeight: 21,
    alt: "Nakheel",
  },
  {
    id: "sobha",
    src: "/svg/developers/sobha.svg",
    width: 801,
    height: 365,
    renderWidth: 101,
    renderHeight: 46,
    alt: "Sobha Realty",
  },
  {
    id: "meraas",
    src: "/svg/developers/meraas.svg",
    width: 2025,
    height: 579,
    renderWidth: 119,
    renderHeight: 34,
    alt: "Meraas",
  },
  {
    id: "binghatti",
    src: "/svg/developers/binghatti.svg",
    width: 201,
    height: 37,
    renderWidth: 141,
    renderHeight: 26,
    alt: "Binghatti Developers",
  },
  {
    id: "omniyat",
    src: "/svg/developers/omniyat.svg",
    width: 150,
    height: 20,
    renderWidth: 135,
    renderHeight: 18,
    alt: "Omniyat",
  },
  {
    id: "majid-al-futtaim",
    src: "/svg/developers/majid-al-futtaim.svg",
    width: 219,
    height: 42,
    renderWidth: 141,
    renderHeight: 27,
    alt: "Majid Al Futtaim",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    id: "post-request",
    stepNumber: "01",
    title: "Post Your Request in a Minute",
    description:
      "Choose living or investment, set your budget, preferred Dubai communities, payment method, and ROI goals — 100% free for investors.",
    screenSrc: "/images/duseat/screen-5.webp",
    screenWidth: 1080,
    screenHeight: 1920,
    screenAlt: "Duseat app screen asking whether you are buying for living or investment",
  },
  {
    id: "tailored-offers",
    stepNumber: "02",
    title: "Receive Tailored Offers from Verified Agents",
    description:
      "RERA-verified UAE agents browse your active request and compete with structured offers including price, project brochure, ROI, and payment plan.",
    screenSrc: "/images/duseat/screen-4.webp",
    screenWidth: 1080,
    screenHeight: 1920,
    screenAlt: "Duseat app screen showing 17 competing offers from RERA verified agents",
  },
  {
    id: "compare-chat",
    stepNumber: "03",
    title: "Compare, Chat & Close in One Place",
    description:
      "Review every offer privately first. Agents cannot call or WhatsApp you unless you accept their offer — open or close chats anytime.",
    screenSrc: "/images/duseat/screen-3.webp",
    screenWidth: 1080,
    screenHeight: 1920,
    screenAlt: "Duseat in-app chat with RERA verified agent and deal confirmation actions",
  },
  {
    id: "confirm-track",
    stepNumber: "04",
    title: "Confirm Your Deal & Rate Performance",
    description:
      "Lock in your agreed budget directly inside Duseat, automatically close other open threads, and rate your agent to keep quality high.",
    screenSrc: "/images/duseat/screen-1.webp",
    screenWidth: 1080,
    screenHeight: 1920,
    screenAlt: "Duseat deal confirmation screen showing $4,000,000 agreed budget",
  },
];

export const LIGHT_FEATURE_CARDS: LightFeatureCardData[] = [
  {
    id: "new-launch",
    title: "New Launch",
    badge: "COMING SOON",
    subtitleLines: [
      "Explore upcoming off-plan UAE projects",
      "with verified agents — not random listings.",
    ],
    imageSrc: "/images/duseat/club-new-launch.webp",
    imageWidth: 459,
    imageHeight: 996,
    cardHeight: 789,
    defaultImgW: 220,
    defaultImgH: 477,
    hoverImgW: 248,
    hoverImgH: 538,
    hoverRadius: 36,
    hoverShadow: "0px 20px 36px 0px rgba(6, 17, 60, 0.16)",
    column: 1,
  },
  {
    id: "market-insights",
    title: "Market Insights",
    badge: "COMING SOON",
    subtitleLines: [
      "Stay updated with Dubai property trends,",
      "prices, and high-return communities.",
    ],
    imageSrc: "/images/duseat/club-market-insights.webp",
    imageWidth: 459,
    imageHeight: 996,
    cardHeight: 650,
    defaultImgW: 205,
    defaultImgH: 444,
    hoverImgW: 230,
    hoverImgH: 498,
    hoverRadius: 36,
    hoverShadow: "0px 20px 36px 0px rgba(6, 17, 60, 0.16)",
    column: 1,
  },
  {
    id: "road-show",
    title: "Road Show",
    badge: "COMING SOON",
    subtitleLines: [
      "Discover, register, and attend verified",
      "investment events in the UAE & abroad.",
    ],
    imageSrc: "/images/duseat/club-road-show.webp",
    imageWidth: 459,
    imageHeight: 996,
    cardHeight: 650,
    defaultImgW: 205,
    defaultImgH: 444,
    hoverImgW: 230,
    hoverImgH: 498,
    hoverRadius: 36,
    hoverShadow: "0px 20px 36px 0px rgba(6, 17, 60, 0.16)",
    column: 2,
  },
  {
    id: "agent-collab",
    title: "Agent Club",
    badge: "COMING SOON",
    subtitleLines: [
      "A private community where UAE agents",
      "collaborate on real investor demand.",
    ],
    imageSrc: "/images/duseat/club-agent-collab.webp",
    imageWidth: 459,
    imageHeight: 996,
    cardHeight: 789,
    defaultImgW: 220,
    defaultImgH: 477,
    hoverImgW: 248,
    hoverImgH: 538,
    hoverRadius: 36,
    hoverShadow: "0px 20px 36px 0px rgba(6, 17, 60, 0.16)",
    column: 2,
  },
];

export const DUSEAT_ADVANTAGES: AdvantageItem[] = [
  {
    id: "free-investors",
    name: "100% Free for Investors",
    description:
      "Post unlimited buying and investment requests, receive competing offers, and chat with verified agents without paying anything.",
    icon: "free",
  },
  {
    id: "verified-agents",
    name: "RERA Verified Agents",
    description:
      "Every agent profile is vetted through identity checks, RERA records, specialization badges, response time, and deal history.",
    icon: "verified",
  },
  {
    id: "fast-offers",
    name: "Offers Within 1–3 Hours",
    description:
      "Most investors start receiving tailored offers within hours across Dubai Marina, JVC, Business Bay, and Dubai Hills.",
    icon: "speed",
  },
  {
    id: "zero-spam",
    name: "Zero Cold Calls or Spam",
    description:
      "All communication stays inside the app. Agents cannot call or WhatsApp you unless you accept their offer first.",
    icon: "shield",
  },
  {
    id: "offplan-ready",
    name: "Off-Plan & Ready Deals",
    description:
      "Specify budget, community, payment method, ROI preference, and bedrooms for buying and investing — zero rental clutter.",
    icon: "building",
  },
  {
    id: "global-reach",
    name: "Built for Global Investors",
    description:
      "Trusted by cross-border buyers across Asia, Europe, Africa, North & South America, and Australia investing in UAE property.",
    icon: "globe",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    description: "Ideal for getting started with our platform.",
    price: "AED 0",
    period: "/mo",
    features: [
      "8 Offers per month",
      "No badge included",
      "Standard support",
      "Access to basic analytics",
    ],
    ctaLabel: "Get Started",
  },
  {
    id: "pro",
    name: "Pro Agent",
    description: "Perfect for growing your reach with more visibility.",
    price: "AED 199",
    period: "/mo",
    features: [
      "30 Offers per month",
      "Verified Agent badge",
      "Priority support",
      "Access to premium analytics",
    ],
    ctaLabel: "Get Started",
  },
  {
    id: "elite",
    name: "Elite Agent",
    description: "For top-performing agents who want maximum exposure.",
    price: "AED 349",
    period: "/mo",
    features: [
      "60 Offers per month",
      "Elite Agent badge",
      "Dedicated account manager",
      "Access to premium analytics",
    ],
    ctaLabel: "Get Started",
  },
  {
    id: "power",
    name: "Power Agent",
    badge: "Best Offer",
    description: "The ultimate plan for maximum leads and exposure.",
    price: "AED 429",
    period: "/mo",
    highlighted: true,
    features: [
      "75 Offers per month",
      "Power Agent badge",
      "Top priority in all searches",
      "Full access to all premium tools",
    ],
    ctaLabel: "Start Power Plan",
  },
];

export const DUSEAT_FAQS: FaqItem[] = [
  {
    id: "what-is-duseat",
    question: "What Is DuSeat And How Does It Work?",
    answer:
      "DuSeat is a platform that connects investors with verified real estate agents. Investors post a request, agents send tailored offers, and all communication stays inside the app. Investors choose the offer they like, open a chat, and close it anytime. It's fast, transparent, and free for investors.",
  },
  {
    id: "is-duseat-free",
    question: "Is DuSeat Free For Investors?",
    answer:
      "Yes. DuSeat is 100% free for investors. You can post unlimited requests, receive multiple offers, compare options, and chat with agents — all without paying anything. Agents are the ones who subscribe to reach investors.",
  },
  {
    id: "how-agents-send-offers",
    question: "How Do Agents Send Offers On DuSeat?",
    answer:
      "Agents browse active investor requests and submit detailed offers directly through the app, including price, project info, ROI, payment plan, and why it fits your needs. Investors review the offers first — agents can't chat until the investor accepts the offer.",
  },
  {
    id: "are-agents-verified",
    question: "Are The Agents On DuSeat Verified?",
    answer:
      "Yes. DuSeat verifies agent profiles using identity checks, activity records, experience, and deal history. Investors also see indicators like specialization badges, response time, and past performance to help them choose confidently.",
  },
  {
    id: "property-types",
    question: "What Types Of Properties Can I Request On DuSeat?",
    answer:
      "Investors can post requests for off-plan or ready properties in Dubai. You can specify: budget, area, payment method, ROI preference, bedrooms (for residential), and many other details. DuSeat does not support rental requests — only buying and investing.",
  },
  {
    id: "how-fast-offers",
    question: "How Fast Will I Receive Offers After Posting A Request?",
    answer:
      "Most investors begin receiving offers within 1–3 hours, depending on your request type and time of day. Popular areas like Dubai Marina, JVC, and Business Bay usually get faster responses.",
  },
  {
    id: "protect-spam",
    question: "How Does DuSeat Protect Investors From Spam Or Cold Calls?",
    answer:
      "All communication stays inside the app. Agents cannot call, message, or WhatsApp you unless you accept their offer first. You can close a chat anytime, mute notifications, or simply review offers without talking to anyone.",
  },
  {
    id: "compare-offers",
    question: "Can I Compare Offers Side-By-Side On DuSeat?",
    answer:
      "No. DuSeat does not currently offer a built-in side-by-side comparison tool. You can view full offer details individually, save or shortlist offers on your dashboard, and open chats with selected agents to request clarifications.",
  },
];

export const TESTIMONIALS_ROW_1: TestimonialItem[] = [
  {
    id: "omar",
    name: "Omar Khalid",
    role: "Dubai Property Investor",
    text: "DuSeat made my property investment journey in Dubai very smooth — transparent, secure, and stress-free.",
    avatarSrc: "/images/duseat/avatar-omar.webp",
    avatarWidth: 1024,
    avatarHeight: 1280,
  },
  {
    id: "mohamed",
    name: "Mohamed Youssef",
    role: "Real Estate Investor",
    text: "I love how DuSeat connects me directly with trusted agents. It saved me time and gave me peace of mind.",
    avatarSrc: "/images/duseat/avatar-mohamed.webp",
    avatarWidth: 1024,
    avatarHeight: 666,
  },
  {
    id: "khalifa",
    name: "Khalifa Al Mansoori",
    role: "UAE Portfolio Investor",
    text: "DuSeat gave me great insights into the UAE real estate market — I was able to make profitable decisions.",
    avatarSrc: "/images/duseat/avatar-khalifa.webp",
    avatarWidth: 1000,
    avatarHeight: 1500,
  },
  {
    id: "alexander",
    name: "Alexander Daniel",
    role: "Global Off-Plan Investor",
    text: "I posted my Dubai Creek Harbour criteria and received 17 structured offers from verified agents without a single cold call.",
    avatarSrc: "/images/avatars/jack.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "ahmed-khaled",
    name: "Ahmed Khaled",
    role: "RERA Verified Pro Agent",
    text: "Every request on Duseat comes from a serious buyer with a clear budget and timeline. Closing deals has never been cleaner.",
    avatarSrc: "/images/avatars/ravshan.png",
    avatarWidth: 300,
    avatarHeight: 300,
  },
  {
    id: "fatima",
    name: "Fatima Al Hosani",
    role: "Dubai Hills Buyer",
    text: "Reviewing brochures, ROI breakdowns, and payment plans inside one app before ever opening a chat is a game changer.",
    avatarSrc: "/images/avatars/fatima.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
];

export const TESTIMONIALS_ROW_2: TestimonialItem[] = [
  {
    id: "khaled-saud",
    name: "Khaled Al Saud",
    role: "RERA Verified Agent",
    text: "Duseat gives verified agents direct access to serious global buyers looking for off-plan and ready villas in Dubai.",
    avatarSrc: "/images/avatars/xayrulla.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "elizabeth",
    name: "Elizabeth Harmon",
    role: "UK Investor in Dubai",
    text: "Investing from Europe used to mean endless WhatsApp spam. On Duseat, I review verified offers on my own schedule.",
    avatarSrc: "/images/avatars/elizabeth.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "omar-2",
    name: "Omar Khalid",
    role: "Smart Investments with DuSeat",
    text: "DuSeat made my property investment journey in Dubai very smooth — transparent, secure, and stress-free.",
    avatarSrc: "/images/duseat/avatar-omar.webp",
    avatarWidth: 1024,
    avatarHeight: 1280,
  },
  {
    id: "mohamed-2",
    name: "Mohamed Youssef",
    role: "Trusted Agents, Real Value",
    text: "I love how DuSeat connects me directly with trusted agents. It saved me time and gave me peace of mind.",
    avatarSrc: "/images/duseat/avatar-mohamed.webp",
    avatarWidth: 1024,
    avatarHeight: 666,
  },
  {
    id: "khalifa-2",
    name: "Khalifa Al Mansoori",
    role: "Smart Insights, Big Returns",
    text: "DuSeat gave me great insights into the UAE real estate market — I was able to make profitable decisions.",
    avatarSrc: "/images/duseat/avatar-khalifa.webp",
    avatarWidth: 1000,
    avatarHeight: 1500,
  },
  {
    id: "eddie",
    name: "Eddie Howe",
    role: "International Buyer",
    text: "Got tailored Business Bay and JVC offers in under two hours, compared payment plans calmly, and closed directly with a verified agent.",
    avatarSrc: "/images/avatars/eddie.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "alexandra",
    name: "Alexandra McLean",
    role: "Residential Investor",
    text: "Being able to close a chat the moment you confirm your deal makes Duseat the most respectful real estate app in the UAE.",
    avatarSrc: "/images/avatars/alexandra.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
];

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Platform",
    links: [
      { label: "Global Investor", href: DUSEAT_LINKS.globalInvestor },
      { label: "Global Agents", href: DUSEAT_LINKS.globalAgents },
      { label: "Developer List", href: DUSEAT_LINKS.developerList },
      { label: "About", href: DUSEAT_LINKS.about },
      { label: "Pricing", href: DUSEAT_LINKS.pricing },
      { label: "FAQ", href: DUSEAT_LINKS.faq },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: DUSEAT_LINKS.blog },
      { label: "Investor Guide", href: DUSEAT_LINKS.kbInvestor },
      { label: "Agent Guide", href: DUSEAT_LINKS.kbAgent },
      { label: "Market Insights", href: DUSEAT_LINKS.blogMarketInsights },
      { label: "Investment Guides", href: DUSEAT_LINKS.blogInvestmentGuides },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: DUSEAT_LINKS.terms },
      { label: "Privacy Policy", href: DUSEAT_LINKS.privacy },
      { label: "Cookie Policy", href: DUSEAT_LINKS.cookies },
      { label: "Triplex Portal", href: DUSEAT_LINKS.triplexPortal },
    ],
  },
];

export const MOSAIC_LEFT_COLUMNS: MosaicColumnSpec[] = [
  { count: 8 },
  {
    count: 7,
    glows: {
      4: { color: "#ee1ac6", glowHex: "#ea25c5" },
    },
  },
  {
    count: 6,
    glows: {
      2: { color: "#a0ffb4", glowHex: "#a0ffb4" },
    },
  },
  {
    count: 4,
    glows: {
      2: { color: "#189aac", glowHex: "#189aac" },
    },
  },
  { count: 3 },
  { count: 2 },
  { count: 1 },
];

export const MOSAIC_RIGHT_COLUMNS: MosaicColumnSpec[] = [
  { count: 1 },
  {
    count: 2,
    glows: {
      0: { color: "#ffc600", glowHex: "#ffc600" },
    },
  },
  { count: 3 },
  { count: 4 },
  { count: 6 },
  {
    count: 7,
    glows: {
      6: { color: "#24ff7b", glowHex: "#24ff7b" },
    },
  },
  { count: 8 },
];
