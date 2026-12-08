// Auto-generated from verified Duseat content (zero raw HTML, zero placeholder copy)

export interface AboutStatItem {
  value: string;
  label: string;
}

export interface AboutCompanyDetails {
  platformName: string;
  operatorLegalName: string;
  tradeLicenseNumber: string;
  jurisdiction: string;
  registeredOffice: string;
  contactEmail: string;
  supportEmail: string;
  emiratesCovered: string[];
  stage: string;
}

export interface AboutMissionStory {
  headline: string;
  whyCreated: string;
  whatDuseatIs: string;
  whatDuseatIsNot: string;
  googlePlaySummary: string;
}

export interface AboutStoryMilestone {
  number: string;
  title: string;
  eyebrow: string;
  body: string;
  note?: string;
}

export interface AboutValueItem {
  title: string;
  description: string;
}

export interface AboutTestimonialItem {
  author: string;
  title: string;
  quote: string;
  source: string;
}

export interface AboutPageData {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  breadcrumb: string;
  keyStats: AboutStatItem[];
  companyDetails: AboutCompanyDetails;
  missionAndStory: AboutMissionStory;
  storyMilestones: AboutStoryMilestone[];
  coreValues: AboutValueItem[];
  fourPillars: AboutValueItem[];
  testimonials: AboutTestimonialItem[];
}

export interface KbContentBlock {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface KbTabItem {
  id: string;
  title: string;
  sectionTitle: string;
  sectionIndex: number;
  blocks: KbContentBlock[];
}

export interface KbSectionGroup {
  id: string;
  index: number;
  title: string;
  tabs: KbTabItem[];
}

export interface KbHubMeta {
  mode: "investor" | "agent";
  metaTitle: string;
  heroTitle: string;
  heroDescription: string;
  pageHeading: string;
  updatedDate: string;
  totalSections: number;
  totalTabs: number;
}

export type LegalTabId = "terms" | "privacy" | "cookies";

export interface LegalBlock {
  type: "paragraph" | "list" | "subheading";
  text?: string;
  items?: string[];
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalPolicyDoc {
  id: LegalTabId;
  tabLabel: string;
  documentLabel: string;
  title: string;
  lastUpdated: string;
  introParagraphs: string[];
  sections: LegalSection[];
}

export interface LegalCenterMeta {
  metaTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  breadcrumb: string;
  lastUpdated: string;
  operatorName: string;
  tradeLicenseNumber: string;
  registeredOffice: string;
  contactEmail: string;
}

export const ABOUT_DATA: AboutPageData = {
  "metaTitle": "About Duseat – Real Estate Platform Connecting Investors & Agents",
  "metaDescription": "Learn about Duseat, the UAE-focused real estate platform that connects global investors with verified local agents. Discover our mission, values, and how we simplify property investing in Dubai and the UAE.",
  "heroTitle": "About Duseat",
  "breadcrumb": "Home / About Us",
  "keyStats": [
    {
      "value": "10,000+",
      "label": "Global Investors"
    },
    {
      "value": "5 UAE",
      "label": "Emirates Covered"
    },
    {
      "value": "100%",
      "label": "RERA Vetted"
    },
    {
      "value": "#1411520",
      "label": "UAE Trade License"
    }
  ],
  "companyDetails": {
    "platformName": "Duseat (DuSeat)",
    "operatorLegalName": "Triplex Portal",
    "tradeLicenseNumber": "1411520",
    "jurisdiction": "United Arab Emirates",
    "registeredOffice": "Dubai, Meydan, District 11, United Arab Emirates",
    "contactEmail": "contact@duseat.com",
    "supportEmail": "info@triplexportal.com",
    "emiratesCovered": [
      "Dubai",
      "Abu Dhabi",
      "Sharjah",
      "Ajman",
      "Ras Al Khaimah"
    ],
    "stage": "Beta Version — active on iOS App Store and Google Play"
  },
  "missionAndStory": {
    "headline": "Reversing the Real Estate Search for Global Investors",
    "whyCreated": "Duseat was created to fix a major problem in international real estate investing: lack of transparency and control. Instead of investors chasing agents or browsing thousands of unverified listings, Duseat reverses the process. Investors explain what they want once, and verified UAE-based professionals compete to provide relevant solutions — reducing misinformation, pressure, and wasted time.",
    "whatDuseatIs": "Duseat is a technology and matchmaking platform owned and operated by Triplex Portal (UAE Trade License No. 1411520) that connects global property investors with verified UAE real estate agents across Dubai, Abu Dhabi, Sharjah, Ajman, and Ras Al Khaimah.",
    "whatDuseatIsNot": "Duseat is not a real estate broker, developer, or listing marketplace. It does not buy, sell, lease, develop, broker, or own real estate. It serves solely as an access, communication, and opportunity-matching platform designed to protect investors while keeping agents accountable.",
    "googlePlaySummary": "Duseat is a real estate platform connecting global investors with verified UAE real estate agents, consultants, and property opportunities across the United Arab Emirates. From Dubai to Abu Dhabi, Sharjah, Ras Al Khaimah, and beyond — Duseat helps investors find trusted experts, explore investment opportunities, and access real estate deals faster and smarter."
  },
  "storyMilestones": [
    {
      "number": "01",
      "title": "Why Duseat Exists",
      "eyebrow": "The Transparency Gap",
      "body": "Duseat was created to fix a major problem in international real estate investing: lack of transparency and control. Instead of investors chasing agents or browsing thousands of unverified listings, Duseat reverses the process. Investors explain what they want once, and verified UAE-based professionals compete to provide relevant solutions — reducing misinformation, pressure, and wasted time."
    },
    {
      "number": "02",
      "title": "Demand-First Architecture",
      "eyebrow": "How the Platform Works",
      "body": "Duseat is a technology and matchmaking platform owned and operated by Triplex Portal (UAE Trade License No. 1411520) that connects global property investors with verified UAE real estate agents across Dubai, Abu Dhabi, Sharjah, Ajman, and Ras Al Khaimah.",
      "note": "Duseat is not a real estate broker, developer, or listing marketplace. It does not buy, sell, lease, develop, broker, or own real estate. It serves solely as an access, communication, and opportunity-matching platform designed to protect investors while keeping agents accountable."
    },
    {
      "number": "03",
      "title": "Built for Global Trust",
      "eyebrow": "Across Five UAE Emirates",
      "body": "Duseat is a real estate platform connecting global investors with verified UAE real estate agents, consultants, and property opportunities across the United Arab Emirates. From Dubai to Abu Dhabi, Sharjah, Ras Al Khaimah, and beyond — Duseat helps investors find trusted experts, explore investment opportunities, and access real estate deals faster and smarter."
    }
  ],
  "coreValues": [
    {
      "title": "Transparency First",
      "description": "Structured offers with clear pricing, project details, ROI expectations, payment plans, and agent rationale — zero hidden pressure or vague listings."
    },
    {
      "title": "Verified UAE Experts",
      "description": "Agents are vetted via identity checks, RERA/broker credentials, activity records, specialization badges, response time, and closed deal history."
    },
    {
      "title": "Privacy & Zero Cold Calls",
      "description": "All communication stays inside the app. Agents cannot call, message, or WhatsApp an investor unless the investor accepts their offer first, and chats can be closed anytime."
    },
    {
      "title": "100% Free for Investors",
      "description": "Investors post unlimited requests, receive tailored offers, and shortlist opportunities at zero cost. Agents subscribe to access real, high-intent demand."
    },
    {
      "title": "Global Access, Local Execution",
      "description": "Purpose-built for cross-border buyers across 6 continents with in-app AI translation, DLD escrow guidance, remote purchase support, and Golden Visa pathways."
    }
  ],
  "fourPillars": [
    {
      "title": "Request-Driven Deal Matching",
      "description": "Post your exact budget, emirate, payment plan, and ROI goal once; verified agents compete with tailored offers."
    },
    {
      "title": "Off-Plan & Secondary Access",
      "description": "Explore upcoming UAE launches, ready properties, and below-market distress opportunities directly from vetted specialists."
    },
    {
      "title": "Cross-Border Investor Clarity",
      "description": "Country-specific investment guides across 65 markets covering DLD escrow protection, zero income tax, and residency visas."
    },
    {
      "title": "Performance-Based Agent Growth",
      "description": "Quality-first leads for RERA-licensed UAE professionals without cold calling, backed by ratings and DuSeat Club tiers."
    }
  ],
  "testimonials": [
    {
      "author": "Omar Khalid",
      "title": "Smart Investments with DuSeat",
      "quote": "DuSeat made my property investment journey in Dubai very smooth — transparent, secure, and stress-free.",
      "source": "duseat.com"
    },
    {
      "author": "Mohamed Youssef",
      "title": "Trusted Agents, Real Value",
      "quote": "I love how DuSeat connects me directly with trusted agents. It saved me time and gave me peace of mind.",
      "source": "duseat.com"
    },
    {
      "author": "Khalifa Al Mansoori",
      "title": "Smart Insights, Big Returns",
      "quote": "DuSeat gave me great insights into the UAE real estate market — I was able to make profitable decisions.",
      "source": "duseat.com"
    },
    {
      "author": "Nizasou",
      "title": "Highly recommended",
      "quote": "I had a great experience with DuSeat. The platform is easy to use, professional, and makes the process much more convenient. The team was responsive, helpful, and made sure everything was clear throughout the process.",
      "source": "UAE App Store"
    },
    {
      "author": "Othman Chamit",
      "title": "Awesome Real estate investing",
      "quote": "A great application that is easy to use for all categories, especially real estate investors, I recommend working with it.",
      "source": "UAE App Store"
    }
  ]
};

export const INVESTOR_KB_META: KbHubMeta = {
  "mode": "investor",
  "metaTitle": "Investor Knowledge Base – UAE Real Estate Investment Guides | Duseat",
  "heroTitle": "Investor Knowledge Base",
  "heroDescription": "Explore comprehensive guides and expert tips on investing in UAE real estate. The Duseat Investor Knowledge Base helps global investors understand market trends, processes, and strategies for successful property investment.",
  "pageHeading": "UAE Real Estate Investment Guides and Market Insights",
  "updatedDate": "2026-01-07",
  "totalSections": 10,
  "totalTabs": 17
};

export const INVESTOR_KB_SECTIONS: KbSectionGroup[] = [
  {
    "id": "section-1-getting-started",
    "index": 1,
    "title": "Getting Started",
    "tabs": [
      {
        "id": "s1-understanding-duseat",
        "title": "Understanding Duseat",
        "sectionTitle": "Getting Started",
        "sectionIndex": 1,
        "blocks": [
          {
            "heading": "What is Duseat and why was it created?",
            "paragraphs": [
              "Duseat was created to fix a major problem in international real estate investing: lack of transparency and control. Instead of investors chasing agents, Duseat reverses the process. Investors explain what they want once, and verified UAE-based professionals compete to provide relevant solutions. This reduces misinformation, pressure, and wasted time."
            ]
          },
          {
            "heading": "Is Duseat a real estate broker or marketplace?",
            "paragraphs": [
              "No. Duseat does not sell properties, list units, or represent developers. It is an access and matchmaking platform designed to protect investors while keeping agents accountable."
            ]
          }
        ]
      },
      {
        "id": "s1-duseat-for-investors",
        "title": "Duseat for investors",
        "sectionTitle": "Getting Started",
        "sectionIndex": 1,
        "blocks": [
          {
            "heading": "Who can use Duseat as an investor?",
            "paragraphs": [
              "Any individual or entity interested in investing in UAE real estate can use Duseat. There are no nationality, residency, or minimum investment restrictions imposed by the platform."
            ]
          },
          {
            "heading": "Is Duseat free for investors?",
            "paragraphs": [
              "Yes. Investors use Duseat completely free. There are no commissions, subscription fees, or hidden charges."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-2-real-estate-ownership-in-the-uae",
    "index": 2,
    "title": "Real Estate Ownership in the UAE",
    "tabs": [
      {
        "id": "s2-legal-ownership-rights",
        "title": "Legal Ownership & Rights",
        "sectionTitle": "Real Estate Ownership in the UAE",
        "sectionIndex": 2,
        "blocks": [
          {
            "heading": "Can foreigners legally own property in the UAE?",
            "paragraphs": [
              "Yes. Foreign investors can own freehold property in designated areas across Dubai and other emirates. Ownership is registered with official land departments and grants full legal rights."
            ]
          },
          {
            "heading": "What does freehold ownership mean?",
            "paragraphs": [
              "Freehold ownership means the investor owns the property outright, including the right to sell, lease, inherit, or transfer ownership without time limits."
            ]
          }
        ]
      },
      {
        "id": "s2-dubai-land-department-dld",
        "title": "Dubai Land Department (DLD)",
        "sectionTitle": "Real Estate Ownership in the UAE",
        "sectionIndex": 2,
        "blocks": [
          {
            "heading": "What is the Dubai Land Department (DLD)?",
            "paragraphs": [
              "The DLD is the government authority responsible for regulating real estate ownership, registration, and transactions in Dubai. It ensures transparency and protects buyer rights."
            ]
          },
          {
            "heading": "Why is DLD registration important?",
            "paragraphs": [
              "Without DLD registration, ownership is not legally recognized. Registration ensures the property is officially recorded and protected by law."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-3-buying-process-transaction-flow",
    "index": 3,
    "title": "Buying Process & Transaction Flow",
    "tabs": [
      {
        "id": "s3-property-purchase-process",
        "title": "Property Purchase Process",
        "sectionTitle": "Buying Process & Transaction Flow",
        "sectionIndex": 3,
        "blocks": [
          {
            "heading": "What are the main steps to buy property in Dubai?",
            "paragraphs": [
              "The process typically includes selecting a property, signing a sale agreement, making payments through regulated channels, and registering ownership with the land department."
            ]
          },
          {
            "heading": "Do I need to be physically present to buy property?",
            "paragraphs": [
              "No. Many investors complete purchases remotely using power of attorney and digital documentation."
            ]
          }
        ]
      },
      {
        "id": "s3-role-of-agents-and-developers",
        "title": "Role of Agents and Developers",
        "sectionTitle": "Buying Process & Transaction Flow",
        "sectionIndex": 3,
        "blocks": [
          {
            "heading": "What is the role of a real estate agent in Dubai?",
            "paragraphs": [
              "Agents act as intermediaries between investors and sellers or developers. Licensed agents must follow RERA regulations and ethical standards."
            ]
          },
          {
            "heading": "What is the difference between buying from a developer and from the secondary market?",
            "paragraphs": [
              "Developers sell new or off-plan properties, often with payment plans. The secondary market involves ready properties owned by individuals."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-4-payments-escrow-banking",
    "index": 4,
    "title": "Payments, Escrow & Banking",
    "tabs": [
      {
        "id": "s4-payment-methods",
        "title": "Payment Methods",
        "sectionTitle": "Payments, Escrow & Banking",
        "sectionIndex": 4,
        "blocks": [
          {
            "heading": "How do investors usually pay for property in Dubai?",
            "paragraphs": [
              "Payments are typically made via bank transfers, manager’s cheques, or approved escrow accounts depending on the property type."
            ]
          },
          {
            "heading": "Can I pay from outside the UAE?",
            "paragraphs": [
              "Yes. International transfers are common and legally accepted."
            ]
          }
        ]
      },
      {
        "id": "s4-escrow-accounts-explained",
        "title": "Escrow Accounts Explained",
        "sectionTitle": "Payments, Escrow & Banking",
        "sectionIndex": 4,
        "blocks": [
          {
            "heading": "What is an escrow account and why is it required?",
            "paragraphs": [
              "Escrow accounts hold investor funds for off-plan properties and release them to developers only as construction milestones are completed. This protects buyers from misuse of funds."
            ]
          },
          {
            "heading": "Are escrow accounts regulated?",
            "paragraphs": [
              "Yes. Escrow accounts are strictly regulated by UAE authorities."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-5-costs-fees-taxes",
    "index": 5,
    "title": "Costs, Fees & Taxes",
    "tabs": [
      {
        "id": "s5-buying-costs",
        "title": "Buying Costs",
        "sectionTitle": "Costs, Fees & Taxes",
        "sectionIndex": 5,
        "blocks": [
          {
            "heading": "What fees should I expect when buying property?",
            "paragraphs": [
              "Common costs include DLD registration fees, trustee fees, and possible agent commissions."
            ]
          },
          {
            "heading": "Are there annual property taxes?",
            "paragraphs": [
              "No. Dubai does not charge annual property taxes."
            ]
          }
        ]
      },
      {
        "id": "s5-taxes-returns",
        "title": "Taxes & Returns",
        "sectionTitle": "Costs, Fees & Taxes",
        "sectionIndex": 5,
        "blocks": [
          {
            "heading": "Is rental income taxed in Dubai?",
            "paragraphs": [
              "No personal income tax applies to rental income in Dubai."
            ]
          },
          {
            "heading": "Is there capital gains tax when selling?",
            "paragraphs": [
              "No capital gains tax is imposed at the emirate level."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-6-investment-strategy-risk",
    "index": 6,
    "title": "Investment Strategy & Risk",
    "tabs": [
      {
        "id": "s6-roi-returns",
        "title": "ROI & Returns",
        "sectionTitle": "Investment Strategy & Risk",
        "sectionIndex": 6,
        "blocks": [
          {
            "heading": "What kind of returns can investors expect in Dubai?",
            "paragraphs": [
              "Returns vary based on location, property type, and market conditions. Dubai is known for competitive rental yields compared to many global cities."
            ]
          },
          {
            "heading": "What is more important: ROI or capital appreciation?",
            "paragraphs": [
              "This depends on investor goals. Income-focused investors prioritize ROI, while long-term investors may focus on appreciation."
            ]
          }
        ]
      },
      {
        "id": "s6-risk-management",
        "title": "Risk Management",
        "sectionTitle": "Investment Strategy & Risk",
        "sectionIndex": 6,
        "blocks": [
          {
            "heading": "What are the main risks of investing in Dubai real estate?",
            "paragraphs": [
              "Risks include market cycles, overpaying, poor property management, and working with unqualified intermediaries."
            ]
          },
          {
            "heading": "How can investors reduce these risks?",
            "paragraphs": [
              "By using verified agents, understanding fees, avoiding unrealistic promises, and investing based on data rather than hype."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-7-international-restricted-banking-investors",
    "index": 7,
    "title": "International & Restricted-Banking Investors",
    "tabs": [
      {
        "id": "s7-cross-border-investing",
        "title": "Cross-Border Investing",
        "sectionTitle": "International & Restricted-Banking Investors",
        "sectionIndex": 7,
        "blocks": [
          {
            "heading": "Can international investors invest without UAE residency?",
            "paragraphs": [
              "Yes. Residency is not required for property ownership."
            ]
          },
          {
            "heading": "Is the UAE safe for foreign capital?",
            "paragraphs": [
              "The UAE has a strong legal system, stable currency peg, and investor-friendly regulations."
            ]
          }
        ]
      },
      {
        "id": "s7-restricted-banking-situations",
        "title": "Restricted Banking Situations",
        "sectionTitle": "International & Restricted-Banking Investors",
        "sectionIndex": 7,
        "blocks": [
          {
            "heading": "What if my country has banking restrictions?",
            "paragraphs": [
              "Investors from restricted-banking environments can still invest legally through structured, compliant methods with professional guidance."
            ]
          },
          {
            "heading": "Does Duseat help with banking solutions?",
            "paragraphs": [
              "Duseat connects investors with agents experienced in cross-border structuring but does not handle funds."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-8-visas-residency-long-term-planning",
    "index": 8,
    "title": "Visas, Residency & Long-Term Planning",
    "tabs": [
      {
        "id": "s8-investor-golden-visa",
        "title": "Investor & Golden Visa",
        "sectionTitle": "Visas, Residency & Long-Term Planning",
        "sectionIndex": 8,
        "blocks": [
          {
            "heading": "Can property ownership help me get UAE residency?",
            "paragraphs": [
              "Yes. Certain investments qualify investors for long-term residency options, including the Golden Visa."
            ]
          },
          {
            "heading": "Is residency mandatory?",
            "paragraphs": [
              "No. It is optional and separate from ownership."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-9-safety-lifestyle-market-stability",
    "index": 9,
    "title": "Safety, Lifestyle & Market Stability",
    "tabs": [
      {
        "id": "s9-living-and-investing-in-dubai",
        "title": "Living and Investing in Dubai",
        "sectionTitle": "Safety, Lifestyle & Market Stability",
        "sectionIndex": 9,
        "blocks": [
          {
            "heading": "Why do investors trust Dubai long term?",
            "paragraphs": [
              "Dubai offers political stability, high safety standards, strong infrastructure, and a globally connected economy."
            ]
          },
          {
            "heading": "Is Dubai suitable for family relocation?",
            "paragraphs": [
              "Yes. Many investors relocate families due to education, healthcare, and quality of life."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "section-10-common-investor-concerns",
    "index": 10,
    "title": "Common Investor Concerns",
    "tabs": [
      {
        "id": "s10-trust-transparency",
        "title": "Trust & Transparency",
        "sectionTitle": "Common Investor Concerns",
        "sectionIndex": 10,
        "blocks": [
          {
            "heading": "How do I avoid scams or misleading offers?",
            "paragraphs": [
              "By working only with licensed agents, verifying projects, and avoiding deals that promise guaranteed returns."
            ]
          },
          {
            "heading": "Why does Duseat reduce risk compared to open platforms?",
            "paragraphs": [
              "Because it removes unsolicited outreach, enforces verification, and keeps investors in control."
            ]
          }
        ]
      }
    ]
  }
];

export const AGENT_KB_META: KbHubMeta = {
  "mode": "agent",
  "metaTitle": "Agent Knowledge Base – UAE Real Estate Agent Hub | Duseat",
  "heroTitle": "Agent Knowledge Base",
  "heroDescription": "Complete onboarding, offer submission, compliance, RERA verification, ranking, DuSeat Club, and subscription guide for UAE real estate professionals on Duseat.",
  "pageHeading": "UAE Real Estate Investment Guides and Market Insights",
  "updatedDate": "2026-01-14",
  "totalSections": 1,
  "totalTabs": 7
};

export const AGENT_KB_TABS: KbTabItem[] = [
  {
    "id": "agent-1-understanding-duseat",
    "title": "Understanding Duseat",
    "sectionTitle": "Getting Started",
    "sectionIndex": 1,
    "blocks": [
      {
        "paragraphs": [
          "This Knowledge Base is designed to help real estate agents succeed on DuSeat by understanding how the platform works, how investors think, how to submit winning offers, and how to stay compliant with UAE regulations while increasing visibility and deal closures."
        ]
      },
      {
        "heading": "What is DuSeat and how does it work for agents?",
        "paragraphs": [
          "DuSeat is a request-driven real estate platform where investors publish verified investment needs, and agents respond with tailored offers. Unlike traditional portals, agents cannot cold-contact investors. Visibility is earned through relevance, quality, and performance, not volume or spam."
        ]
      },
      {
        "heading": "Who can join DuSeat as an agent?",
        "paragraphs": [
          "Any licensed UAE real estate professional or brokerage operating under RERA regulations can join DuSeat. All agents must complete profile verification before submitting offers to ensure investor trust and platform integrity."
        ]
      },
      {
        "heading": "How are investor requests structured?",
        "paragraphs": [
          "Each request includes budget range, preferred emirate, property type, investment goal, timeline, and sometimes payment method. These details help agents decide whether they are a good match before submitting an offer."
        ]
      },
      {
        "heading": "Is DuSeat free for agents?",
        "paragraphs": [
          "DuSeat offers a free plan with limited monthly offers, designed to let agents test the platform and access real investor demand. Paid plans unlock higher offer limits, increased visibility, analytics, and ranking advantages."
        ]
      }
    ]
  },
  {
    "id": "agent-2-submitting-offers",
    "title": "Submitting Offers",
    "sectionTitle": "Getting Started",
    "sectionIndex": 2,
    "blocks": [
      {
        "heading": "How do I submit a high-quality offer on DuSeat?",
        "paragraphs": [
          "A strong offer directly answers the investor’s request. It should explain why the property fits their goal, include pricing transparency, expected ROI or use case, payment plan details, and a clear next step. Generic listings significantly reduce selection chances."
        ]
      },
      {
        "heading": "What do investors look for in offers?",
        "paragraphs": [
          "Investors prioritize relevance, clarity, honesty, and expertise. Offers that explain why a property works — not just what it is — perform far better than brochure-style responses."
        ]
      },
      {
        "heading": "How important is personalization?",
        "paragraphs": [
          "Personalization is critical. DuSeat’s system tracks relevance signals. Offers that clearly reference the investor’s budget, timeline, and objective rank higher and are more likely to be accepted."
        ]
      },
      {
        "heading": "What mistakes reduce offer selection?",
        "paragraphs": [
          "Common mistakes include ignoring the stated budget, sending off-topic projects, overselling ROI, copying and pasting messages, or submitting offers without explaining risks. These actions negatively affect agent performance metrics."
        ]
      },
      {
        "heading": "Why do irrelevant offers hurt my ranking?",
        "paragraphs": [
          "DuSeat protects investors from spam. Submitting irrelevant offers reduces your visibility score and may limit future exposure to high-quality requests."
        ]
      }
    ]
  },
  {
    "id": "agent-3-chat-communication-rules",
    "title": "Chat & Communication Rules",
    "sectionTitle": "Getting Started",
    "sectionIndex": 3,
    "blocks": [
      {
        "heading": "When does chat open with an investor?",
        "paragraphs": [
          "Chat opens only after an investor accepts your offer. This ensures conversations are intentional and prevents unwanted solicitation."
        ]
      },
      {
        "heading": "Why are cold calls and messages not allowed?",
        "paragraphs": [
          "DuSeat is designed to eliminate pressure selling. Preventing unsolicited contact builds trust and ensures investors engage only with agents they choose."
        ]
      },
      {
        "heading": "What are the professional communication standards?",
        "paragraphs": [
          "Agents are expected to communicate respectfully, transparently, and professionally. Misrepresentation, aggressive sales tactics, or misinformation violate platform policy."
        ]
      },
      {
        "heading": "What happens if an investor closes the chat?",
        "paragraphs": [
          "Once a chat is closed, communication ends permanently. Agents should respect investor decisions and focus on improving future offers."
        ]
      },
      {
        "heading": "What response time is expected?",
        "paragraphs": [
          "Fast responses improve trust and ranking. Agents who consistently respond quickly are favored by the system and investors alike."
        ]
      }
    ]
  },
  {
    "id": "agent-4-ranking-reputation-duseat-club",
    "title": "Ranking, Reputation & DuSeat Club",
    "sectionTitle": "Getting Started",
    "sectionIndex": 4,
    "blocks": [
      {
        "heading": "What is DuSeat Club?",
        "paragraphs": [
          "DuSeat Club is a performance-based recognition system for top-quality agents. Membership increases visibility, trust, and access to premium investor traffic."
        ]
      },
      {
        "heading": "How are agent rankings calculated?",
        "paragraphs": [
          "Rankings consider offer relevance, investor acceptance rate, response time, completed verified deals, and feedback quality — not just activity volume."
        ]
      },
      {
        "heading": "How can I increase my visibility?",
        "paragraphs": [
          "Focus on relevance over quantity, respond quickly, submit fewer but better offers, and close deals ethically. Consistency is rewarded over time."
        ]
      },
      {
        "heading": "How important are ratings and feedback?",
        "paragraphs": [
          "Investor feedback directly impacts ranking and future request access. High ratings signal trust and professionalism to both the platform and new investors."
        ]
      },
      {
        "heading": "Do verified deals matter?",
        "paragraphs": [
          "Yes. Verified deals strongly improve profile credibility and long-term ranking, signaling real transaction success rather than marketing claims."
        ]
      }
    ]
  },
  {
    "id": "agent-5-compliance-professional-conduct",
    "title": "Compliance & Professional Conduct",
    "sectionTitle": "Getting Started",
    "sectionIndex": 5,
    "blocks": [
      {
        "heading": "What are RERA expectations on DuSeat?",
        "paragraphs": [
          "Agents must operate within UAE real estate laws, accurately represent properties, disclose fees, and respect investor rights in line with RERA regulations."
        ]
      },
      {
        "heading": "What ethical guidelines must agents follow?",
        "paragraphs": [
          "Agents must avoid misleading ROI claims, hidden costs, or pressure tactics. Transparency and education are core to DuSeat’s operating philosophy."
        ]
      },
      {
        "heading": "What counts as spam or abuse?",
        "paragraphs": [
          "Repeated irrelevant offers, copied messages, false information, or attempts to bypass platform rules are considered abuse."
        ]
      },
      {
        "heading": "Can my account be suspended?",
        "paragraphs": [
          "Yes. Repeated violations, investor complaints, or regulatory breaches may result in suspension or permanent removal from DuSeat."
        ]
      }
    ]
  },
  {
    "id": "agent-6-growth-performance-tools",
    "title": "Growth & Performance Tools",
    "sectionTitle": "Getting Started",
    "sectionIndex": 6,
    "blocks": [
      {
        "heading": "How can I get more high-quality requests?",
        "paragraphs": [
          "High-quality requests are earned through strong performance metrics. Agents who consistently deliver value gain priority exposure."
        ]
      },
      {
        "heading": "How do I target the right investors?",
        "paragraphs": [
          "Review each request carefully. Only respond when your inventory and expertise genuinely match the investor’s objective."
        ]
      },
      {
        "heading": "What is investor intent and why does it matter?",
        "paragraphs": [
          "Intent reflects how ready an investor is to move forward. Understanding timelines, payment readiness, and goals helps agents prioritize effort effectively."
        ]
      },
      {
        "heading": "How can analytics improve my conversion rate?",
        "paragraphs": [
          "Analytics reveal which offers perform best, where investors disengage, and how response speed impacts success. Data-driven agents consistently outperform others."
        ]
      }
    ]
  },
  {
    "id": "agent-7-legal-payments-platform-policies",
    "title": "Legal, Payments & Platform Policies",
    "sectionTitle": "Getting Started",
    "sectionIndex": 7,
    "blocks": [
      {
        "heading": "How are commissions handled on DuSeat?",
        "paragraphs": [
          "Commissions follow standard UAE real estate practices and are agreed directly between agent and investor, outside the platform."
        ]
      },
      {
        "heading": "Does DuSeat handle payments or escrow?",
        "paragraphs": [
          "DuSeat does not hold funds. Payments, escrow, and transfers are handled through licensed UAE banks and approved escrow accounts under DLD regulations."
        ]
      },
      {
        "heading": "Are subscription fees refundable?",
        "paragraphs": [
          "Subscription terms, refunds, and cancellations are governed by DuSeat’s official policy, available in the legal section."
        ]
      }
    ]
  }
];

export const LEGAL_META: LegalCenterMeta = {
  "metaTitle": "Privacy Policy – Duseat UAE Real Estate Platform",
  "heroTitle": "Legal & Policies",
  "heroSubtitle": "We believe in transparency. Everything you need to know about our terms of service, privacy policies, and how we protect your data is right here.",
  "breadcrumb": "Home / Legal Center",
  "lastUpdated": "December 10, 2025",
  "operatorName": "Triplex Portal",
  "tradeLicenseNumber": "1411520",
  "registeredOffice": "Dubai, Meydan, District 11, United Arab Emirates",
  "contactEmail": "contact@duseat.com"
};

export const LEGAL_POLICIES: Record<LegalTabId, LegalPolicyDoc> = {
  "terms": {
    "id": "terms",
    "tabLabel": "Terms & Conditions",
    "documentLabel": "DuSeat Platform Document",
    "title": "Terms & Conditions",
    "lastUpdated": "December 10, 2025",
    "introParagraphs": [
      "Welcome to Duseat.",
      "These Terms of Use (“Terms”) govern your access to and use of the Duseat mobile application, website, and related services (collectively, the “Platform”), owned and operated by Triplex Portal, a company registered in the United Arab Emirates under Trade License No. 1411520, with its registered office located in Dubai, Meydan, District 11, United Arab Emirates.",
      "By creating an account, accessing, or using Duseat, you agree to be legally bound by these Terms. If you do not agree with these Terms, you must not access or use the Platform."
    ],
    "sections": [
      {
        "id": "terms-1-about-duseat",
        "number": "1",
        "title": "About Duseat",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat is a technology platform that connects investors with real estate professionals by allowing investors to publish property requests and enabling agents to submit offers based on those requests."
          },
          {
            "type": "paragraph",
            "text": "Duseat does not buy, sell, lease, develop, broker, or own real estate."
          },
          {
            "type": "paragraph",
            "text": "The Platform serves solely as a digital marketplace for communication and opportunity matching between users."
          },
          {
            "type": "paragraph",
            "text": "Duseat does not guarantee that any request will receive offers, that any offer will result in a transaction, or that any transaction will be completed successfully."
          }
        ]
      },
      {
        "id": "terms-2-eligibility",
        "number": "2",
        "title": "Eligibility",
        "blocks": [
          {
            "type": "paragraph",
            "text": "You may use Duseat only if:"
          },
          {
            "type": "list",
            "items": [
              "You are at least eighteen (18) years of age.",
              "You have the legal capacity to enter into binding agreements.",
              "Your use of the Platform complies with all applicable laws and regulations in your country.",
              "You are not prohibited from using the Platform under any applicable law."
            ]
          },
          {
            "type": "paragraph",
            "text": "By using Duseat, you represent and warrant that you satisfy these requirements."
          }
        ]
      },
      {
        "id": "terms-3-account-registration",
        "number": "3",
        "title": "Account Registration",
        "blocks": [
          {
            "type": "paragraph",
            "text": "To access the Platform, you must create an account using a valid email address. You agree to:"
          },
          {
            "type": "list",
            "items": [
              "Provide accurate, current, and complete information.",
              "Keep your account information updated.",
              "Maintain the confidentiality of your login credentials.",
              "Be responsible for all activities conducted under your account."
            ]
          },
          {
            "type": "paragraph",
            "text": "You must immediately notify Duseat if you believe your account has been accessed without authorization."
          },
          {
            "type": "paragraph",
            "text": "Each user may maintain only one personal account unless expressly approved by Duseat. We reserve the right to suspend or terminate duplicate, misleading, or fraudulent accounts."
          }
        ]
      },
      {
        "id": "terms-4-types-of-users",
        "number": "4",
        "title": "Types of Users",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The Platform currently supports two primary user types."
          },
          {
            "type": "subheading",
            "text": "Investors"
          },
          {
            "type": "list",
            "items": [
              "Register free of charge.",
              "Publish investment requests.",
              "Review offers submitted by agents.",
              "Accept or reject offers.",
              "Communicate through in-app chat.",
              "Close completed deals.",
              "Rate and review agents."
            ]
          },
          {
            "type": "paragraph",
            "text": "Investors are responsible for ensuring that all published requests are truthful and accurate."
          },
          {
            "type": "subheading",
            "text": "Real Estate Agents"
          },
          {
            "type": "list",
            "items": [
              "Register on the Platform.",
              "Use Free plan or paid plans.",
              "Browse investor requests.",
              "Submit offers.",
              "Upgrade subscription anytime.",
              "Receive ratings and reviews.",
              "Build a professional profile."
            ]
          },
          {
            "type": "paragraph",
            "text": "Submitting offers does not guarantee that an investor will respond or accept an offer."
          }
        ]
      },
      {
        "id": "terms-5-platform-services",
        "number": "5",
        "title": "Platform Services",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat provides technology tools designed to facilitate communication between investors and agents. Services may include:"
          },
          {
            "type": "list",
            "items": [
              "Request publishing",
              "Offer submission",
              "Messaging",
              "Agent profiles",
              "Ratings and reviews",
              "Subscription management",
              "Notifications",
              "Account management",
              "Deal tracking"
            ]
          },
          {
            "type": "paragraph",
            "text": "Duseat may modify, improve, suspend, or discontinue any feature without prior notice."
          }
        ]
      },
      {
        "id": "terms-6-deal-process",
        "number": "6",
        "title": "Deal Process",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The standard transaction flow on Duseat is as follows:"
          },
          {
            "type": "list",
            "items": [
              "An investor publishes a request.",
              "Agents submit offers.",
              "The investor reviews available offers.",
              "The investor accepts one offer.",
              "A private chat becomes available between the investor and the selected agent.",
              "The investor and agent continue discussions outside or within the Platform as appropriate.",
              "Once the transaction is completed, the investor may mark the deal as closed and submit a rating and review."
            ]
          },
          {
            "type": "paragraph",
            "text": "The investor has sole authority to close the deal through the Platform."
          }
        ]
      },
      {
        "id": "terms-7-agent-verification",
        "number": "7",
        "title": "Agent Verification",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat may request professional verification from agents, including but not limited to:"
          },
          {
            "type": "list",
            "items": [
              "Real estate licenses",
              "Company information",
              "Identification documents",
              "Employment verification",
              "Other supporting docs"
            ]
          },
          {
            "type": "paragraph",
            "text": "Verification helps improve trust and transparency on the Platform. However, verification is not mandatory for submitting offers unless Duseat determines otherwise."
          },
          {
            "type": "paragraph",
            "text": "Duseat reserves the right to request verification at any time and may restrict certain features until verification has been completed."
          }
        ]
      },
      {
        "id": "terms-8-user-responsibilities",
        "number": "8",
        "title": "User Responsibilities",
        "blocks": [
          {
            "type": "paragraph",
            "text": "All users agree to:"
          },
          {
            "type": "list",
            "items": [
              "Use the Platform honestly and lawfully.",
              "Provide accurate information.",
              "Respect other users.",
              "Avoid abusive, threatening, discriminatory, or offensive conduct.",
              "Refrain from misleading other users.",
              "Maintain the security of their account.",
              "Comply with all applicable laws."
            ]
          },
          {
            "type": "paragraph",
            "text": "Users remain solely responsible for their own decisions, communications, negotiations, contracts, and transactions."
          }
        ]
      },
      {
        "id": "terms-9-prohibited-activities",
        "number": "9",
        "title": "Prohibited Activities",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Users may not:"
          },
          {
            "type": "list",
            "items": [
              "Publish false requests.",
              "Submit fraudulent offers.",
              "Impersonate another person or company.",
              "Use fake identities.",
              "Upload unlawful or misleading content.",
              "Harass other users.",
              "Send spam.",
              "Attempt to hack, reverse engineer, or disrupt the Platform.",
              "Circumvent subscription restrictions.",
              "Interfere with Platform security.",
              "Use automated bots without written permission.",
              "Collect personal information from other users without authorization.",
              "Violate any applicable laws while using Duseat."
            ]
          },
          {
            "type": "paragraph",
            "text": "Violation of these Terms may result in immediate suspension or permanent termination of your account."
          }
        ]
      },
      {
        "id": "terms-10-nature-of-the-platform",
        "number": "10",
        "title": "Nature of the Platform",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat is solely a technology platform."
          },
          {
            "type": "paragraph",
            "text": "Duseat is not:"
          },
          {
            "type": "list",
            "items": [
              "A real estate brokerage",
              "A real estate agency",
              "A property developer",
              "A financial advisor",
              "An investment advisor",
              "A legal advisor",
              "A party to agreements between users"
            ]
          },
          {
            "type": "paragraph",
            "text": "Duseat does not participate in negotiations, pricing, commissions, contracts, payments between users, or property transfers."
          },
          {
            "type": "paragraph",
            "text": "All agreements are made solely between investors and agents. Duseat receives no commission from transactions completed through the Platform."
          }
        ]
      },
      {
        "id": "terms-11-subscription-plans",
        "number": "11",
        "title": "Subscription Plans",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat offers both free and paid subscription plans for real estate agents. Investors may use the Platform free of charge."
          },
          {
            "type": "paragraph",
            "text": "💡Users who choose annual billing receive a 20% discount compared to the equivalent monthly pricing."
          },
          {
            "type": "paragraph",
            "text": "Duseat reserves the right to introduce new subscription plans, modify existing features, or change pricing at any time. Any pricing changes will not affect the remainder of an active subscription period and will apply only upon the next renewal or new purchase."
          }
        ]
      },
      {
        "id": "terms-12-17-billing-subscriptions",
        "number": "12-17",
        "title": "Billing & Subscriptions",
        "blocks": [
          {
            "type": "subheading",
            "text": "12. Subscription Billing"
          },
          {
            "type": "paragraph",
            "text": "Subscriptions may be purchased through Apple App Store, Google Play, or Stripe. Payments are processed securely. Duseat does not store complete payment card information."
          },
          {
            "type": "subheading",
            "text": "13. Automatic Renewal"
          },
          {
            "type": "paragraph",
            "text": "Paid subscriptions automatically renew unless cancelled before the renewal date. Cancelling automatic renewal prevents future charges but does not refund the current subscription period."
          },
          {
            "type": "subheading",
            "text": "14. Free Plan"
          },
          {
            "type": "paragraph",
            "text": "The Free Plan provides limited access. Feature availability may change over time as Duseat introduces improvements. Duseat reserves the right to modify Free Plan functionality."
          },
          {
            "type": "subheading",
            "text": "15. Upgrading/Downgrading"
          },
          {
            "type": "paragraph",
            "text": "Agents may upgrade anytime. If you downgrade, the downgrade will generally become effective at the end of your current billing cycle. Premium features may become unavailable."
          },
          {
            "type": "subheading",
            "text": "16. Refund Policy & 17. Taxes"
          },
          {
            "type": "paragraph",
            "text": "To request a refund, email support@duseat.com with your email, subscription details, and reason. Refund requests are reviewed individually based on circumstances and payment provider policies (e.g., Apple, Google)."
          },
          {
            "type": "paragraph",
            "text": "Users are responsible for any taxes or fees applicable in their jurisdiction. Prices may include or exclude taxes depending on local requirements."
          }
        ]
      },
      {
        "id": "terms-18-24-content-conduct",
        "number": "18-24",
        "title": "Content & Conduct",
        "blocks": [
          {
            "type": "subheading",
            "text": "18. User Content & 19. Standards"
          },
          {
            "type": "paragraph",
            "text": "Users retain ownership of content they submit. By submitting, you grant Triplex Portal a non-exclusive license to host, display, and use it to operate the Platform. All content must be accurate, truthful, lawful, and respectful. Do not upload illegal, deceptive, abusive, or harmful material."
          },
          {
            "type": "subheading",
            "text": "20. Monitoring & 21. Communications"
          },
          {
            "type": "paragraph",
            "text": "Duseat may review or remove content that violates Terms without notice. Once an investor accepts an offer, users can chat privately. Users must communicate professionally. Duseat is not responsible for statements, promises, or payments made between users."
          },
          {
            "type": "subheading",
            "text": "22. Ratings, 23. Conduct & 24. Suspension"
          },
          {
            "type": "paragraph",
            "text": "Investors can rate agents after closed deals. Fake reviews or manipulation are prohibited. Prohibited conduct includes creating multiple fake accounts, spamming, and scraping data. Duseat reserves the right to suspend or terminate accounts for violations."
          }
        ]
      },
      {
        "id": "terms-39-53-general-provisions",
        "number": "39-53",
        "title": "General Provisions",
        "blocks": [
          {
            "type": "subheading",
            "text": "Privacy & Data"
          },
          {
            "type": "paragraph",
            "text": "Governed by the Duseat Privacy Policy. We protect data using reasonable measures in accordance with UAE laws and GDPR where applicable."
          },
          {
            "type": "subheading",
            "text": "Changes to Platform & Terms"
          },
          {
            "type": "paragraph",
            "text": "We may improve features or revise Terms. Continued use implies acceptance of updated Terms."
          },
          {
            "type": "subheading",
            "text": "Account Deletion & Termination"
          },
          {
            "type": "paragraph",
            "text": "Users may delete accounts. Some data is retained for legal/security reasons. We may terminate accounts for violations."
          },
          {
            "type": "subheading",
            "text": "Governing Law & Disputes"
          },
          {
            "type": "paragraph",
            "text": "Governed by UAE law. Disputes to be resolved amicably first, then via UAE courts."
          }
        ]
      },
      {
        "id": "terms-54-contact-information",
        "number": "54",
        "title": "Contact Information",
        "blocks": [
          {
            "type": "subheading",
            "text": "Company"
          },
          {
            "type": "paragraph",
            "text": "Triplex Portal Trade License No.: 1411520 Dubai, Meydan, District 11 United Arab Emirates"
          },
          {
            "type": "subheading",
            "text": "Support"
          },
          {
            "type": "paragraph",
            "text": "support@duseat.com"
          },
          {
            "type": "subheading",
            "text": "Development"
          },
          {
            "type": "paragraph",
            "text": "dev@triplexportal.com"
          },
          {
            "type": "subheading",
            "text": "Website"
          },
          {
            "type": "paragraph",
            "text": "www.duseat.com"
          }
        ]
      },
      {
        "id": "terms-55-acceptance-of-these-terms",
        "number": "55",
        "title": "Acceptance of These Terms",
        "blocks": [
          {
            "type": "paragraph",
            "text": "By creating an account, accessing, or using Duseat, you acknowledge that you have read, understood, and agree to be legally bound by these Terms of Use. If you do not agree to these Terms, you must not use the Platform."
          }
        ]
      }
    ]
  },
  "privacy": {
    "id": "privacy",
    "tabLabel": "Privacy Policy",
    "documentLabel": "DuSeat Platform Document",
    "title": "Privacy Policy",
    "lastUpdated": "December 10, 2025",
    "introParagraphs": [
      "Welcome to Duseat.",
      "Duseat (“Duseat”, “we”, “our”, or “us”) is owned and operated by Triplex Portal, a company registered in the United Arab Emirates under Trade License No. 1411520, with its registered office located at Dubai, Meydan, District 11, United Arab Emirates.",
      "This Privacy Policy explains how we collect, use, disclose, store, and protect your personal information when you access or use the Duseat mobile application, website, and related services (collectively, the “Platform”).",
      "By creating an account or using the Platform, you acknowledge that you have read and understood this Privacy Policy."
    ],
    "sections": [
      {
        "id": "privacy-1-scope-of-this-privacy-policy",
        "number": "1",
        "title": "Scope of this Privacy Policy",
        "blocks": [
          {
            "type": "paragraph",
            "text": "This Privacy Policy applies to:"
          },
          {
            "type": "list",
            "items": [
              "The Duseat mobile applications for iOS and Android.",
              "The Duseat website.",
              "All services provided through the Platform.",
              "Communications with our support team."
            ]
          },
          {
            "type": "paragraph",
            "text": "This Privacy Policy applies to users worldwide."
          }
        ]
      },
      {
        "id": "privacy-2-information-we-collect",
        "number": "2",
        "title": "Information We Collect",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Depending on how you use Duseat, we may collect the following categories of information."
          },
          {
            "type": "paragraph",
            "text": "A. Account Information"
          },
          {
            "type": "paragraph",
            "text": "When you create an account, we may collect:"
          },
          {
            "type": "list",
            "items": [
              "Full name",
              "Email address",
              "Phone number",
              "Country",
              "Nationality",
              "Profile photograph",
              "Account password (stored securely in encrypted form)",
              "Account type (Investor or Agent)"
            ]
          },
          {
            "type": "paragraph",
            "text": "B. Agent Profile Information"
          },
          {
            "type": "paragraph",
            "text": "If you register as a real estate agent, you may also provide:"
          },
          {
            "type": "list",
            "items": [
              "Company name",
              "Office address",
              "WhatsApp number",
              "Broker license information",
              "RERA license number",
              "Languages spoken",
              "Years of professional experience",
              "Biography",
              "Website",
              "Social media links",
              "Awards or certifications",
              "Profile photograph"
            ]
          },
          {
            "type": "paragraph",
            "text": "Some of this information may be visible to other users through your public profile."
          },
          {
            "type": "paragraph",
            "text": "C. Identity Verification Information"
          },
          {
            "type": "paragraph",
            "text": "To improve trust and platform integrity, Duseat may request identity verification."
          },
          {
            "type": "paragraph",
            "text": "Verification documents may include:"
          },
          {
            "type": "list",
            "items": [
              "Government-issued identification",
              "Passport",
              "Emirates ID",
              "Real estate license",
              "Broker license",
              "Employment verification",
              "Company verification documents",
              "Other supporting documents requested during verification"
            ]
          },
          {
            "type": "paragraph",
            "text": "Verification documents are used solely for verification, fraud prevention, legal compliance, and platform security."
          },
          {
            "type": "paragraph",
            "text": "Submitting verification documents does not guarantee verification approval."
          },
          {
            "type": "paragraph",
            "text": "D. Investor Requests"
          },
          {
            "type": "paragraph",
            "text": "When investors publish requests, we collect the information they choose to provide, including:"
          },
          {
            "type": "list",
            "items": [
              "Property type",
              "Budget",
              "Preferred location",
              "Number of bedrooms",
              "Investment purpose",
              "Preferred payment method",
              "Notes",
              "Additional request details"
            ]
          },
          {
            "type": "paragraph",
            "text": "Where supported by the Platform, investors may also upload files or supporting documents as part of their request."
          },
          {
            "type": "paragraph",
            "text": "E. Offers Submitted by Agents"
          },
          {
            "type": "paragraph",
            "text": "When agents respond to investor requests, we collect information contained within submitted offers, including:"
          },
          {
            "type": "list",
            "items": [
              "Offer details",
              "Pricing information",
              "Messages",
              "Proposed terms",
              "Attached files or documents, where applicable"
            ]
          },
          {
            "type": "paragraph",
            "text": "F. Messages and Communications"
          },
          {
            "type": "paragraph",
            "text": "When users communicate through Duseat, we collect and store:"
          },
          {
            "type": "list",
            "items": [
              "Chat messages",
              "Attachments",
              "Message timestamps",
              "Conversation history",
              "Delivery status",
              "Read status"
            ]
          },
          {
            "type": "paragraph",
            "text": "Messages are stored securely on our servers."
          },
          {
            "type": "paragraph",
            "text": "Messages are not end-to-end encrypted."
          },
          {
            "type": "paragraph",
            "text": "Authorized personnel may access conversation history only when reasonably necessary to:"
          },
          {
            "type": "list",
            "items": [
              "Investigate user complaints.",
              "Investigate suspected abuse or fraud.",
              "Respond to legal obligations.",
              "Maintain platform security.",
              "Resolve technical issues affecting the service."
            ]
          },
          {
            "type": "paragraph",
            "text": "We do not routinely monitor private conversations."
          },
          {
            "type": "paragraph",
            "text": "G. Device Information"
          },
          {
            "type": "paragraph",
            "text": "When you use Duseat, we automatically collect certain technical information, including:"
          },
          {
            "type": "list",
            "items": [
              "Device model",
              "Operating system",
              "Device identifiers",
              "Application version",
              "Platform type",
              "IP address",
              "Diagnostic information necessary for operating the Platform"
            ]
          },
          {
            "type": "paragraph",
            "text": "This information helps us maintain compatibility, improve reliability, troubleshoot technical issues, and secure the Platform."
          },
          {
            "type": "paragraph",
            "text": "H. Push Notification Information"
          },
          {
            "type": "paragraph",
            "text": "If you enable push notifications, we collect and process device notification tokens through Firebase Cloud Messaging (FCM) to deliver notifications related to your account and Platform activity."
          },
          {
            "type": "paragraph",
            "text": "These notifications may include:"
          },
          {
            "type": "list",
            "items": [
              "New offers",
              "Accepted offers",
              "Chat messages",
              "Subscription updates",
              "Security notifications",
              "Account-related announcements"
            ]
          },
          {
            "type": "paragraph",
            "text": "You may disable push notifications at any time through your device settings."
          },
          {
            "type": "paragraph",
            "text": "I. Payment Information"
          },
          {
            "type": "paragraph",
            "text": "Subscription payments are processed by trusted third-party payment providers."
          },
          {
            "type": "paragraph",
            "text": "Depending on how you purchase a subscription, payment processing is handled by:"
          },
          {
            "type": "list",
            "items": [
              "Stripe",
              "Apple App Store",
              "Google Play (through RevenueCat)"
            ]
          },
          {
            "type": "paragraph",
            "text": "Duseat does not store complete credit card or debit card numbers."
          },
          {
            "type": "paragraph",
            "text": "Payment providers process payment information according to their own privacy policies and security standards."
          },
          {
            "type": "paragraph",
            "text": "J. Operational Information"
          },
          {
            "type": "paragraph",
            "text": "To operate and improve the Platform, we may collect operational data such as:"
          },
          {
            "type": "list",
            "items": [
              "Login activity",
              "Subscription status",
              "App version",
              "Device platform",
              "Feature usage necessary for service functionality",
              "Error logs required to diagnose technical issues"
            ]
          },
          {
            "type": "paragraph",
            "text": "Duseat does not currently use third-party analytics services such as Google Analytics, Firebase Analytics, Mixpanel, Amplitude, or Microsoft Clarity."
          }
        ]
      },
      {
        "id": "privacy-3-how-we-use-your-information",
        "number": "3",
        "title": "How We Use Your Information",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We use the information we collect to:"
          },
          {
            "type": "list",
            "items": [
              "Create and manage user accounts.",
              "Verify user identity where applicable.",
              "Enable investors to publish requests.",
              "Enable agents to submit offers.",
              "Match investors with agents.",
              "Deliver Platform features.",
              "Process subscriptions and payments.",
              "Send notifications.",
              "Provide customer support.",
              "Respond to complaints.",
              "Detect fraud and abuse.",
              "Protect Platform security.",
              "Comply with legal obligations.",
              "Improve Platform performance.",
              "Maintain service reliability.",
              "Enforce our Terms of Use."
            ]
          }
        ]
      },
      {
        "id": "privacy-4-ai-powered-translation",
        "number": "4",
        "title": "AI-Powered Translation",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat offers an optional automatic translation feature to help users communicate across different languages."
          },
          {
            "type": "paragraph",
            "text": "When enabled by a user, selected content—such as investor requests or other eligible text—may be processed using AI-powered translation services to generate translations into the languages chosen by the user."
          },
          {
            "type": "paragraph",
            "text": "The translated content is provided for convenience only."
          },
          {
            "type": "paragraph",
            "text": "While we strive to provide accurate translations, automated translations may not always be complete or error-free. Users remain responsible for reviewing translated content before relying on it."
          }
        ]
      },
      {
        "id": "privacy-5-legal-bases-for-processing-gdpr",
        "number": "5",
        "title": "Legal Bases for Processing (GDPR)",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Where the General Data Protection Regulation (GDPR) applies, we process personal information based on one or more of the following legal bases:"
          },
          {
            "type": "list",
            "items": [
              "Performance of a contract.",
              "Compliance with legal obligations.",
              "Legitimate business interests.",
              "User consent, where required.",
              "Protection of vital interests.",
              "Establishment, exercise, or defense of legal claims."
            ]
          }
        ]
      },
      {
        "id": "privacy-6-how-we-share-your-information",
        "number": "6",
        "title": "How We Share Your Information",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We do not sell your personal information."
          },
          {
            "type": "paragraph",
            "text": "We may share personal information only in the circumstances described in this Privacy Policy."
          },
          {
            "type": "paragraph",
            "text": "Information may be shared with trusted service providers, business partners, or legal authorities where necessary to operate the Platform or comply with applicable laws."
          },
          {
            "type": "paragraph",
            "text": "All third parties are expected to process personal information only for the purposes for which it was provided and in accordance with applicable data protection requirements."
          }
        ]
      },
      {
        "id": "privacy-7-information-shared-with-other-users",
        "number": "7",
        "title": "Information Shared with Other Users",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Certain information is shared with other users as part of the normal operation of Duseat."
          },
          {
            "type": "paragraph",
            "text": "Investor Information"
          },
          {
            "type": "paragraph",
            "text": "When an investor publishes a request, agents may view information necessary to evaluate and respond to that request."
          },
          {
            "type": "paragraph",
            "text": "This may include:"
          },
          {
            "type": "list",
            "items": [
              "Property preferences",
              "Budget",
              "Preferred location",
              "Investment goals",
              "Notes provided by the investor",
              "Other information intentionally included in the request"
            ]
          },
          {
            "type": "paragraph",
            "text": "Personal contact information is not shared unless disclosed by the investor during communication."
          },
          {
            "type": "paragraph",
            "text": "Agent Information"
          },
          {
            "type": "paragraph",
            "text": "When an agent submits an offer or maintains a public profile, investors may view information including:"
          },
          {
            "type": "list",
            "items": [
              "Full name",
              "Profile photograph",
              "Company name",
              "Biography",
              "Languages spoken",
              "Years of experience",
              "Awards or certifications",
              "Verification status, where applicable",
              "Ratings and reviews",
              "Other information the agent chooses to make available through their profile"
            ]
          }
        ]
      },
      {
        "id": "privacy-8-third-party-service-providers",
        "number": "8",
        "title": "Third-Party Service Providers",
        "blocks": [
          {
            "type": "paragraph",
            "text": "To provide our services, we work with carefully selected third-party providers."
          },
          {
            "type": "paragraph",
            "text": "These providers process information only as necessary to deliver their services to Duseat."
          },
          {
            "type": "paragraph",
            "text": "Current providers include:"
          },
          {
            "type": "paragraph",
            "text": "Stripe"
          },
          {
            "type": "paragraph",
            "text": "Stripe processes subscription payments made through supported payment methods."
          },
          {
            "type": "paragraph",
            "text": "Payment information submitted to Stripe is governed by Stripe’s own Privacy Policy."
          },
          {
            "type": "paragraph",
            "text": "Apple App Store"
          },
          {
            "type": "paragraph",
            "text": "Subscriptions purchased through Apple’s App Store are processed according to Apple’s payment systems and privacy practices."
          },
          {
            "type": "paragraph",
            "text": "Google Play and RevenueCat"
          },
          {
            "type": "paragraph",
            "text": "Subscriptions purchased through Google Play are managed using RevenueCat."
          },
          {
            "type": "paragraph",
            "text": "RevenueCat processes subscription status and purchase information necessary to validate and manage subscriptions."
          },
          {
            "type": "paragraph",
            "text": "Firebase Cloud Messaging"
          },
          {
            "type": "paragraph",
            "text": "Firebase Cloud Messaging (FCM) is used to deliver push notifications."
          },
          {
            "type": "paragraph",
            "text": "To send notifications, device notification tokens are transmitted to Firebase."
          },
          {
            "type": "paragraph",
            "text": "Firebase is operated by Google and processes data according to Google’s privacy practices."
          },
          {
            "type": "paragraph",
            "text": "Cloudinary"
          },
          {
            "type": "paragraph",
            "text": "Cloudinary is used to store and deliver certain uploaded files, including media and identity verification documents where applicable."
          },
          {
            "type": "paragraph",
            "text": "Only authorized users and authorized personnel may access stored files based on their permissions."
          },
          {
            "type": "paragraph",
            "text": "Email Providers"
          },
          {
            "type": "paragraph",
            "text": "Transactional emails may be delivered through Resend or SMTP providers."
          },
          {
            "type": "paragraph",
            "text": "These emails may include:"
          },
          {
            "type": "list",
            "items": [
              "Account verification",
              "Password reset",
              "Subscription notifications",
              "Security notifications",
              "Platform announcements",
              "Customer support communications"
            ]
          }
        ]
      },
      {
        "id": "privacy-9-legal-disclosure",
        "number": "9",
        "title": "Legal Disclosure",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We may disclose personal information where required to:"
          },
          {
            "type": "list",
            "items": [
              "Comply with applicable laws.",
              "Respond to lawful requests from government authorities.",
              "Protect the rights of Triplex Portal.",
              "Investigate suspected fraud.",
              "Enforce our Terms of Use.",
              "Protect users from abuse.",
              "Defend legal claims.",
              "Prevent illegal activity."
            ]
          }
        ]
      },
      {
        "id": "privacy-10-business-transfers",
        "number": "10",
        "title": "Business Transfers",
        "blocks": [
          {
            "type": "paragraph",
            "text": "If Triplex Portal is involved in:"
          },
          {
            "type": "list",
            "items": [
              "A merger",
              "Acquisition",
              "Investment transaction",
              "Corporate restructuring",
              "Sale of assets",
              "Bankruptcy proceeding"
            ]
          },
          {
            "type": "paragraph",
            "text": "your personal information may be transferred as part of that transaction, subject to applicable law."
          }
        ]
      },
      {
        "id": "privacy-11-international-data-transfers",
        "number": "11",
        "title": "International Data Transfers",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Because Duseat serves users worldwide, personal information may be transferred to and processed in countries outside your country of residence."
          },
          {
            "type": "paragraph",
            "text": "Where required by applicable law, we take reasonable measures to protect personal information during international transfers."
          }
        ]
      },
      {
        "id": "privacy-12-data-security",
        "number": "12",
        "title": "Data Security",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We implement reasonable technical and organizational safeguards designed to protect personal information from:"
          },
          {
            "type": "list",
            "items": [
              "Unauthorized access",
              "Unauthorized disclosure",
              "Accidental loss",
              "Misuse",
              "Alteration",
              "Destruction"
            ]
          },
          {
            "type": "paragraph",
            "text": "Security measures may include:"
          },
          {
            "type": "list",
            "items": [
              "Authentication controls",
              "Access restrictions",
              "Encrypted password storage",
              "Secure communication channels where applicable",
              "Role-based administrative access",
              "Ongoing security maintenance"
            ]
          },
          {
            "type": "paragraph",
            "text": "No method of electronic transmission or storage is completely secure."
          },
          {
            "type": "paragraph",
            "text": "Accordingly, we cannot guarantee absolute security."
          }
        ]
      },
      {
        "id": "privacy-13-account-security",
        "number": "13",
        "title": "Account Security",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Users are responsible for:"
          },
          {
            "type": "list",
            "items": [
              "Keeping passwords confidential.",
              "Using strong passwords.",
              "Preventing unauthorized access to their devices.",
              "Logging out from shared devices.",
              "Promptly notifying Duseat of suspected unauthorized account access."
            ]
          }
        ]
      },
      {
        "id": "privacy-14-data-retention",
        "number": "14",
        "title": "Data Retention",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We retain personal information only for as long as reasonably necessary to:"
          },
          {
            "type": "list",
            "items": [
              "Operate the Platform.",
              "Provide requested services.",
              "Maintain account records.",
              "Resolve disputes.",
              "Detect fraud.",
              "Enforce our agreements.",
              "Comply with legal obligations."
            ]
          },
          {
            "type": "paragraph",
            "text": "Retention periods may vary depending on the type of information involved."
          }
        ]
      },
      {
        "id": "privacy-15-account-deletion",
        "number": "15",
        "title": "Account Deletion",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Users may delete their account through the authenticated account deletion process within the Platform."
          },
          {
            "type": "paragraph",
            "text": "When an account is deleted:"
          },
          {
            "type": "list",
            "items": [
              "The account enters a soft-deleted state.",
              "Account information is retained for approximately thirty (30) days to allow account restoration if necessary.",
              "During this period, access to the account is restricted."
            ]
          },
          {
            "type": "paragraph",
            "text": "Following the retention period, an authorized administrator may permanently remove the user account and profile information."
          },
          {
            "type": "paragraph",
            "text": "Certain information may continue to be retained where necessary for legal compliance, fraud prevention, security, accounting, dispute resolution, or enforcement of our legal rights."
          },
          {
            "type": "paragraph",
            "text": "At this time, permanent account deletion does not automatically remove all related records, including certain messages, conversations, subscriptions, reports, or uploaded files that may remain associated with historical Platform activity where permitted or required by law."
          }
        ]
      },
      {
        "id": "privacy-16-backup-and-recovery",
        "number": "16",
        "title": "Backup and Recovery",
        "blocks": [
          {
            "type": "paragraph",
            "text": "To maintain the reliability and security of the Platform, backup copies of certain information may be retained for disaster recovery, business continuity, and security purposes."
          },
          {
            "type": "paragraph",
            "text": "Backup data is protected using appropriate access controls and is retained only as reasonably necessary."
          }
        ]
      },
      {
        "id": "privacy-17-service-availability",
        "number": "17",
        "title": "Service Availability",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Some personal information may remain temporarily available in system logs, caches, or backup systems until routine maintenance or scheduled deletion processes are completed."
          },
          {
            "type": "paragraph",
            "text": "This helps maintain the integrity, security, and continuity of the Platform."
          }
        ]
      },
      {
        "id": "privacy-18-your-privacy-rights",
        "number": "18",
        "title": "Your Privacy Rights",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Depending on your location and the laws that apply to you, you may have certain rights regarding your personal information."
          },
          {
            "type": "paragraph",
            "text": "These rights may include the ability to:"
          },
          {
            "type": "list",
            "items": [
              "Access the personal information we hold about you.",
              "Correct inaccurate or incomplete information.",
              "Update your profile information.",
              "Delete your account.",
              "Restrict or object to certain processing activities where permitted by law.",
              "Withdraw consent where processing is based on consent.",
              "Lodge a complaint with a competent data protection authority."
            ]
          },
          {
            "type": "paragraph",
            "text": "Some rights may be limited where processing is necessary to comply with legal obligations, prevent fraud, protect the rights of other users, or enforce our agreements."
          }
        ]
      },
      {
        "id": "privacy-19-access-and-correction",
        "number": "19",
        "title": "Access and Correction",
        "blocks": [
          {
            "type": "paragraph",
            "text": "You may review and update most of your personal information directly through your Duseat account."
          },
          {
            "type": "paragraph",
            "text": "It is your responsibility to ensure that the information you provide remains accurate and up to date."
          },
          {
            "type": "paragraph",
            "text": "Keeping your information current helps us provide the Platform effectively and communicate with you when necessary."
          }
        ]
      },
      {
        "id": "privacy-20-account-deletion",
        "number": "20",
        "title": "Account Deletion",
        "blocks": [
          {
            "type": "paragraph",
            "text": "You may permanently request the deletion of your Duseat account by using the account deletion feature available within the Platform."
          },
          {
            "type": "paragraph",
            "text": "For security reasons, account deletion requires authentication and confirmation using your registered email address and password."
          },
          {
            "type": "paragraph",
            "text": "Deletion requests cannot be submitted solely by email."
          },
          {
            "type": "paragraph",
            "text": "As described in the “Data Retention” section, certain information may continue to be retained where required for legal, security, fraud prevention, accounting, or dispute resolution purposes."
          }
        ]
      },
      {
        "id": "privacy-21-data-portability",
        "number": "21",
        "title": "Data Portability",
        "blocks": [
          {
            "type": "paragraph",
            "text": "At this time, Duseat does not provide a self-service feature allowing users to download or export their personal information."
          },
          {
            "type": "paragraph",
            "text": "Where applicable law grants you a right to data portability, you may contact us regarding your request, and we will review it in accordance with our legal obligations and technical capabilities."
          }
        ]
      },
      {
        "id": "privacy-22-right-to-object",
        "number": "22",
        "title": "Right to Object",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Where permitted by applicable law, you may object to certain processing activities based on our legitimate interests."
          },
          {
            "type": "paragraph",
            "text": "If you submit such a request, we will evaluate it in accordance with applicable legal requirements."
          },
          {
            "type": "paragraph",
            "text": "Please note that certain processing activities are essential for providing the Platform and cannot be discontinued while your account remains active."
          }
        ]
      },
      {
        "id": "privacy-23-withdrawal-of-consent",
        "number": "23",
        "title": "Withdrawal of Consent",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Where processing is based on your consent, you may withdraw that consent at any time."
          },
          {
            "type": "paragraph",
            "text": "Withdrawal of consent does not affect the lawfulness of processing carried out before the withdrawal."
          },
          {
            "type": "paragraph",
            "text": "Withdrawing consent for certain processing activities may limit your ability to use specific Platform features."
          }
        ]
      },
      {
        "id": "privacy-24-push-notifications",
        "number": "24",
        "title": "Push Notifications",
        "blocks": [
          {
            "type": "paragraph",
            "text": "You may disable push notifications at any time through your device settings."
          },
          {
            "type": "paragraph",
            "text": "Disabling notifications will not affect your account, but you may miss important updates, including:"
          },
          {
            "type": "list",
            "items": [
              "New offers",
              "Accepted offers",
              "Messages",
              "Security alerts",
              "Subscription notifications",
              "Service announcements"
            ]
          }
        ]
      },
      {
        "id": "privacy-25-email-communications",
        "number": "25",
        "title": "Email Communications",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We may send emails relating to:"
          },
          {
            "type": "list",
            "items": [
              "Account verification",
              "Password recovery",
              "Subscription management",
              "Security alerts",
              "Service updates",
              "Customer support",
              "Legal notices"
            ]
          },
          {
            "type": "paragraph",
            "text": "These communications are necessary for operating the Platform."
          },
          {
            "type": "paragraph",
            "text": "Where required by applicable law, promotional communications will only be sent with your consent, and you may unsubscribe from marketing emails at any time without affecting essential service-related communications."
          }
        ]
      },
      {
        "id": "privacy-26-cookies-and-similar-technologies",
        "number": "26",
        "title": "Cookies and Similar Technologies",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The Duseat website uses essential cookies and similar technologies that are necessary for the secure operation of the Platform."
          },
          {
            "type": "paragraph",
            "text": "These technologies may be used to:"
          },
          {
            "type": "list",
            "items": [
              "Maintain user sessions.",
              "Authenticate users.",
              "Protect against unauthorized access.",
              "Remember essential preferences.",
              "Support the secure operation of the website."
            ]
          },
          {
            "type": "paragraph",
            "text": "Duseat does not currently use analytics cookies or advertising cookies."
          },
          {
            "type": "paragraph",
            "text": "If our use of cookies changes in the future, this Privacy Policy will be updated accordingly."
          }
        ]
      },
      {
        "id": "privacy-27-children-s-privacy",
        "number": "27",
        "title": "Children’s Privacy",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat is intended only for individuals who are at least eighteen (18) years of age."
          },
          {
            "type": "paragraph",
            "text": "We do not knowingly collect personal information from children under the age of eighteen."
          },
          {
            "type": "paragraph",
            "text": "If we become aware that personal information has been collected from a child in violation of this Policy, we will take reasonable steps to remove that information as required by applicable law."
          },
          {
            "type": "paragraph",
            "text": "Parents or legal guardians who believe that a child has provided personal information may contact us using the contact information provided below."
          }
        ]
      },
      {
        "id": "privacy-28-automated-processing",
        "number": "28",
        "title": "Automated Processing",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat may use automated technologies to support certain Platform features, including AI-powered translation."
          },
          {
            "type": "paragraph",
            "text": "These automated processes are intended to improve the user experience by making content available in multiple languages."
          },
          {
            "type": "paragraph",
            "text": "Automated translations are provided for convenience only and should not be relied upon as professional or legally accurate translations."
          },
          {
            "type": "paragraph",
            "text": "Users remain responsible for reviewing translated content before relying on it."
          },
          {
            "type": "paragraph",
            "text": "Duseat does not make legally significant decisions about users based solely on automated processing."
          }
        ]
      },
      {
        "id": "privacy-29-fraud-prevention-and-platform-security",
        "number": "29",
        "title": "Fraud Prevention and Platform Security",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We process certain information to help detect and prevent:"
          },
          {
            "type": "list",
            "items": [
              "Fraud",
              "Spam",
              "Unauthorized access",
              "Abuse of the Platform",
              "Security incidents",
              "Violations of our Terms of Use"
            ]
          },
          {
            "type": "paragraph",
            "text": "Where reasonably necessary, authorized personnel may review relevant account activity or communications to investigate reported complaints, suspected abuse, or legal and security issues."
          },
          {
            "type": "paragraph",
            "text": "We do not routinely monitor private user conversations."
          }
        ]
      },
      {
        "id": "privacy-30-complaints",
        "number": "30",
        "title": "Complaints",
        "blocks": [
          {
            "type": "paragraph",
            "text": "If you believe your privacy rights have been violated, you may contact us using the details provided in this Privacy Policy."
          },
          {
            "type": "paragraph",
            "text": "We will review complaints in good faith and respond within a reasonable period, taking into account applicable legal requirements."
          },
          {
            "type": "paragraph",
            "text": "Where applicable, you may also have the right to submit a complaint to the relevant data protection authority in your jurisdiction."
          }
        ]
      },
      {
        "id": "privacy-31-international-transfers",
        "number": "31",
        "title": "International Transfers",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Duseat is available to users around the world. As a result, your personal information may be transferred to, stored, or processed in countries other than your country of residence."
          },
          {
            "type": "paragraph",
            "text": "When personal information is transferred internationally, we take reasonable measures to ensure that it is protected in accordance with applicable data protection laws."
          },
          {
            "type": "paragraph",
            "text": "Where required by law, we implement appropriate safeguards for international data transfers."
          }
        ]
      },
      {
        "id": "privacy-32-compliance-with-applicable-laws",
        "number": "32",
        "title": "Compliance with Applicable Laws",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Triplex Portal is committed to processing personal information in accordance with applicable privacy and data protection laws."
          },
          {
            "type": "paragraph",
            "text": "Where applicable, this includes:"
          },
          {
            "type": "list",
            "items": [
              "United Arab Emirates privacy and data protection laws.",
              "The General Data Protection Regulation (GDPR) for users located in the European Economic Area (EEA), where applicable.",
              "Other applicable privacy laws governing the jurisdictions in which we operate or provide services."
            ]
          },
          {
            "type": "paragraph",
            "text": "Nothing in this Privacy Policy limits any rights granted to individuals under mandatory applicable law."
          }
        ]
      },
      {
        "id": "privacy-33-changes-to-this-privacy-policy",
        "number": "33",
        "title": "Changes to this Privacy Policy",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We may update this Privacy Policy from time to time to reflect:"
          },
          {
            "type": "list",
            "items": [
              "Changes to our services.",
              "New Platform features.",
              "Legal or regulatory requirements.",
              "Security improvements.",
              "Changes to our business operations."
            ]
          },
          {
            "type": "paragraph",
            "text": "When we make material changes, we will update the “Last Updated” date at the beginning of this Privacy Policy."
          },
          {
            "type": "paragraph",
            "text": "Where required by applicable law, we may also notify users through the Platform or by email."
          },
          {
            "type": "paragraph",
            "text": "Your continued use of Duseat after the updated Privacy Policy becomes effective constitutes your acceptance of the revised Policy."
          },
          {
            "type": "paragraph",
            "text": "If you do not agree with the revised Privacy Policy, you should discontinue using the Platform and, if desired, delete your account."
          }
        ]
      },
      {
        "id": "privacy-34-third-party-websites",
        "number": "34",
        "title": "Third-Party Websites",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The Platform may contain links to third-party websites or services that are not owned or controlled by Duseat."
          },
          {
            "type": "paragraph",
            "text": "We are not responsible for the privacy practices, content, or security of third-party websites or services."
          },
          {
            "type": "paragraph",
            "text": "We encourage you to review the privacy policies of any third-party services you choose to access."
          }
        ]
      },
      {
        "id": "privacy-35-data-accuracy",
        "number": "35",
        "title": "Data Accuracy",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Users are responsible for ensuring that the personal information they provide is accurate, complete, and up to date."
          },
          {
            "type": "paragraph",
            "text": "Providing inaccurate or misleading information may affect your ability to use certain Platform features or receive support."
          }
        ]
      },
      {
        "id": "privacy-36-confidentiality",
        "number": "36",
        "title": "Confidentiality",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Triplex Portal restricts access to personal information to authorized personnel who require access to perform their job responsibilities."
          },
          {
            "type": "paragraph",
            "text": "Employees, contractors, and service providers with access to personal information are expected to maintain its confidentiality and process it only for legitimate business purposes."
          }
        ]
      },
      {
        "id": "privacy-37-security-incidents",
        "number": "37",
        "title": "Security Incidents",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Although we implement reasonable safeguards to protect personal information, no system can guarantee complete security."
          },
          {
            "type": "paragraph",
            "text": "If we become aware of a security incident affecting personal information, we will investigate the incident and, where required by applicable law, notify affected users and relevant authorities within the timeframes required by law."
          }
        ]
      },
      {
        "id": "privacy-38-contact-us",
        "number": "38",
        "title": "Contact Us",
        "blocks": [
          {
            "type": "paragraph",
            "text": "If you have questions about this Privacy Policy or the way we process your personal information, please contact us:"
          },
          {
            "type": "paragraph",
            "text": "Triplex Portal Trade License No.: 1411520 Dubai, Meydan, District 11 United Arab Emirates"
          },
          {
            "type": "paragraph",
            "text": "Support Email: support@duseat.com Website: www.duseat.com"
          }
        ]
      },
      {
        "id": "privacy-39-your-consent",
        "number": "39",
        "title": "Your Consent",
        "blocks": [
          {
            "type": "paragraph",
            "text": "By creating an account, accessing, or using Duseat, you acknowledge that you have read and understood this Privacy Policy and agree to the collection, use, storage, and disclosure of your personal information as described in this Privacy Policy."
          },
          {
            "type": "paragraph",
            "text": "Where your consent is required by applicable law, you may withdraw that consent at any time as described in this Privacy Policy. Withdrawal of consent does not affect the lawfulness of processing carried out before the withdrawal."
          }
        ]
      },
      {
        "id": "privacy-40-governing-language",
        "number": "40",
        "title": "Governing Language",
        "blocks": [
          {
            "type": "paragraph",
            "text": "This Privacy Policy has been prepared in the English language."
          },
          {
            "type": "paragraph",
            "text": "If this Privacy Policy is translated into another language, the English version shall prevail to the extent permitted by applicable law in the event of any inconsistency or conflict between translations."
          }
        ]
      },
      {
        "id": "privacy-41-severability",
        "number": "41",
        "title": "Severability",
        "blocks": [
          {
            "type": "paragraph",
            "text": "If any provision of this Privacy Policy is held to be invalid, unlawful, or unenforceable by a court or competent authority, the remaining provisions shall remain in full force and effect."
          }
        ]
      },
      {
        "id": "privacy-42-entire-privacy-policy",
        "number": "42",
        "title": "Entire Privacy Policy",
        "blocks": [
          {
            "type": "paragraph",
            "text": "This Privacy Policy constitutes the complete Privacy Policy governing the collection, use, disclosure, storage, and protection of personal information in connection with Duseat."
          },
          {
            "type": "paragraph",
            "text": "It should be read together with our Terms of Use and any other policies that may apply to specific features or services offered through the Platform."
          }
        ]
      }
    ]
  },
  "cookies": {
    "id": "cookies",
    "tabLabel": "Cookie Policy",
    "documentLabel": "DuSeat Platform Document",
    "title": "Cookie Policy",
    "lastUpdated": "December 10, 2025",
    "introParagraphs": [
      "This Cookie Policy explains how Duseat and its operator, Triplex Portal (UAE Trade License No. 1411520), use cookies and similar technologies when you browse our website or use our platform services."
    ],
    "sections": [
      {
        "id": "cookies-1-what-are-cookies",
        "number": "1",
        "title": "What Are Cookies?",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Cookies are small text files stored on your device when you visit a website. They help us improve your browsing experience and understand how you use our platform."
          }
        ]
      },
      {
        "id": "cookies-2-how-we-use-cookies",
        "number": "2",
        "title": "How We Use Cookies",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We use cookies for the following purposes:"
          },
          {
            "type": "subheading",
            "text": "Essential Cookies"
          },
          {
            "type": "paragraph",
            "text": "These cookies are necessary for the website to function properly."
          },
          {
            "type": "subheading",
            "text": "Analytics & Performance Cookies"
          },
          {
            "type": "paragraph",
            "text": "These help us understand how visitors use DuSeat and improve user experience."
          },
          {
            "type": "subheading",
            "text": "Functionality Cookies"
          },
          {
            "type": "paragraph",
            "text": "These store your preferences, such as language and region."
          },
          {
            "type": "subheading",
            "text": "Marketing Cookies"
          },
          {
            "type": "paragraph",
            "text": "Used to show relevant ads on social media or other platforms."
          }
        ]
      },
      {
        "id": "cookies-3-third-party-cookies",
        "number": "3",
        "title": "Third-Party Cookies",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Some cookies are placed by third-party services we use, such as:"
          },
          {
            "type": "list",
            "items": [
              "Analytics tools (e.g., Google Analytics)",
              "Advertising platforms (e.g., Meta, Google Ads)",
              "Social media integrations (e.g., Facebook Pixel)"
            ]
          },
          {
            "type": "paragraph",
            "text": "These third parties may collect data under their own policies."
          }
        ]
      },
      {
        "id": "cookies-4-how-you-can-control-cookies",
        "number": "4",
        "title": "How You Can Control Cookies",
        "blocks": [
          {
            "type": "paragraph",
            "text": "You can manage or disable cookies through your browser settings. Please note that disabling some cookies may affect your browsing experience."
          }
        ]
      },
      {
        "id": "cookies-5-changes-to-this-policy",
        "number": "5",
        "title": "Changes to This Policy",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We may update this Cookies Policy occasionally. Any important changes will be posted on this page."
          }
        ]
      },
      {
        "id": "cookies-6-contact-us",
        "number": "6",
        "title": "Contact Us",
        "blocks": [
          {
            "type": "paragraph",
            "text": "If you have questions about our Cookies Policy, contact us at: contact@duseat.com"
          }
        ]
      }
    ]
  }
};
