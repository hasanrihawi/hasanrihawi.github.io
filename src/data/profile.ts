// All portfolio content lives here. Edit this file to update the site.

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const asset = (path: string) => `${base}/${path}`;

export const profile = {
  name: "Hasan Rihavi",
  title: ["Software Architect", "& AI Builder"],
  jobTitle: "Software Architect",
  location: "Mersin, Türkiye",
  email: "h.rihawi.tr@hotmail.com",
  summary:
    "Software architect with 12 years of experience designing and delivering cloud-native software and SaaS products. Co-founder of RevoplyAI.",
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
  { value: "12", label: "years building software" },
  { value: "7", label: "engineers led and mentored" },
  { value: "10+", label: "on-premise enterprise releases" },
  { value: "3", label: "languages: Arabic, English, Turkish" },
];

export const technologies = [
  "C#", ".NET", "AWS", "Docker", "Microservices", "RabbitMQ", "SQL Server",
  "MySQL", "Elasticsearch", "React", "Angular", "TypeScript", "LLMs", "RAG",
  "MCP", "Claude Code",
];

export const services = [
  {
    id: "architecture",
    title: "Architecture & Cloud",
    items: [
      "Solution architecture and system design",
      "Microservices and SaaS platforms on AWS",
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
      "SQL databases, Elasticsearch, RabbitMQ",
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
  title: string;
  kind: string;
  description: string;
  tags: string[];
  image: string;
  code?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    title: "RevoplyAI",
    kind: "Co-founder · Live product",
    description:
      "AI customer replies for WhatsApp, Instagram, Telegram and web chat, answering from each business's own knowledge with human handoff.",
    tags: [".NET", "LLMs", "RAG", "MCP"],
    image: "images/projects/revoplyai.webp",
    live: "https://revoplyai.com",
  },
  {
    title: "Mobility Intel",
    kind: "Side project · Web and mobile",
    description:
      "Product price discovery platform with watch lists, bulk pricing, a trader network and an admin control panel.",
    tags: [".NET", "Angular", "Flutter", "SQL"],
    image: "images/projects/mobility-intel.webp",
    code: "https://github.com/hasanrihawi?tab=repositories&q=MobilityIntel",
  },
  {
    title: "Identity Verification SaaS",
    kind: "GBG · Architect and team lead",
    description:
      "Microservices platform on AWS for identity verification, with single sign-on, analytics and production monitoring.",
    tags: ["AWS", "Docker", "Microservices", "Elasticsearch"],
    image: "images/projects/identity-saas.svg",
  },
  {
    title: "IDScan Digital Onboarding",
    kind: "GBG / IDScan · Enterprise",
    description:
      "ID document scanning and verification journeys delivered to banks and large enterprises, on the web, desktop and kiosks.",
    tags: ["C#", "Web API", "Angular", "WPF"],
    image: "images/projects/onboarding.svg",
  },
  {
    title: "CareDirector",
    kind: "Advanced · Health and social care",
    description:
      "Cloud-hosted SaaS for care providers: records, scheduling and configurable business rules in a regulated domain.",
    tags: [".NET Core", "AWS", "React", "Angular"],
    image: "images/projects/caredirector.svg",
    live: "https://caredirector.us",
  },
];

export const openSource = [
  {
    name: "Otlobly",
    text: "Food-ordering platform with a layered ASP.NET Web API.",
    href: "https://github.com/hasanrihawi/otlobly",
  },
  {
    name: "Time & Attendance",
    text: "WPF client with fingerprint login, WCF service and reports.",
    href: "https://github.com/hasanrihawi/TimeAndAttendance",
  },
  {
    name: "Design Patterns",
    text: "Classic design patterns implemented in C#.",
    href: "https://github.com/hasanrihawi/designpatterns",
  },
];

export const certifications = [
  { name: "AWS Certified Solutions Architect – Associate", detail: "Held 2021–2024" },
  { name: "AWS Certified Developer – Associate", detail: "Held 2020–2023" },
  { name: "AWS Certified Generative AI Developer – Professional", detail: "In preparation" },
  { name: "HackerRank: Problem Solving, REST API, SQL, C#", detail: "Skill certificates" },
  { name: "EF SET English Certificate – C1 Advanced", detail: "2021", href: "https://www.efset.org/cert/7MRTcP" },
];

export const education = {
  degree: "Bachelor of Engineering in Informatics",
  school: "Information Technology, Aleppo University",
  period: "2008 – 2013",
};
