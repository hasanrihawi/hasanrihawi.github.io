// All portfolio content lives here. Edit this file to update the site.

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const asset = (path: string) => `${base}/${path}`;

export const profile = {
  name: "Hasan Rihavi",
  title: ["Software Architect", "& AI Builder"],
  jobTitle: "Software Architect",
  tagline:
    "Designing scalable cloud-native systems, leading engineering teams, and building intelligent AI-powered products.",
  // Shown next to the green dot at the top of the page. Set to "" to hide it.
  availability: "Working remotely with international teams",
  timezone: "UTC+3",
  heroTech: [".NET", "AWS", "Architecture", "Generative AI"],
  location: "Mersin, Türkiye",
  email: "me@hasanrihavi.dev",
  summary:
    "Software architect with 13+ years of experience designing and delivering cloud-native software and SaaS products. Co-founder of RevoplyAI.",
  description:
    "Hasan Rihavi, software architect and senior .NET engineer: AWS, microservices, SaaS and Generative AI. Co-founder of RevoplyAI.",
  // Public copy of the CV (no phone number) in public/. Set to "" to hide the
  // "Download CV" button.
  cvFile: "Hasan-Rihavi-CV.pdf",
};

export const socials = [
  { id: "github", label: "GitHub", href: "https://github.com/hasanrihawi" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/hasanrihawi/" },
  { id: "stackoverflow", label: "Stack Overflow", href: "https://stackoverflow.com/users/6748208/hasan-rihawi" },
  { id: "email", label: "Email", href: `mailto:${profile.email}` },
] as const;

export const stats = [
  {
    value: "13+",
    label: "years building software",
    detail: "From full-stack developer to software architect and co-founder.",
    icon: "clock",
  },
  {
    value: "7",
    label: "engineers led and mentored",
    detail: "Team lead for an AWS microservices SaaS platform at GBG.",
    icon: "users",
  },
  {
    value: "10+",
    label: "on-premise enterprise releases",
    detail: "For clients such as Barclays, Santander, Credit Suisse and Three UK.",
    icon: "rocket",
  },
  {
    value: "3",
    label: "languages",
    detail: "Arabic, English, Turkish",
    icon: "globe",
  },
] as const;

// Enterprise clients named in the experience below.
export const clients = ["Santander", "Barclays", "Credit Suisse", "UniCredit", "William Hill", "Three", "EE"];

export const skillGroups = [
  { id: "backend", title: "Backend", icon: "server", items: ["C#", ".NET", "ASP.NET Core", "Entity Framework"] },
  { id: "cloud", title: "Cloud & Infrastructure", icon: "cloud", items: ["AWS", "Azure", "Docker", "CI/CD", "CloudWatch", "Datadog", "Grafana"] },
  { id: "architecture", title: "Architecture", icon: "layers", items: ["Microservices", "Event-Driven Architecture", "RabbitMQ", "CQRS", "SaaS platforms"] },
  { id: "frontend", title: "Frontend", icon: "layout", items: ["React", "Angular", "TypeScript"] },
  { id: "data", title: "Data", icon: "database", items: ["SQL Server", "Elasticsearch", "MySQL", "Oracle", "Kibana", "Logstash"] },
  { id: "ai", title: "Generative AI", icon: "sparkles", items: ["LLMs", "RAG", "MCP", "AI Agents", "Claude Code"] },
] as const;

export const services = [
  {
    id: "architecture",
    title: "Architecture & Cloud",
    items: [
      "Solution architecture and system design",
      "Microservices and SaaS platforms on AWS",
      "Azure services as part of client delivery",
      "Cloud migration assessment, plans and estimates",
      "Docker, CI/CD, monitoring and load testing",
    ],
  },
  {
    id: "development",
    title: "Full-Stack Development",
    items: [
      "C#, .NET Core, ASP.NET Web API, Entity Framework",
      "React, TypeScript and Angular frontends",
      "SQL Server, MySQL, Oracle, Elasticsearch, RabbitMQ",
      "Event-driven design and CQRS",
    ],
  },
  {
    id: "ai",
    title: "Generative AI",
    items: [
      "LLM-powered products",
      "RAG knowledge assistants",
      "Agent workflows and MCP tool integrations",
      "Prompt engineering and Claude Code",
    ],
  },
  {
    id: "leadership",
    title: "Technical Leadership",
    items: [
      "Team leading and mentoring",
      "Stakeholder management",
      "Pre-sales and estimation",
      "Scrum delivery and P1/P2 production support",
    ],
  },
];

// Three roles I have grown through, with the year each one started.
export const dimensions = [
  {
    since: "2014",
    title: "Software Engineer",
    text: "Hands-on full-stack development: .NET Web APIs, data access layers, and Angular and React frontends.",
    icon: "code",
  },
  {
    since: "2019",
    title: "Software Architect",
    text: "Designing scalable systems and cloud-native solutions on AWS, and seeing features through to production.",
    icon: "layers",
  },
  {
    since: "2025",
    title: "Technical Leader & AI Builder",
    text: "Leading and mentoring engineers, and building AI products grounded in each business's own knowledge.",
    icon: "sparkles",
  },
] as const;

export const about = [
  "I'm a full-stack engineer with a strong back-end focus, based in Mersin, a quiet city by the sea. I have worked as a software engineer writing the code myself, as a software architect designing features and seeing them through to production, and as a team lead setting objectives and development plans.",
  "I work across the whole life cycle: analysis, design, implementation, deployment, testing and maintenance. Today I'm also building AI products where answers are grounded in each business's own knowledge, with a human ready to take over.",
];

export const experience = [
  {
    role: "Co-Founder & Software Architect",
    company: "RevoplyAI",
    period: "Jan 2025 – Present",
    place: "Remote",
    points: [
      "Building an AI customer communication product for WhatsApp, Instagram, Telegram and web chat.",
      "Designing a RAG knowledge base per business, so answers are grounded in its services, products and policies.",
      "Developing agent workflows with MCP tool integrations and human handoff, in Arabic and English.",
      "Automating video marketing with Claude Code, MCP, ElevenLabs and Remotion.",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "TBC",
    period: "Oct 2024 – Present",
    place: "Tbilisi, Georgia · Remote",
    points: [
      "Developing .NET services for large-scale retail banking systems.",
      "Working with RabbitMQ messaging and relational databases.",
      "Monitoring and troubleshooting services with Grafana and Graylog.",
    ],
  },
  {
    role: "Solutions Architect",
    company: "AltexSoft",
    period: "Oct 2023 – Sep 2024",
    place: "Remote · Contract",
    points: [
      "Delivered solution architecture across four client engagements: cloud migration, platform design, travel API research and booking checkout.",
      "Assessed AWS migration options (re-host, re-platform, re-architect) with a migration plan and cost estimate.",
      "Designed a marketing campaign platform with a form builder, CRM integration and phone verification.",
    ],
  },
  {
    role: "Senior Full Stack Software Engineer",
    company: "Advanced",
    period: "Dec 2021 – Sep 2023",
    place: "Remote from Türkiye · B2B",
    points: [
      "Developed CareDirector, a cloud SaaS platform for health and social care, with .NET Core on AWS.",
      "Delivered features end to end across back-end services and React and Angular frontends.",
    ],
  },
  {
    role: "Software Architect / Engineering Team Lead",
    company: "GBG PLC",
    period: "Mar 2019 – Nov 2021",
    place: "Chester, United Kingdom",
    points: [
      "Led architecture and delivery of an AWS microservices SaaS platform used by enterprise clients including Santander, William Hill and Three Mobile.",
      "Managed and mentored a team of seven engineers.",
      "Implemented single sign-on with IdentityServer and shipped services as Docker containers.",
      "Integrated Datadog and CloudWatch monitoring, load tested with JMeter and provided P1/P2 support.",
    ],
  },
  {
    role: "Senior Software Development Engineer",
    company: "GBG PLC",
    earlier: true,
    period: "Jul 2018 – Feb 2019",
    place: "Chester, United Kingdom",
    points: [
      "Designed and maintained the IDScan Digital Onboarding web application.",
      "Delivered 10+ on-premise releases for clients including Barclays, Santander, EE, UniCredit, Three UK, Credit Suisse and William Hill.",
      "Improved database query performance for large data volumes.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "IDScan Biometrics",
    earlier: true,
    period: "Dec 2014 – Jun 2018",
    place: "London, United Kingdom",
    points: [
      "Built customer-facing Angular applications and .NET Web API back ends.",
      "Designed a data access layer supporting SQL Server, Oracle and MySQL (AWS Aurora).",
      "Developed IDScan Document Definition Studio, a WPF tool for document experts and data analysts.",
    ],
  },
];

export interface Project {
  id?: string;
  portrait?: boolean;
  referral?: string;
  title: string;
  kind: string;
  group: "featured" | "main" | "side";
  description: string;
  /** My role and contribution, taken from the experience above. */
  role?: string;
  highlights?: string[];
  tags: string[];
  /** The first image is the cover. */
  images: { src: string; alt: string }[];
  code?: string;
  repositories?: string;
  live?: string;
  linkedin?: string;
}

export const projects: Project[] = [
  {
    title: "RevoplyAI",
    kind: "Co-founder · Live product",
    group: "featured",
    description:
      "AI customer replies for WhatsApp, Instagram, Telegram and web chat, answering from each business's own knowledge with human handoff.",
    role: "Co-founder and software architect: product architecture, AI design and engineering.",
    highlights: [
      "RAG knowledge base per business, grounded in its services, products and policies",
      "Agent workflows with MCP tool integrations",
      "Human handoff, in Arabic and English",
      "WhatsApp, Instagram, Telegram and web chat in one inbox",
    ],
    tags: [".NET", "LLMs", "RAG", "MCP", "AI Agents"],
    images: [
      { src: "images/projects/revoplyai/app-website.webp", alt: "RevoplyAI website" },
      { src: "images/projects/revoplyai/app-dashboard.webp", alt: "Dashboard with key numbers and channels" },
      { src: "images/projects/revoplyai/app-advisor.webp", alt: "AI Advisor with suggested improvements" },
      { src: "images/projects/revoplyai/app-inbox.webp", alt: "Inbox with the assistant replying (customer details redacted)" },
      { src: "images/projects/revoplyai/app-knowledge-base.webp", alt: "Knowledge base editor" },
      { src: "images/projects/revoplyai/app-channels.webp", alt: "Connected messaging channels" },
      { src: "images/projects/revoplyai/app-broadcasts.webp", alt: "WhatsApp broadcasts and their progress" },
      { src: "images/projects/revoplyai/app-flow-builder.webp", alt: "Automation flow that collects lead details" },
      { src: "images/projects/revoplyai/app-developers.webp", alt: "Developer tools: API connections, webhooks and keys" },
      { src: "images/projects/revoplyai/app-settings.webp", alt: "Settings" },
      { src: "images/projects/revoplyai/app-training.webp", alt: "Training videos" },
    ],
    live: "https://revoplyai.com",
  },
  {
    id: "tbc-pfm",
    title: "TBC PFM",
    kind: "TBC · Mobile banking",
    group: "main",
    portrait: true,
    description: "TBC’s mobile banking app lets customers compare weekly spending, see where their income comes from and track their net worth across assets and liabilities.",
    referral: "Customers can invite friends to TBC with a link or QR code, track who has joined and see their earnings. They receive a cash reward when a friend registers and completes the required steps.",
    tags: ["Mobile banking", "Financial management", "Referrals"],
    images: [
      { src: "images/projects/tbc/overview.webp", alt: "TBC home screen with expense, rewards and invitation widgets" },
      { src: "images/projects/tbc/expenses.webp", alt: "Weekly expenses with payment totals for each period" },
      { src: "images/projects/tbc/income.webp", alt: "Monthly income split into salary, other income and bonuses" },
      { src: "images/projects/tbc/wealth.webp", alt: "Total wealth with separate breakdowns of assets and liabilities" },
      { src: "images/projects/tbc/invite.webp", alt: "Invite Friends screen with reward conditions and link or QR code sharing" },
      { src: "images/projects/tbc/referrals.webp", alt: "Referral earnings and individual waiting and joined statuses" },
    ],
  },
  {
    title: "IDScan Digital Onboarding",
    kind: "GBG / IDScan · Enterprise",
    group: "main",
    role: "Designed and maintained the web application; delivered 10+ on-premise releases.",
    description:
      "ID document scanning and verification journeys delivered to banks and large enterprises, on the web, desktop and kiosks.",
    tags: ["C#", "Web API", "Angular", "WPF"],
    images: [
      { src: "images/projects/onboarding/scan-id.webp", alt: "Prompt to scan an ID document" },
      { src: "images/projects/onboarding/select-scanner.webp", alt: "Selecting a scanner" },
      { src: "images/projects/onboarding/scanning.webp", alt: "Scanning in progress" },
      { src: "images/projects/onboarding/scan-back.webp", alt: "Prompt to scan the back of the document" },
      { src: "images/projects/onboarding/front-and-back.webp", alt: "Front and back of a document captured" },
      { src: "images/projects/onboarding/additional-documents.webp", alt: "Additional documents captured" },
      { src: "images/projects/onboarding/secure-transfer.webp", alt: "Secure transfer of the scans" },
      { src: "images/projects/onboarding/complete.webp", alt: "Scanning complete" },
      { src: "images/projects/onboarding/report.webp", alt: "Authentication report" },
      { src: "images/projects/onboarding/checks.webp", alt: "Document security checks under white, ultraviolet and infrared light" },
      { src: "images/projects/onboarding/investigate-search.webp", alt: "Investigating past scans (personal details redacted)" },
      { src: "images/projects/onboarding/investigate-checks.webp", alt: "Authentication fields for a scan (personal details redacted)" },
      { src: "images/projects/onboarding/investigate-fields.webp", alt: "Extracted document fields (personal details redacted)" },
      { src: "images/projects/onboarding/investigate-reference.webp", alt: "Reference view for a scan (personal details redacted)" },
    ],
  },
  {
    title: "Identity Verification SaaS",
    kind: "GBG · Architect and team lead",
    group: "main",
    role: "Led architecture and delivery, and managed a team of seven engineers.",
    description:
      "Microservices platform on AWS for identity verification, with single sign-on, analytics and production monitoring.",
    tags: ["AWS", "Docker", "Microservices", "Elasticsearch"],
    images: [
      { src: "images/projects/identity-saas/ready-to-scan.webp", alt: "Ready to scan an ID document" },
      { src: "images/projects/identity-saas/scanning.webp", alt: "Scanning in progress" },
      { src: "images/projects/identity-saas/passed.webp", alt: "Document passed with scan summary" },
      { src: "images/projects/identity-saas/search.webp", alt: "Searching past scans" },
      { src: "images/projects/identity-saas/authentication-checks.webp", alt: "Authentication checks for a scan" },
      { src: "images/projects/identity-saas/reference-view.webp", alt: "Scanned document compared with reference images" },
      { src: "images/projects/identity-saas/report.webp", alt: "Authentication report" },
      { src: "images/projects/identity-saas/report-checks.webp", alt: "Report with white, ultraviolet and infrared checks" },
    ],
    live: "https://www.gbg.com/en/verify-identity/document-authentication/",
  },
  {
    title: "Elasticsearch Analytics Studio",
    kind: "GBG / IDScan · Analytics",
    group: "main",
    description:
      "Analytics for identity verification journeys across tenants: results by journey step, channel and document type. Events flow from AWS into Elasticsearch on Elastic Cloud, chosen for fast aggregations (about 400 ms over 10,000 records), easy scaling and built-in replicas.",
    tags: ["Elasticsearch", "Logstash", "Kibana", "AWS"],
    images: [
      { src: "images/projects/analytics-studio/overview.webp", alt: "Analytics overview: journeys and results breakdown" },
      { src: "images/projects/analytics-studio/journeys.webp", alt: "Results by journey step" },
      { src: "images/projects/analytics-studio/channels.webp", alt: "Results by capture channel" },
      { src: "images/projects/analytics-studio/documents.webp", alt: "Results by document type" },
      { src: "images/projects/analytics-studio/demographics.webp", alt: "Channel trend and demographics" },
      { src: "images/projects/analytics-studio/kibana.webp", alt: "Kibana dashboard used in the proof of concept" },
      { src: "images/projects/analytics-studio/discover.webp", alt: "Exploring indexed scan records" },
      { src: "images/projects/analytics-studio/pipeline.webp", alt: "Data pipeline from the tenants to Elasticsearch" },
      { src: "images/projects/analytics-studio/architecture.webp", alt: "AWS and Elastic Cloud architecture" },
      { src: "images/projects/analytics-studio/cluster.webp", alt: "Elastic Cloud cluster across three zones" },
    ],
  },
  {
    title: "CareDirector",
    kind: "Advanced · Health and social care",
    group: "main",
    role: "Delivered features end to end across back-end services and React and Angular frontends.",
    description:
      "Cloud-hosted SaaS for care providers: records, scheduling and configurable business rules in a regulated domain.",
    tags: [".NET Core", "AWS", "React", "Angular"],
    images: [
      { src: "images/projects/caredirector/dashboard.webp", alt: "Dashboard of dependency levels against planned and delivered hours" },
      { src: "images/projects/caredirector/schedule.webp", alt: "Provider schedule" },
      { src: "images/projects/caredirector/diary.webp", alt: "Provider diary" },
      { src: "images/projects/caredirector/availability.webp", alt: "Staff availability planner" },
      { src: "images/projects/caredirector/condition-builder.webp", alt: "Condition builder for data views" },
      { src: "images/projects/caredirector/customizations.webp", alt: "Customization tools" },
      { src: "images/projects/caredirector/system-management.webp", alt: "System management tools" },
      { src: "images/projects/caredirector/staff-record.webp", alt: "Staff record with a test user" },
      { src: "images/projects/caredirector/users.webp", alt: "System users list" },
      { src: "images/projects/caredirector/sign-in.webp", alt: "Sign-in page" },
    ],
    live: "https://caredirector.us",
  },
  {
    title: "Document Definition Studio",
    kind: "IDScan · Desktop app",
    group: "main",
    role: "Developed the tool for document experts and data analysts.",
    description:
      "Design tool for adding new document types: draw the markers and segments that guide the IDScan library to recognise a document and extract its data, then test the new type and integrate it into the recognition library.",
    tags: ["C#", "WPF"],
    images: [
      { src: "images/projects/document-studio/define.webp", alt: "Defining markers and segments on a document (personal details redacted)" },
      { src: "images/projects/document-studio/test.webp", alt: "Testing a new document type against samples (personal details redacted)" },
    ],
  },
  {
    title: "Mobility Intel",
    kind: "Side project · Web and mobile",
    group: "side",
    description:
      "Product price discovery platform with watch lists, bulk pricing, a trader network and an admin control panel.",
    tags: [".NET", "Angular", "Flutter", "SQL"],
    images: [
      { src: "images/projects/mobility-intel/products.webp", alt: "Product price list with filters" },
      { src: "images/projects/mobility-intel/dashboard.webp", alt: "Dashboard with watch list and price charts" },
      { src: "images/projects/mobility-intel/bulk-upload.webp", alt: "Bulk pricing upload steps" },
      { src: "images/projects/mobility-intel/bulk-pricing.webp", alt: "Bulk pricing results" },
      { src: "images/projects/mobility-intel/networking.webp", alt: "Trader networking feed" },
      { src: "images/projects/mobility-intel/new-post.webp", alt: "Writing a networking post" },
      { src: "images/projects/mobility-intel/mobile-signup.webp", alt: "Mobile app sign-up screens" },
      { src: "images/projects/mobility-intel/mobile-pricing.webp", alt: "Mobile app home, pricing and watch list" },
      { src: "images/projects/mobility-intel/mobile-compare.webp", alt: "Mobile app price comparison and history" },
      { src: "images/projects/mobility-intel/mobile-networking.webp", alt: "Mobile app networking screens" },
      { src: "images/projects/mobility-intel/mobile-profile.webp", alt: "Mobile app profile and menu" },
      { src: "images/projects/mobility-intel/admin.webp", alt: "Admin panel: product models" },
      { src: "images/projects/mobility-intel/admin-models.webp", alt: "Admin panel: model health" },
      { src: "images/projects/mobility-intel/admin-specifications.webp", alt: "Admin panel: product specifications" },
      { src: "images/projects/mobility-intel/admin-attributes.webp", alt: "Admin panel: attribute definitions" },
      { src: "images/projects/mobility-intel/admin-resources.webp", alt: "Admin panel: price source monitoring" },
      { src: "images/projects/mobility-intel/database.webp", alt: "Database design diagram" },
      { src: "images/projects/mobility-intel/monitoring.webp", alt: "AWS CloudWatch production dashboard" },
      { src: "images/projects/mobility-intel/website.webp", alt: "Mobility Intel website" },
      { src: "images/projects/mobility-intel/website-full.webp", alt: "Mobility Intel website, full page" },
    ],
    repositories: "https://github.com/search?q=owner%3Ahasanrihawi+mobility&type=repositories",
    linkedin: "https://www.linkedin.com/company/mobilityintelligence/home/",
  },
  {
    title: "Time & Attendance",
    kind: "IDScan · Desktop app",
    group: "side",
    description:
      "WPF app with fingerprint login for checking in and out and tracking breaks, with schedules, holidays and monthly reports, backed by a WCF service.",
    tags: ["C#", "WPF", "WCF"],
    images: [
      { src: "images/projects/time-attendance/fingerprint-login.webp", alt: "Fingerprint login screen" },
      { src: "images/projects/time-attendance/attendance.webp", alt: "Attendance screen with check in, breaks and work time" },
    ],
    code: "https://github.com/hasanrihawi/TimeAndAttendance",
  },
];

export const openSource = [
  {
    name: "Otlobly",
    text: "Food-ordering platform with a layered ASP.NET Web API.",
    href: "https://github.com/hasanrihawi/otlobly",
  },
  {
    name: "Design Patterns",
    text: "Classic design patterns implemented in C#.",
    href: "https://github.com/hasanrihawi/designpatterns",
  },
];

export const certifications: {
  name: string;
  issuer: string;
  detail: string;
  status?: "progress" | "past";
  href?: string;
  preview?: string;
}[] = [
  {
    name: "Secure Coding · .NET Core",
    issuer: "C# · October 2026",
    detail: "100% · PDF",
    preview: "certificates/secure-coding-2026-10-06.webp",
    href: asset("certificates/secure-coding-2026-10-06.pdf"),
  },
  {
    name: "Secure Coding · .NET Core",
    issuer: "C# · January 2026",
    detail: "100% · PDF",
    preview: "certificates/secure-coding-2026-01-14.webp",
    href: asset("certificates/secure-coding-2026-01-14.pdf"),
  },
  {
    name: "AWS Solutions Architect",
    issuer: "Associate",
    detail: "Expired Dec 2024",
    status: "past",
    preview: "certificates/aws-architect.webp",
    href: "https://www.credly.com/badges/647e9876-391f-491b-a2aa-aef05ada4121",
  },
  {
    name: "AWS Developer",
    issuer: "Associate",
    detail: "Expired Aug 2023",
    status: "past",
    preview: "certificates/aws-developer.webp",
    href: "https://www.credly.com/badges/5643946a-5b28-4e11-9c95-875f864facb0",
  },
  {
    name: "Azure Event Grid",
    issuer: "LinkedIn Learning",
    detail: "August 2023",
    preview: "certificates/azure-event-grid.webp",
    href: "https://www.linkedin.com/learning/certificates/602bbf792d072210f22d77d2c6cf4d58aaed1b4c7fd365e4734d7007cf29bef9/",
  },
  {
    name: "Level Up: SQL",
    issuer: "LinkedIn Learning",
    detail: "August 2023",
    preview: "certificates/level-up-sql.webp",
    href: "https://www.linkedin.com/learning/certificates/54c98167be09e7f8d68120b8f6b66af146b8eae3a66f8cb0dee4874eb8e6ac9d/",
  },
  {
    name: "REST API (Intermediate)",
    issuer: "HackerRank",
    detail: "September 2021",
    preview: "certificates/rest-api.webp",
    href: "https://www.hackerrank.com/certificates/e6bc8cba9e09",
  },
  {
    name: "English · C1 Advanced",
    issuer: "EF SET",
    detail: "April 2021",
    preview: "certificates/ef-set.webp",
    href: "https://www.efset.org/cert/7MRTcP",
  },
  { name: "Microsoft Certified: Azure Solutions Architect Expert", issuer: "Microsoft", detail: "In preparation", status: "progress" },
  { name: "AWS Certified Generative AI Developer – Professional", issuer: "AWS", detail: "In preparation", status: "progress" },
];

export const education = {
  degree: "Bachelor of Engineering in Informatics",
  school: "Information Technology, Aleppo University",
  period: "2008 – 2013",
};
