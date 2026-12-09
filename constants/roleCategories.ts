/**
 * Role (profession) registry: the ONE place to add or describe a role.
 *
 * Derived from this file:
 * - routes, 404s and 308 redirects    (lib/seo/categories.ts -> PROFESSION_CATEGORIES)
 * - static params, sitemap, metadata, breadcrumbs for /interview/by-profession/<slug>
 * - the /interview/by-profession career-path browser (lib/interview/roleCatalog.ts)
 * - landing / auth-page role lists     (constants/index.ts -> `professions`)
 *
 * Availability is NOT stored here: the browse page derives it from the live
 * question count in `professionquestions`, so a role becomes "Available" as
 * soon as questions are published, with no code change.
 *
 * Pure data, no imports: safe to use from server, client and unit tests.
 */

export type RoleGroupId =
  | "web-software"
  | "cloud-devops"
  | "data-ai"
  | "security-quality"
  | "enterprise"
  | "design-product";

/**
 * Icon keys for the browse page. Plain strings so this file stays import-free;
 * app/(root)/interview/by-profession/_components/careerIcons.ts maps each key
 * to a Lucide icon (exhaustively, so a new key fails type-checking until mapped).
 */
export type CareerGlyph =
  // categories
  | "code-xml"
  | "cloud-cog"
  | "brain-circuit"
  | "shield-check"
  | "network"
  | "palette"
  // roles
  | "panels-top-left"
  | "server"
  | "layers"
  | "terminal"
  | "smartphone"
  | "infinity"
  | "cloud"
  | "activity"
  | "chart-column"
  | "flask-conical"
  | "database"
  | "bot"
  | "lock"
  | "bug"
  | "test-tube"
  | "share-2"
  | "workflow"
  | "pen-tool"
  | "component";

export interface RoleGroup {
  /** Also the `?category=` value on /interview/by-profession. Never change once live. */
  id: RoleGroupId;
  name: string;
  /** Short label for compact links. */
  shortName: string;
  description: string;
  glyph: CareerGlyph;
}

export const ROLE_GROUPS: RoleGroup[] = [
  {
    id: "web-software",
    name: "Web & Software Development",
    shortName: "Web & Software",
    description:
      "Interfaces, APIs, and the applications that tie them together, from browser to server to app store.",
    glyph: "code-xml",
  },
  {
    id: "cloud-devops",
    name: "Cloud, DevOps & Infrastructure",
    shortName: "Cloud & DevOps",
    description:
      "Pipelines, platforms, and production: shipping software and keeping it fast, safe, and online.",
    glyph: "cloud-cog",
  },
  {
    id: "data-ai",
    name: "Data & Artificial Intelligence",
    shortName: "Data & AI",
    description:
      "From SQL and dashboards to pipelines and machine learning models that learn from data.",
    glyph: "brain-circuit",
  },
  {
    id: "security-quality",
    name: "Cybersecurity & Quality",
    shortName: "Security & QA",
    description:
      "Defending systems against threats and proving software works before users find out it does not.",
    glyph: "shield-check",
  },
  {
    id: "enterprise",
    name: "Enterprise & Integration",
    shortName: "Enterprise",
    description:
      "Platform specialists who connect, extend, and automate the systems large organizations run on.",
    glyph: "network",
  },
  {
    id: "design-product",
    name: "Design & Product",
    shortName: "Design",
    description:
      "Research, interaction, and visual design: shaping products people find useful and easy to use.",
    glyph: "palette",
  },
];

interface RoleMetadata {
  /** Display name for titles, H1s, breadcrumbs and cards. */
  name: string;
  group: RoleGroupId;
  /** One or two sentences on what the role does and what its interviews cover. */
  description: string;
  /** One short line for the compact browse-page card (about 90 characters max). */
  tagline: string;
  /** Lucide icon key for the browse-page card. */
  glyph: CareerGlyph;
  /** Other names people search for (job-title variants, abbreviations). */
  aliases: string[];
  /** Curated skills / technologies interviews for this role commonly cover. Used by search. */
  skills: string[];
  /** Icon path under /public. Optional for proposed roles (a generic icon is shown). */
  icon?: string;
}

export interface RoleConfig extends RoleMetadata {
  /** URL segment: /interview/by-profession/<slug>. Never change once live. */
  slug: string;
  /** Exact `category` value stored in MongoDB (`professionquestions`). Never change once live. */
  dbCategory: string;
  icon: string;
  /**
   * Curated "featured career path" on the browse page. Only shown as featured
   * while the role has published questions. Not an engagement claim.
   */
  featured?: boolean;
  /**
   * Static flag used by the landing and sign-up pages, which render without a
   * database read. Must match roles that have published questions (verified
   * 2026-12-02: frontend, backend, fullstack, sp, mulesoft). The browse page
   * and the homepage role grid ignore it and use live counts instead.
   */
  launched?: boolean;
}

/** Metadata-only role: no route, no database category, never linked. */
export interface ProposedRoleConfig extends RoleMetadata {
  /** Stable key for React lists and tests. Not a URL. */
  id: string;
}

/**
 * Existing roles. Order is the display order within a group (existing roles
 * are listed before proposed ones in the same group).
 * Every entry has a live route; slugs and dbCategory values must not change.
 */
export const ROLE_REGISTRY: RoleConfig[] = [
  {
    slug: "frontend",
    dbCategory: "frontend",
    name: "Frontend Developer",
    group: "web-software",
    icon: "/icons/profession/frontend.svg",
    tagline: "Build fast, accessible interfaces with HTML, CSS, JavaScript, and modern frameworks.",
    glyph: "panels-top-left",
    description:
      "Builds the interfaces users see and use. Interviews cover HTML, CSS, JavaScript, frameworks, performance, and accessibility.",
    aliases: ["front end", "front-end", "ui developer", "web developer"],
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Angular", "Vue", "Next.js", "Accessibility", "Web performance", "Browser"],
    featured: true,
    launched: true,
  },
  {
    slug: "backend",
    dbCategory: "backend",
    name: "Backend Developer",
    group: "web-software",
    icon: "/icons/profession/backend.svg",
    tagline: "Design APIs, data models, and services that scale under real traffic.",
    glyph: "server",
    description:
      "Designs server-side logic, data storage, and APIs. Interviews cover API design, databases, caching, and scalability.",
    aliases: ["back end", "back-end", "server-side developer", "api developer"],
    skills: ["REST APIs", "API design", "GraphQL", "Node.js", "Java", "Python", "SQL", "Databases", "Caching", "Microservices", "Authentication"],
    featured: true,
    launched: true,
  },
  {
    slug: "fullstack",
    dbCategory: "fullstack",
    name: "Full-Stack Developer",
    group: "web-software",
    icon: "/icons/profession/fullstack.svg",
    tagline: "Connect UI, APIs, and databases into complete, working products.",
    glyph: "layers",
    description:
      "Works across the frontend and backend. Interviews cover UI frameworks, APIs, databases, and how the pieces fit together.",
    aliases: ["full stack", "fullstack", "full-stack engineer", "mern", "mean"],
    skills: ["JavaScript", "TypeScript", "React", "Node.js", "Next.js", "REST APIs", "SQL", "MongoDB", "System design"],
    featured: true,
    launched: true,
  },
  {
    slug: "software",
    dbCategory: "software",
    name: "Software Engineer",
    group: "web-software",
    icon: "/icons/profession/software.svg",
    tagline: "Data structures, algorithms, design, and testing across the whole lifecycle.",
    glyph: "terminal",
    description:
      "Designs and builds software across the development lifecycle. Interviews cover data structures, algorithms, design, and testing.",
    aliases: ["swe", "software developer", "programmer", "developer"],
    skills: ["Data structures", "Algorithms", "Object-oriented design", "System design", "Testing", "Git", "Java", "Python"],
    featured: true,
  },
  {
    slug: "mobile",
    dbCategory: "mobile",
    name: "Mobile Developer",
    group: "web-software",
    icon: "/icons/profession/mobile.svg",
    tagline: "Ship iOS, Android, and cross-platform apps that work well offline.",
    glyph: "smartphone",
    description:
      "Builds apps for iOS and Android. Interviews cover platform APIs, app lifecycle, offline data, and cross-platform frameworks.",
    aliases: ["ios developer", "android developer", "app developer"],
    skills: ["iOS", "Android", "Swift", "Kotlin", "React Native", "Flutter", "Mobile UI"],
  },
  {
    slug: "devops",
    dbCategory: "devops",
    name: "DevOps Engineer",
    group: "cloud-devops",
    icon: "/icons/profession/devops.svg",
    tagline: "Automate CI/CD, containers, and infrastructure as code.",
    glyph: "infinity",
    description:
      "Automates build, deployment, and infrastructure. Interviews cover CI/CD, containers, infrastructure as code, and monitoring.",
    aliases: ["dev ops", "platform engineer", "build engineer", "release engineer"],
    skills: ["CI/CD", "Docker", "Kubernetes", "Terraform", "AWS", "Azure", "Linux", "Monitoring", "Git"],
    featured: true,
  },
  {
    slug: "cloud",
    dbCategory: "cloud",
    name: "Cloud Engineer",
    group: "cloud-devops",
    icon: "/icons/profession/cloud.svg",
    tagline: "Architect secure, cost-aware infrastructure on AWS, Azure, and GCP.",
    glyph: "cloud",
    description:
      "Designs and operates cloud infrastructure. Interviews cover cloud services, networking, security, and cost-aware architecture.",
    aliases: ["cloud architect", "aws engineer", "azure engineer", "gcp engineer"],
    skills: ["AWS", "Azure", "GCP", "Networking", "IAM", "Serverless", "Terraform", "Kubernetes"],
  },
  {
    slug: "data-analytics",
    dbCategory: "Data Analytics",
    name: "Data Analyst",
    group: "data-ai",
    icon: "/icons/profession/data-analytics.svg",
    tagline: "Turn business data into answers with SQL, spreadsheets, and dashboards.",
    glyph: "chart-column",
    description:
      "Turns business data into reports and decisions. Interviews cover SQL, spreadsheets, dashboards, and analytical reasoning.",
    aliases: ["data analytics", "business analyst", "bi analyst"],
    skills: ["SQL", "Excel", "Power BI", "Tableau", "Statistics", "Data visualization", "Python"],
  },
  {
    slug: "datascience",
    dbCategory: "datascience",
    name: "Data Scientist",
    group: "data-ai",
    icon: "/icons/profession/data.svg",
    tagline: "Statistics, experiments, and machine learning models in Python.",
    glyph: "flask-conical",
    description:
      "Uses statistics and machine learning to answer questions with data. Interviews cover modeling, experimentation, and Python.",
    aliases: ["data science", "ml scientist"],
    skills: ["Python", "Statistics", "Machine learning", "Pandas", "SQL", "A/B testing", "Data visualization"],
    featured: true,
  },
  {
    slug: "cybersecurity",
    dbCategory: "cybersecurity",
    name: "Cybersecurity Specialist",
    group: "security-quality",
    icon: "/icons/profession/cybersecurity.svg",
    tagline: "Vulnerabilities, network security, and incident response fundamentals.",
    glyph: "lock",
    description:
      "Protects systems and networks from threats. Interviews cover security fundamentals, common vulnerabilities, and incident response.",
    aliases: ["security engineer", "security analyst", "infosec", "appsec"],
    skills: ["Network security", "OWASP", "Penetration testing", "Cryptography", "IAM", "Incident response"],
  },
  {
    slug: "sp",
    dbCategory: "sp",
    name: "SharePoint Developer",
    group: "enterprise",
    icon: "/icons/profession/sharepoint.svg",
    tagline: "SPFx, permissions, lists, and Microsoft 365 integrations.",
    glyph: "share-2",
    description:
      "Builds and customizes SharePoint and Microsoft 365 solutions. Interviews cover SPFx, permissions, lists, and integrations.",
    aliases: ["sharepoint", "spfx developer", "microsoft 365 developer", "m365"],
    skills: ["SharePoint Online", "SPFx", "Power Automate", "Microsoft Graph", "TypeScript", "React", "PnP"],
    launched: true,
  },
  {
    slug: "mulesoft",
    dbCategory: "mulesoft",
    name: "MuleSoft Developer",
    group: "enterprise",
    icon: "/icons/profession/mulesoft.svg",
    tagline: "API-led connectivity, DataWeave, and error handling on Anypoint.",
    glyph: "workflow",
    description:
      "Builds integrations on the MuleSoft Anypoint Platform. Interviews cover API-led connectivity, DataWeave, and error handling.",
    aliases: ["mulesoft", "integration developer", "anypoint"],
    skills: ["Anypoint Platform", "DataWeave", "API-led connectivity", "RAML", "REST APIs", "Integration patterns"],
    launched: true,
  },
  {
    slug: "uiux",
    dbCategory: "uiux",
    name: "UI/UX Designer",
    group: "design-product",
    icon: "/icons/profession/uiux.svg",
    tagline: "User research, interaction design, prototyping, and design systems.",
    glyph: "pen-tool",
    description:
      "Designs usable, accessible interfaces. Interviews cover user research, interaction design, prototyping, and design systems.",
    aliases: ["ui designer", "ux designer", "ui ux", "interaction designer"],
    skills: ["Figma", "User research", "Wireframing", "Prototyping", "Design systems", "Accessibility", "Usability testing"],
  },
];

/**
 * Proposed roles: metadata only. They appear as "Coming soon" cards inside
 * their career category on the browse page and are never linked. Promoting one means moving it into
 * ROLE_REGISTRY with a slug and dbCategory once questions exist.
 */
export const PROPOSED_ROLES: ProposedRoleConfig[] = [
  {
    id: "sre",
    name: "Site Reliability Engineer",
    group: "cloud-devops",
    tagline: "SLOs, observability, and incident management for production systems.",
    glyph: "activity",
    description: "Keeps production systems reliable through automation, observability, and incident management.",
    aliases: ["sre", "reliability engineer"],
    skills: ["SLOs", "Observability", "Incident response", "Kubernetes", "Linux", "On-call"],
  },
  {
    id: "data-engineer",
    name: "Data Engineer",
    group: "data-ai",
    tagline: "Pipelines, warehouses, and streaming that make data usable at scale.",
    glyph: "database",
    description: "Builds the pipelines and storage that make data usable at scale.",
    aliases: ["etl developer", "big data engineer"],
    skills: ["SQL", "ETL", "Spark", "Airflow", "Data warehousing", "Kafka", "Python"],
  },
  {
    id: "ml-engineer",
    name: "Machine Learning Engineer",
    group: "data-ai",
    tagline: "Take models from notebook to production with MLOps and LLMs.",
    glyph: "bot",
    description: "Takes machine learning models from experiments into production systems.",
    aliases: ["ml engineer", "ai engineer", "mle"],
    skills: ["Machine learning", "Python", "PyTorch", "TensorFlow", "MLOps", "LLMs"],
  },
  {
    id: "qa-engineer",
    name: "QA Engineer",
    group: "security-quality",
    tagline: "Test planning, regression, and bug reporting that keeps releases safe.",
    glyph: "bug",
    description: "Plans and runs testing to make sure software meets its requirements.",
    aliases: ["quality assurance", "tester", "software tester", "qa analyst"],
    skills: ["Test planning", "Manual testing", "Bug reporting", "Regression testing", "API testing"],
  },
  {
    id: "automation-test-engineer",
    name: "Automation Test Engineer",
    group: "security-quality",
    tagline: "Automated suites with Playwright, Cypress, and Selenium in CI.",
    glyph: "test-tube",
    description: "Builds automated test suites that run in CI to catch regressions early.",
    aliases: ["sdet", "test automation", "automation qa"],
    skills: ["Selenium", "Cypress", "Playwright", "Jest", "CI/CD", "API testing"],
  },
  {
    id: "product-designer",
    name: "Product Designer",
    group: "design-product",
    tagline: "End-to-end feature design, from problem framing to shipped UI.",
    glyph: "component",
    description: "Owns the end-to-end design of product features, from problem framing to shipped UI.",
    aliases: ["product design", "ux designer"],
    skills: ["Figma", "Product thinking", "User research", "Prototyping", "Design systems"],
  },
];
