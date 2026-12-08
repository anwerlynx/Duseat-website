export interface TickerLogo {
  id: string;
  src: string;
  width: number;
  height: number;
  renderWidth: number;
  renderHeight: number;
  alt: string;
}

export interface LightFeatureCardData {
  id: "analytics" | "quick-actions" | "all-finance" | "subscriptions";
  title: string;
  subtitleLines: [string, string];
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

export interface IntegrationItem {
  id: string;
  name: string;
  description: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
  isRaster?: boolean;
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

export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  iconSrc: string;
}

export interface MosaicGlowSpec {
  color: string;
  glowHex: string;
}

export interface MosaicColumnSpec {
  count: number;
  /** 0-indexed from top of column */
  glows?: Record<number, MosaicGlowSpec>;
}

export const EXTERNAL_LINKS = {
  template:
    "https://contra.com/payment-link/xwID9HuU-fin-tap-mobile-app-landing-page-or-framer-template",
  appStore:
    "https://apps.apple.com/us/app/duolingo-language-lessons/id570060128",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.duolingo&pcampaignid=web_share",
  behanceCredit:
    "https://www.behance.net/gallery/185028847/UIUX-Branding-for-a-digital-bank?tracking_source=search_projects&l=1",
} as const;

export const TICKER_LOGOS: TickerLogo[] = [
  {
    id: "logo-1",
    src: "/svg/ticker/logo-1.svg",
    width: 116,
    height: 22,
    renderWidth: 116,
    renderHeight: 22,
    alt: "Partner Logo 1",
  },
  {
    id: "logo-2",
    src: "/svg/ticker/logo-2.svg",
    width: 100,
    height: 22,
    renderWidth: 100,
    renderHeight: 22,
    alt: "Partner Logo 2",
  },
  {
    id: "logo-3",
    src: "/svg/ticker/logo-3.svg",
    width: 106,
    height: 20,
    renderWidth: 106,
    renderHeight: 20,
    alt: "Partner Logo 3",
  },
  {
    id: "logo-4",
    src: "/svg/ticker/logo-4.svg",
    width: 46,
    height: 35,
    renderWidth: 46,
    renderHeight: 35,
    alt: "Partner Logo 4",
  },
  {
    id: "logo-5",
    src: "/svg/ticker/logo-5.svg",
    width: 76,
    height: 30,
    renderWidth: 76,
    renderHeight: 30,
    alt: "Partner Logo 5",
  },
  {
    id: "logo-6",
    src: "/svg/ticker/logo-6.svg",
    width: 140,
    height: 140,
    renderWidth: 165,
    renderHeight: 165,
    alt: "Partner Logo 6",
  },
  {
    id: "logo-7",
    src: "/svg/ticker/logo-7.svg",
    width: 109,
    height: 24,
    renderWidth: 109,
    renderHeight: 24,
    alt: "Partner Logo 7",
  },
  {
    id: "logo-8",
    src: "/svg/ticker/logo-8.svg",
    width: 71,
    height: 28,
    renderWidth: 71,
    renderHeight: 28,
    alt: "Partner Logo 8",
  },
];

export const LIGHT_FEATURE_CARDS: LightFeatureCardData[] = [
  {
    id: "analytics",
    title: "Analytics",
    subtitleLines: ["Keep track of all your", "incomes and outcomes."],
    imageSrc: "/images/feature-analytics.png",
    imageWidth: 1200,
    imageHeight: 1200,
    cardHeight: 789,
    defaultImgW: 300,
    defaultImgH: 300,
    hoverImgW: 390,
    hoverImgH: 390,
    column: 1,
  },
  {
    id: "all-finance",
    title: "All your finance",
    subtitleLines: ["Build all your financial future", "in one place"],
    imageSrc: "/images/feature-all-finance.png",
    imageWidth: 1652,
    imageHeight: 1120,
    cardHeight: 612,
    defaultImgW: 400,
    defaultImgH: 271,
    hoverImgW: 422,
    hoverImgH: 286,
    hoverRadius: 48,
    hoverBorder: "1px solid rgb(247, 237, 255)",
    column: 1,
  },
  {
    id: "quick-actions",
    title: "Quick actions",
    subtitleLines: [
      "Our AI will analyze your transactions and",
      "sort out most frequent ones for you.",
    ],
    imageSrc: "/images/feature-quick-actions.png",
    imageWidth: 1120,
    imageHeight: 1120,
    cardHeight: 578,
    defaultImgW: 280,
    defaultImgH: 280,
    hoverImgW: 316,
    hoverImgH: 316,
    hoverRadius: 56,
    hoverShadow: "0px 16px 24px 0px rgba(39, 22, 38, 0.25)",
    column: 2,
  },
  {
    id: "subscriptions",
    title: "Subscriptions",
    subtitleLines: ["Your subscription management", "in your hands."],
    imageSrc: "/images/feature-subscriptions.png",
    imageWidth: 1200,
    imageHeight: 1336,
    cardHeight: 823,
    defaultImgW: 300,
    defaultImgH: 334,
    hoverImgW: 354,
    hoverImgH: 394,
    column: 2,
  },
];

export const INTEGRATIONS: IntegrationItem[] = [
  {
    id: "zapier",
    name: "Zapier",
    description:
      "Automate finance tasks by integrating our app with Zapier's capabilities",
    iconSrc: "/svg/integrations/zapier.svg",
    iconWidth: 28,
    iconHeight: 28,
  },
  {
    id: "framer",
    name: "Framer",
    description:
      "Enhance app prototypes with our fintech app's integration in Framer",
    iconSrc: "/svg/integrations/framer.svg",
    iconWidth: 20,
    iconHeight: 28,
  },
  {
    id: "airtable",
    name: "Airtable",
    description:
      "Streamline data management and syncing our app with Airtable",
    iconSrc: "/svg/integrations/airtable.svg",
    iconWidth: 28,
    iconHeight: 28,
  },
  {
    id: "figma",
    name: "Figma",
    description:
      "Collaborate and design seamlessly with our app's integration in Figma",
    iconSrc: "/svg/integrations/figma.svg",
    iconWidth: 28,
    iconHeight: 28,
  },
  {
    id: "telegram",
    name: "Telegram",
    description:
      "Integrate our app with Telegram for instant financial updates and alerts",
    iconSrc: "/svg/integrations/telegram.svg",
    iconWidth: 28,
    iconHeight: 28,
  },
  {
    id: "twitter",
    name: "Twitter",
    description:
      "Connect our app with Twitter for real-time financial news and insights",
    iconSrc: "/svg/integrations/twitter.svg",
    iconWidth: 28,
    iconHeight: 24,
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    description:
      "Enhance customer interaction using our app's integration with ChatGPT",
    iconSrc: "/svg/integrations/chatgpt.svg",
    iconWidth: 28,
    iconHeight: 28,
  },
  {
    id: "stripe",
    name: "Stripe",
    description:
      "Efficient payment processing through our app's seamless Stripe integration",
    iconSrc: "/svg/integrations/stripe.svg",
    iconWidth: 28,
    iconHeight: 28,
  },
  {
    id: "lemon-squeezy",
    name: "Lemon Squeezy",
    description:
      "Simplify digital sales and subscriptions with Lemon Squeezy integration",
    iconSrc: "/images/integration-lemon-squeezy.jpg",
    iconWidth: 400,
    iconHeight: 400,
    isRaster: true,
  },
];

export const TESTIMONIALS_ROW_1: TestimonialItem[] = [
  {
    id: "ravshan",
    name: "Ravshan Ismoilov",
    role: "Engineer",
    text: "FinTap is efficient, user-friendly, and secure - exactly what we need for streamlined and safe transactions. A must-have in our toolkit!",
    avatarSrc: "/images/avatars/ravshan.png",
    avatarWidth: 300,
    avatarHeight: 300,
  },
  {
    id: "xayrulla",
    name: "Xayrulla Hamidov",
    role: "Sports commentator",
    text: "FinTap combines speed and simplicity, making financial management as smooth and efficient as a pro sports move. A true fintech winner",
    avatarSrc: "/images/avatars/xayrulla.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "lehman",
    name: "Lehman Cozy",
    role: "Artist",
    text: "FinTap simplifies my financial transactions as an artist, letting me focus more on creativity. Fast, easy, and reliable!",
    avatarSrc: "/images/avatars/lehman.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "jack",
    name: "Jack Grealish",
    role: "Butcher",
    text: "FinTap makes managing payments a breeze in my butcher shop. Quick, efficient, and hassle-free - exactly what I need!",
    avatarSrc: "/images/avatars/jack.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "eddie",
    name: "Eddie Howe",
    role: "Microbiologist",
    text: "FinTap streamlines my financial tasks, allowing me to devote more time to research. It's quick, simple, and dependable.",
    avatarSrc: "/images/avatars/eddie.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "elizabeth",
    name: "Elizabeth Harmon",
    role: "Teacher",
    text: "FinTap has been a fantastic tool for managing my finances as a teacher. It's quick, user-friendly, and super reliable - a real time-saver!",
    avatarSrc: "/images/avatars/elizabeth.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
];

export const TESTIMONIALS_ROW_2: TestimonialItem[] = [
  {
    id: "philipp",
    name: "Philipp Foden",
    role: "Architect",
    text: "FinTap efficiently handles my financial transactions, allowing me to focus more on designing. It's quick, user-friendly, and reliable.",
    avatarSrc: "/images/avatars/lehman.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "taylor",
    name: "Taylor Swift",
    role: "Singer",
    text: "FinTap streamlines my financial transactions effortlessly as a singer, making payments quick and simple so I can focus on my music.",
    avatarSrc: "/images/avatars/taylor.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "ilkay",
    name: "Ilkay Gündogan",
    role: "Painter",
    text: "FinTap simplifies transactions for me as a painter, allowing more time to focus on my art. It's efficient, easy to use, and very reliable.",
    avatarSrc: "/images/avatars/ilkay.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "fatima",
    name: "Fatima Usman",
    role: "3D Artist",
    text: "As a 3D artist, where precision and detail are key, FinTap stands out for its streamlined and efficient approach to finance.",
    avatarSrc: "/images/avatars/fatima.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "cody",
    name: "Cody Gakpo",
    role: "Sportsman",
    text: "FinTap offers a hassle-free way for me as a sportsman to manage payments and transfers. It's fast, efficient, and keeps up with my active lifestyle.",
    avatarSrc: "/images/avatars/cody.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "alexandra",
    name: "Alexandra McLean",
    role: "Chef",
    text: "FinTap makes handling payments in my busy kitchen as a chef straightforward and quick. It's efficient and user-friendly, exactly what I need.",
    avatarSrc: "/images/avatars/alexandra.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
  {
    id: "linus",
    name: "Linus Torvalds",
    role: "Software Engineer",
    text: "FinTap streamlines financial transactions effortlessly, a real asset for a busy software engineer like me.",
    avatarSrc: "/images/avatars/linus.png",
    avatarWidth: 176,
    avatarHeight: 176,
  },
];

export const FOOTER_SOCIALS: SocialLinkItem[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/boburjon_mavlonov",
    iconSrc: "/svg/socials/instagram.svg",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/bakhtiyor.rasulov.7",
    iconSrc: "/svg/socials/facebook.svg",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/bob_mavlonov",
    iconSrc: "/svg/socials/x.svg",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "https://telegram.com/boburjon_mavlonov",
    iconSrc: "/svg/socials/telegram.svg",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/boburjon",
    iconSrc: "/svg/socials/linkedin.svg",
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
