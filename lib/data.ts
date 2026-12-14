export const personalInfo = {
  name: "Kacper Dula",
  title: "Software Engineer",
  location: "Athens, Greece",
  coordinates: "37.98° N, 23.73° E",
  email: "kacper.dula.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/kacper-dula/",
  github: "https://github.com/KacperDula",
  status: "Open to interesting projects and collaborations"
};

export const heroStats = [
  { value: "22", label: "REST endpoints in production" },
  { value: "3", label: "developers led on a team of 5" },
  { value: "23", label: "docs, runbooks and ADRs written" },
  { value: "3", label: "languages: Polish, Greek, English" }
];

export const currentRole = {
  role: "AI Consultant and Software Engineer",
  company: "G-LOGIC S.A.",
  group: "Nova Constructions S.A.",
  since: "Sep 2026"
};

export type FlowStep = { label: string; note: string; highlight?: boolean; mono?: boolean };
export type CaseStudy = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  stats?: { value: string; label: string }[];
  points: { title: string; text: string }[];
  flowTitle: string;
  flow: FlowStep[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "work",
    eyebrow: "Case study 01",
    title: "A multi-tenant hotel operations platform, secured layer by layer.",
    intro:
      "At a stealth startup I built the SaaS behind guest check-in and hotel admin: one codebase, many hotels, and no way for one tenant to see another's data.",
    points: [
      {
        title: "Tenant isolation",
        text: "Every one of 22 endpoints and 7 tables is scoped by hotelId, enforced in the data layer."
      },
      {
        title: "Safe guest check-in",
        text: "Salted SHA-256 ID verification, Zod validation, input sanitization and rate limiting against brute-force and XSS."
      },
      {
        title: "Locked-down admin",
        text: "JWT with email 2FA, three-tier RBAC (Owner, Manager, Receptionist), CSRF protection and DB-backed rate limits."
      },
      {
        title: "Production and team",
        text: "Shipped on Azure Container Apps with Docker and 7 security headers. Led 3 developers and wrote 5 ADRs, runbooks and a debugging playbook."
      }
    ],
    flowTitle: "Every request passes through",
    flow: [
      { label: "Incoming request", note: "HTTPS · CSP · HSTS" },
      { label: "Rate limit", note: "DB-backed" },
      { label: "CSRF + Zod validation", note: "sanitized" },
      { label: "JWT + email 2FA → RBAC", note: "3 roles" },
      { label: "WHERE hotel_id = :tenant", note: "isolated", highlight: true, mono: true },
      { label: "Azure PostgreSQL", note: "Drizzle ORM" }
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Docker", "Azure"]
  },
  {
    id: "work-2",
    eyebrow: "Case study 02",
    title: "A complete Greek accounting platform, rebuilt in .NET for the cloud.",
    intro:
      "General ledger, VAT returns, payroll and myDATA e-invoicing for the Greek tax authority. Every number comes from a tested C# core; the React UI never calculates on its own.",
    stats: [
      { value: "35k", label: "lines of C# accounting core" },
      { value: "356", label: "API functions" },
      { value: "22", label: "screen modules" },
      { value: "2,700+", label: "automated tests" }
    ],
    points: [
      {
        title: "Real filings, accepted",
        text: "VAT returns, monthly payroll certificates and contractor tax files tested end to end against the tax authority's portals."
      },
      {
        title: "Human in the loop",
        text: "Nothing is submitted on its own. The app prepares everything, and the accountant always presses Submit."
      },
      {
        title: "Built by an AI agent team",
        text: "A multi-agent Claude Code workflow (planner, builder, reviewer, tester) with strict rules: when a rule is uncertain, the agent asks."
      }
    ],
    flowTitle: "Every release goes through",
    flow: [
      { label: "git push → pull request", note: "review", mono: true },
      { label: "CI: xUnit · Vitest · Playwright", note: "2,700+ tests", mono: true },
      { label: "terraform plan", note: "infra diff", mono: true },
      { label: "terraform apply → staging", note: "auto", mono: true },
      { label: "tag v* → production", note: "approved", highlight: true, mono: true }
    ],
    stack: [".NET 9", "C#", "React 19", "TypeScript", "Terraform", "Azure", "GitHub Actions"]
  }
];

export const dayJob = [
  {
    tag: "ERP bridges",
    title: "Store-to-ERP integrations",
    text: "Python and SQL Server services that move daily sales, delivery-platform orders and product data between a restaurant group's stores and its ERP. Scheduled, idempotent, all-or-nothing writes.",
    stack: "Python · SQL Server · REST"
  },
  {
    tag: "AI + finance",
    title: "Bank reconciliation assistant",
    text: "Matches bank-statement lines to ledger accounts and suggests up to three, each with a confidence score and a reason. The accountant approves; learned rules were right 97% of the time on test data.",
    stack: "TypeScript · Supabase · AI"
  },
  {
    tag: "Real time",
    title: "Live sales dashboards",
    text: "Revenue, receipts and channel split per store, refreshed every 10 seconds, with an alert when a normally busy store suddenly goes quiet.",
    stack: "React · read-only API · caching"
  },
  {
    tag: "Automation",
    title: "WhatsApp lead CRM",
    text: "A bot that qualifies leads from Meta ads, routes them to the right salesperson and books meetings in their calendars, in English and Arabic. Used daily by an 18-person sales team.",
    stack: "Python · WhatsApp API · CRM"
  }
];

export type Project = {
  number: string;
  kind: string;
  title: string;
  description: string;
  repo: string;
  stack: string[];
  cover?: { src: string; alt: string };
  phone?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    number: "01",
    kind: "Full-stack",
    title: "GreenPeak Solutions",
    description: "Marketing site, Markdown blog and a JWT-secured admin CMS for small businesses.",
    repo: "https://github.com/KacperDula/GreenPeak-Solutions",
    stack: ["React", "TypeScript", "Express", "SQLite"],
    cover: { src: "/img/greenpeak-home.webp", alt: "GreenPeak home page" },
    phone: { src: "/img/greenpeak-mobile.webp", alt: "GreenPeak on mobile" }
  },
  {
    number: "02",
    kind: "Machine learning",
    title: "SalaryScope",
    description:
      "Predicts salaries from experience, education and title, benchmarked against junior, mid and senior levels.",
    repo: "https://github.com/KacperDula/SalaryPrediction-Python",
    stack: ["Python", "scikit-learn", "Flask", "Docker", "Cloud Run"],
    cover: { src: "/img/salary-benchmark.webp", alt: "SalaryScope prediction with benchmark chart" },
    phone: { src: "/img/salary-mobile.webp", alt: "SalaryScope on mobile" }
  },
  {
    number: "03",
    kind: "Front end",
    title: "React Analytics Dashboard",
    description: "KPI cards, live charts and activity feeds from 20+ reusable components.",
    repo: "https://github.com/KacperDula/React-Analytics-Dashboard",
    stack: ["React", "ApexCharts", "ECharts", "REST"],
    cover: { src: "/img/analytics-overview.webp", alt: "Analytics dashboard overview" },
    phone: { src: "/img/analytics-mobile.webp", alt: "Analytics dashboard on mobile" }
  },
  {
    number: "04",
    kind: "Back end",
    title: "GameStore Minimal API",
    description: "A lean REST API showing clean backend architecture for a small storefront.",
    repo: "https://github.com/KacperDula/GameStore-Minimal-API",
    stack: ["ASP.NET Core", "EF Core", "SQLite"]
  }
];

export const experience = [
  { role: "AI Consultant · Software Engineer", org: "G-LOGIC S.A. · Nova Constructions group", period: "2026 → now" },
  { role: "Software Engineer, team lead", org: "Stealth startup · hotel operations SaaS", period: "Feb – Aug 2026" },
  { role: "Hospitality, while studying", org: "Athens · teamwork under pressure", period: "2020 – 2025" }
];

export const toolkit = [
  { group: "Build", items: "C# / .NET 9, TypeScript, React, Next.js, ASP.NET Core" },
  { group: "Secure", items: "JWT + 2FA, RBAC, CSRF, rate limiting, CSP / HSTS" },
  { group: "Data and AI", items: "PostgreSQL, Drizzle, SQL Server, Pandas, scikit-learn" },
  { group: "Ship", items: "Terraform, Docker, Azure, GitHub Actions" }
];

export const education = [
  { title: "BSc Computer Science, 2:1", where: "University of Derby, Athens · 2025" },
  { title: "IT Applications Developer", where: "Athens Univ. of Economics and Business · 2026" }
];

export const languages = [
  { name: "Polish", level: "native" },
  { name: "Greek", level: "native" },
  { name: "English", level: "fluent" }
];
