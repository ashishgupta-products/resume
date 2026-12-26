/**
 * Shared structured content for Projects (modals) and Case Studies (full pages).
 */
window.PORTFOLIO_DATA = {
  projects: {
    earnbyapps: {
      eyebrow: "Live Mobile App & Web Platform",
      title: "EarnByApps.com",
      linkKey: "earnByApps",
      linkLabel: "Visit EarnByApps.com ↗",
      meta: [
        { label: "Surfaces", value: "Web + Android APK" },
        { label: "Growth", value: "1-Way & 2-Way Referrals" },
        { label: "B2B Goal", value: "Conversion Services" },
      ],
      summary:
        "Two-sided task-reward mobile app and web campaign platform connecting users earning UPI rewards with self-serve campaign creation—designed to scale referral loops and onboard businesses seeking conversion services.",
      highlights: [
        "Built a two-sided reward and conversion platform—shipping an Android APK (₹20 min. UPI cash-out) for users to complete app, KYC, and review tasks alongside a web portal where anyone can create and launch campaigns.",
        "Managing manual payout verification and campaign execution end-to-end while actively experimenting with one-way and two-way referral loops to optimize organic user acquisition and activation.",
        "Structuring the \"To Grow (For Businesses)\" conversion service workflow to onboard partner companies seeking verified app installs, registrations, KYC completions, and user review growth.",
      ],
      capabilities: ["Android App & Web Portal", "Campaign Creation", "1-Way & 2-Way Referrals", "Manual Payout Ops", "B2B Conversion Onboarding"],
    },
    ipopreipo: {
      eyebrow: "Active Product Build",
      title: "IPO & Pre-IPO Intelligence Platform",
      linkKey: "ipopreipo",
      linkLabel: "Open ipopreipo.vercel.app ↗",
      meta: [
        { label: "Status", value: "Active Build" },
        { label: "Domain", value: "FinTech / Pre-IPO" },
        { label: "Automation", value: "Filing Data Extraction" },
      ],
      summary:
        "Real-time IPO intelligence platform consolidating broker research, market news, and regulatory filing extraction to support faster pre-IPO asset analysis.",
      highlights: [
        "Developing a real-time IPO intelligence platform with integrated broker research and news tracking.",
        "Building financial tool specifications to simplify investor decision-making and pre-IPO asset analysis.",
        "Implementing automated data extraction from regulatory filings for real-time valuation updates.",
      ],
      capabilities: ["Product Specifications", "FinTech Workflows", "Automated Data Extraction", "Real-Time Intelligence"],
    },
    grandtest: {
      eyebrow: "Active Product Build",
      title: "GrandTest — Mock Tests & Live Rankings",
      linkKey: "grandtest",
      linkLabel: "Open grandtestt.vercel.app ↗",
      meta: [
        { label: "Coverage", value: "704 Exam Portals" },
        { label: "Authoring", value: "PDF / DOCX Upload" },
        { label: "Modes", value: "Cohort & 1v1 Drills" },
      ],
      summary:
        "Full-featured exam preparation and cohort testing platform covering 704 national and state exam portals, PDF/DOCX test authoring, and timed 1v1 peer challenges.",
      highlights: [
        "Built a realistic CBT simulator supporting 704 exam portals (NEET-PG, SSC CGL, IBPS PO, UPSC CSE, JEE Main, etc.) with authentic timers, question palettes, mark-for-review flags, and exact negative marking rules (+4/−1, +2/−0.50, +1/−0.33).",
        "Created an educator workflow to import 200-question PDF or DOCX sheets with diagram paste support, automatic answer key checks, and shareable test codes.",
        "Delivered instant percentile rankings with speed tie-breakers, server-side answer key protection until submission, auto-saved responses, and 5-question 1v1 drills.",
      ],
      capabilities: ["704 Exam Portals", "PDF/DOCX Ingestion", "CBT & Marking Engine", "Live Percentile Rankings", "1v1 Peer Drills"],
    },
    simpletoolss: {
      eyebrow: "Active Product Build",
      title: "Jellykit — Local Utility Workbench",
      linkKey: "simpletoolss",
      linkLabel: "Open simpletoolss.vercel.app ↗",
      meta: [
        { label: "Coverage", value: "562 Tools · 12+ Categories" },
        { label: "Localization", value: "23 Languages (incl. RTL)" },
        { label: "Privacy", value: "100% Client-Side" },
      ],
      summary:
        "Privacy-first local utility workbench delivering 562 browser-native tools across images, PDFs, audio, video, data, code, and security in 23 languages—with zero server uploads.",
      highlights: [
        "Built a 562-tool browser workbench spanning 12+ categories (Images, PDF, Data, Developer, Security, Media, and an ATS Career Resume Studio) running 100% locally with zero uploads.",
        "Designed a universal Drop Action Picker modal supporting drag-and-drop or Ctrl+V paste (files, text, URLs, screenshots), Ctrl+K quick search, mobile bottom nav, and 23-language i18n (including RTL & regional Indian languages).",
        "Added a Google Sheets-backed ad-free sponsor/partner module with stale-while-revalidate caching, Buy Me a Coffee support integration, and lightweight cookie-free event tracking.",
      ],
      capabilities: ["562 Local Tools", "23-Language i18n", "Drop Action Picker", "Sheets-Backed Sponsors", "Mobile Tools Sheet"],
    },
    personaljobfinder: {
      eyebrow: "Active Product Build",
      title: "JobFinder — Direct Role Discovery & Founder Outreach",
      linkKey: "personaljobfinder",
      linkLabel: "Open personaljobfinder.vercel.app ↗",
      meta: [
        { label: "Status", value: "Live Build" },
        { label: "Sources", value: "LinkedIn, ATS & Startup Boards" },
        { label: "Outreach", value: "Gmail Drafts, Sheets & WhatsApp" },
      ],
      summary:
        "Multi-tenant job discovery and founder outreach workspace that parses resumes, monitors startup & ATS job boards, resolves MX-checked hiring contacts, and prepares ready-to-send Gmail drafts.",
      highlights: [
        "Built PDF/DOCX resume intake and multi-board monitoring across LinkedIn, Internshala, Naukri, Wellfound, YC/HN threads, and ATS career pages.",
        "Implemented automated company and contact enrichment crawling job descriptions and JSON-LD to resolve founder names, MX-checked emails, LinkedIn links, and WhatsApp numbers.",
        "Delivered zero-API-key outreach automation generating personalized Gmail Drafts (via IMAP), Google Sheets row sync, and WhatsApp messaging.",
      ],
      capabilities: ["Resume Parsing", "Multi-Board Discovery", "Contact Enrichment", "Gmail & Sheets Sync"],
    },
  },
  caseStudies: {
    arani: {
      id: "arani",
      index: "01",
      eyebrow: "PM Case Study · 01",
      title: "Arani Marketplace",
      shortDesc: "Handmade marketplace strategy & low-fidelity prototypes.",
      tags: ["6-Phase PLM", "Figma"],
      linkKey: "araniCaseStudy",
      linkLabel: "Open Full Case Deck ↗",
      meta: [
        { label: "Domain", value: "Handmade Marketplace" },
        { label: "Framework", value: "6-Phase PLM" },
        { label: "Deliverable", value: "Figma Prototypes" },
      ],
      summary:
        "A user-centric handmade marketplace product strategy built across a complete 6-phase Product Lifecycle Management (PLM) process—combining discovery research with actionable product flows.",
      highlights: [
        "Executed a full 6-phase Product Lifecycle Management (PLM) process including comprehensive user research.",
        "Developed a user-centric handmade marketplace strategy supported by low-fidelity Figma prototypes.",
      ],
      capabilities: [
        "6-Phase PLM",
        "Comprehensive User Research",
        "Marketplace Strategy",
        "Low-Fidelity Figma Prototyping",
      ],
    },
    "amazon-music": {
      id: "amazon-music",
      index: "02",
      eyebrow: "PM Case Study · 02",
      title: "Amazon Music Strategy",
      shortDesc: "Acquisition & retention levers for Indian streaming.",
      tags: ["PLG Strategy", "Market Analysis"],
      linkKey: "amazonMusicCaseStudy",
      linkLabel: "Open Full Case Deck ↗",
      meta: [
        { label: "Market", value: "Indian Music Streaming" },
        { label: "Framework", value: "Product-Led Growth" },
        { label: "Focus", value: "Acquisition & Retention" },
      ],
      summary:
        "Turning free listeners into loyal subscribers across India's competitive music streaming market.",
      highlights: [
        "Designed a Product-Led Growth (PLG) strategy and roadmap using in-depth market analysis.",
        "Identified high-impact acquisition and retention levers tailored for the Indian music streaming market.",
      ],
      capabilities: [
        "Product-Led Growth (PLG)",
        "Market Analysis",
        "Acquisition & Retention Levers",
        "Roadmap Planning",
      ],
    },
    whatsapp: {
      id: "whatsapp",
      index: "03",
      eyebrow: "PM Case Study · 03",
      title: "WhatsApp Monetization",
      shortDesc: "Sustainable subscriptions balanced with user sentiment.",
      tags: ["Monetization", "Metrics"],
      linkKey: "whatsappCaseStudy",
      linkLabel: "Open Full Case Deck ↗",
      meta: [
        { label: "Domain", value: "Messaging Monetization" },
        { label: "Model", value: "Sustainable Subscriptions" },
        { label: "Guardrail", value: "User Sentiment Balance" },
      ],
      summary:
        "A strategic monetization roadmap incorporating sustainable subscription models and clearly defined success metrics—structured to drive revenue while safeguarding positive user sentiment.",
      highlights: [
        "Formulated a strategic monetization roadmap incorporating sustainable subscription models.",
        "Defined key success metrics while balancing revenue generation goals with positive user sentiment.",
      ],
      capabilities: [
        "Monetization Roadmap",
        "Subscription Models",
        "Success Metrics Definition",
        "User Sentiment Guardrails",
      ],
    },
    "linkedin-mentorship": {
      id: "linkedin-mentorship",
      index: "04",
      eyebrow: "PM Case Study · 04",
      title: "LinkedIn Mentorship Feature",
      shortDesc: "Design Thinking, journey maps & Figma app prototype.",
      tags: ["Design Thinking", "Figma"],
      linkKey: "linkedinMentorshipCaseStudy",
      linkLabel: "Open Full Case Deck ↗",
      meta: [
        { label: "Platform", value: "LinkedIn Mobile App" },
        { label: "Framework", value: "5-Stage Design Thinking" },
        { label: "Deliverable", value: "Mentee & Mentor Figma UI" },
      ],
      summary:
        "End-to-end product design case study introducing a native mentorship feature inside the LinkedIn mobile app—connecting mentors and mentees for structured skill development and career guidance.",
      highlights: [
        "Applied the 5-stage Design Thinking framework (Empathize, Define, Ideate, Prototype, Test) to integrate mentorship into LinkedIn's existing design system.",
        "Conducted 5 user interviews (5/5 validated the feature concept) and an 8-response SurveyMonkey survey, building 2 user personas (Mentor & Mentee) and end-to-end Customer Journey Maps.",
        "Designed low-fidelity Figma prototypes for both Mentees and Mentors, including a Mentorship navigation tab, personalized Mentor Recommendation cards, Mentor Profile request flows, 'Become A Mentor' onboarding, session/progress dashboards, and Q&A forums.",
      ],
      capabilities: [
        "Design Thinking",
        "User Interviews & Surveys",
        "User Personas & Journey Maps",
        "Figma Mobile Prototyping",
      ],
    },
    "metaverse-education": {
      id: "metaverse-education",
      index: "05",
      eyebrow: "PM Case Study · 05",
      title: "Metaverse in Education",
      shortDesc: "TAM/SAM/SOM sizing, competitor analysis & user research.",
      tags: ["Market Research", "TAM/SAM/SOM"],
      linkKey: "metaverseEducationCaseStudy",
      linkLabel: "Open Full Case Deck ↗",
      meta: [
        { label: "Market Size", value: "$6.4T TAM · $10.66B SAM" },
        { label: "Growth", value: "38.4% CAGR Forecast" },
        { label: "Research", value: "Competitors & 3 Personas" },
      ],
      summary:
        "Consumer and market research evaluating whether metaverse and VR/AR technologies represent the future of education across K-12, higher education, and professional development.",
      highlights: [
        "Estimated market potential across a $6.4T Global Education TAM (K-12 $4T, Higher Ed $2T, Professional Development $0.2T), a $10.66B SAM in 2025 growing at 38.4% CAGR, and North America holding 36% SOM share.",
        "Benchmarked established players (Meta, Epic Games) and specialized EdTech startups (Axon Park, VR Acadami, Camp K12) across strategy, target segments, pricing models, R&D, and channel partnerships.",
        "Synthesized quantitative survey insights (hardware preferences, cost barriers at 66.6%, content & safety concerns) and built 3 user personas (Architectural Draftsman, Retired Teacher, High School Teacher).",
      ],
      capabilities: [
        "Market Sizing (TAM/SAM/SOM)",
        "Competitive Benchmarking",
        "Quantitative & Qualitative Research",
        "User Personas",
      ],
    },
  },
};
