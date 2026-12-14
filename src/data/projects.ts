export type ProjectCategory =
  | "AI Safety & Guardrails"
  | "Healthcare & Public Interest"
  | "Backend & Data";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  categories: ProjectCategory[];
  featured?: boolean;
  liveUrl: string;
  liveLabel: string;
  repoUrl: string;
  screenshot: string;
  logo?: string;
  accentHex: string;
  stack: string[];
  proofHeadline: string;
  metrics: ProjectMetric[];
  problem: string;
  architecture: string[];
}

export const PROFILE = {
  name: "Desmond Eguono",
  role: "Backend, Security & AI Systems Engineer",
  headline: "Deterministic guardrails for probabilistic AI and multi-tenant systems.",
  bio: "I build production software where correctness and security are enforced by architecture, not hope: exact constraint solvers instead of LLM-guessed schedules, sub-5ms edge firewalls in front of AI agents, zero-row-exfiltration browser analytics, and PostgreSQL FORCE ROW LEVEL SECURITY instead of application-level WHERE clauses.",
  engineeringOrigin:
    "My B.Eng. in Polymer Engineering (Ahmadu Bello University, Zaria) trained me to think in hard process constraints, safety interlocks, and failure modes. That discipline carries directly into how I design, test, and ship software.",
  email: "nicelydes@gmail.com",
  github: "https://github.com/Desmond-Ed",
  linkedin: "https://www.linkedin.com/in/desmond-eguono-9065ab317",
  openTo: "Backend, Full-Stack, AI Infrastructure, Security Engineering, and Data Engineering roles & fellowships",
};

export const HERO_STATS = [
  { value: "7", label: "Live Production Systems", detail: "Cloudflare, Vercel, GitHub Pages, BigQuery" },
  { value: "15 / 15", label: "SQL AST Injections Blocked", detail: "0 retries on policy reject (QuarryLocal)" },
  { value: "22 / 22", label: "Exact CP-SAT Solves", detail: "0% hard violations, 53.7ms mean (CadenceSAT)" },
  { value: "18,204", label: "openFDA Recalls Indexed", detail: "Weekly automated sync (recall-watch)" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "quarry-local",
    name: "QuarryLocal",
    tagline: "Zero-Upload, Local-First Data Workbench",
    summary:
      "Browser-native DuckDB-WASM workbench that lets clinics and lean teams query sensitive spreadsheets in plain language without uploading a single raw row to third-party servers.",
    categories: ["AI Safety & Guardrails", "Healthcare & Public Interest", "Backend & Data"],
    featured: true,
    liveUrl: "https://quarry-local.sluicewall.workers.dev",
    liveLabel: "Open Live Workbench",
    repoUrl: "https://github.com/Desmond-Ed/quarry-local",
    screenshot: "/screenshots/quarry-local.png",
    logo: "/logos/quarry-local.png",
    accentHex: "#06B6D4",
    stack: ["DuckDB-WASM", "TypeScript", "React", "Cloudflare Workers", "Hono", "node-sql-parser"],
    proofHeadline: "15/15 adversarial SQL AST blocks (0 retries), 30/30 analytical pass rate, 0 raw cell leaks",
    metrics: [
      { label: "Adversarial SQL AST Block Precision", value: "15/15 (100%)" },
      { label: "Analytical Query AST Pass Rate", value: "30/30 (100%)" },
      { label: "Self-Healing Recovery (<= 2 retries)", value: "5/5 (100%)" },
      { label: "Max Outbound Schema Payload", value: "1,125 bytes" },
      { label: "Raw Row Exfiltration", value: "0 bytes" },
    ],
    problem:
      "Small clinics and community organizations want plain-language answers from spreadsheets, but HIPAA compliance and tight budgets prevent uploading raw records to consumer AI services without a BAA.",
    architecture: [
      "All query execution stays inside the user's browser via a @duckdb/duckdb-wasm Web Worker ($0 analytical server compute).",
      "Zero-row schema serializer sends only column names, DuckDB types, null rates, and min/max bounds (1,125 bytes max, 0 raw cell leaks).",
      "Dual-layer SQL AST guardrail strips comments, rejects stacked statements, DDL/DML, pragmas, and external file/HTTP reads before execution.",
      "Separates safety from usability: aborts immediately (0 retries) on security violations, while harmless binder/syntax errors enter a bounded 2-step repair loop.",
    ],
  },
  {
    id: "veri-ward",
    name: "VeriWard",
    tagline: "Multi-Tenant Healthcare Compliance & Security Engine",
    summary:
      "Clinic and vendor compliance platform enforcing tenant isolation directly inside PostgreSQL 16 via FORCE ROW LEVEL SECURITY, anti-escalation RBAC, and a SHA-256 hash-chained audit ledger.",
    categories: ["Healthcare & Public Interest", "Backend & Data"],
    liveUrl: "https://veri-ward.vercel.app",
    liveLabel: "Launch Live App",
    repoUrl: "https://github.com/Desmond-Ed/veri-ward",
    screenshot: "/screenshots/veri-ward.png",
    logo: "/logos/veri-ward.png",
    accentHex: "#10B981",
    stack: ["Next.js 15", "PostgreSQL 16", "FORCE RLS", "Drizzle ORM", "TypeScript", "Semgrep"],
    proofHeadline: "SEC-01..SEC-05 adversarial breach suite, Semgrep tenant-isolation rules, SHA-256 audit chain",
    metrics: [
      { label: "Tenant Isolation Layer", value: "PostgreSQL FORCE RLS" },
      { label: "Adversarial Breach Suite", value: "SEC-01..SEC-05" },
      { label: "Audit Trail Integrity", value: "SHA-256 Hash Chain" },
      { label: "Browser Hardening", value: "Nonce-Based OWASP CSP" },
    ],
    problem:
      "Multi-tenant healthcare SaaS apps often rely on application-level WHERE clauses that fail silently when a single query omits a tenant filter, risking cross-clinic PHI and BAA leakage.",
    architecture: [
      "Pushes tenant isolation down to the database engine using PostgreSQL 16 FORCE ROW LEVEL SECURITY policies bound to session context.",
      "Anti-escalation RBAC matrix separates Clinic Admin, Auditor, and External Vendor scopes with server-side permission checks.",
      "Immutable SHA-256 hash-chained audit ledger detects tampering across vendor assessments and BAA status changes.",
      "Static Semgrep tenant-isolation rules and adversarial breach tests verify isolation in CI.",
    ],
  },
  {
    id: "sluice-wall",
    name: "SluiceWall",
    tagline: "MCP Agent Firewall & HITL Command Center",
    summary:
      "Sub-5ms Cloudflare Workers edge proxy sitting in front of Model Context Protocol (MCP) tool servers to block header smuggling, tool rug-pulls, DLP secret leaks, and prompt injection.",
    categories: ["AI Safety & Guardrails", "Backend & Data"],
    liveUrl: "https://sluicewall-proxy.sluicewall.workers.dev",
    liveLabel: "Open Live Demo",
    repoUrl: "https://github.com/Desmond-Ed/sluice-wall",
    screenshot: "/screenshots/sluice-wall.png",
    logo: "/logos/sluice-wall.png",
    accentHex: "#10B981",
    stack: ["Cloudflare Workers", "TypeScript", "MCP", "Upstash Redis", "Neon Postgres", "React"],
    proofHeadline: "RT-01..RT-06 red-team suite inside workerd, <5ms edge inspection, digest-bound HITL approvals",
    metrics: [
      { label: "Red-Team Attack Suite", value: "RT-01..RT-06 Passing" },
      { label: "Edge Proxy Overhead", value: "< 5 ms" },
      { label: "Unit & Red-Team Tests", value: "63 / 63 Passing" },
      { label: "Approval Binding", value: "Cryptographic Digest" },
    ],
    problem:
      "Autonomous AI agents calling external MCP tools are vulnerable to tool definition rug-pulls, hidden prompt injection in tool outputs, credential exfiltration, and unreviewed destructive actions.",
    architecture: [
      "Inspects every JSON-RPC MCP request and response at the Cloudflare edge before payloads reach upstream tools or models.",
      "Pins tool schemas by cryptographic hash to detect and block silent server-side tool rug-pulls.",
      "Enforces digest-bound Human-in-the-Loop (HITL) holds for high-risk tool invocations and scrubs DLP secret patterns.",
      "Records every allow, hold, and block decision to a verifiable SHA-256 hash-chained audit ledger.",
    ],
  },
  {
    id: "cadence-sat",
    name: "CadenceSAT",
    tagline: "Neuro-Symbolic Constraint Scheduler",
    summary:
      "Compiles natural-language scheduling policies into typed ConstraintIR and solves mathematically exact fleet and clinic nurse schedules using Google OR-Tools CP-SAT.",
    categories: ["AI Safety & Guardrails", "Healthcare & Public Interest"],
    liveUrl: "https://cadence-sat.pages.dev",
    liveLabel: "Open Live Scheduler",
    repoUrl: "https://github.com/Desmond-Ed/cadence-sat",
    screenshot: "/screenshots/cadence-sat.png",
    logo: "/logos/cadence-sat.png",
    accentHex: "#6366F1",
    stack: ["FastAPI", "Python", "OR-Tools CP-SAT", "Pydantic v2", "React", "Cloudflare Pages"],
    proofHeadline: "22/22 feasible scenarios solved (0% hard violations vs 100% greedy), 8/8 exact conflict cores",
    metrics: [
      { label: "Feasible Scenarios Solved", value: "22 / 22 (100%)" },
      { label: "Hard Constraint Violations", value: "0% (vs 100% greedy)" },
      { label: "Exact Conflict Cores Found", value: "8 / 8 (100%)" },
      { label: "Mean Solve Latency", value: "53.7 ms" },
    ],
    problem:
      "LLMs hallucinate when asked to generate multi-constraint shift or dispatch schedules directly, silently violating federal rest gaps, license requirements, or availability windows.",
    architecture: [
      "Separates intent parsing from optimization: natural-language policies compile into strict Pydantic v2 ConstraintIR schemas.",
      "Google OR-Tools CP-SAT solves exact assignments across 7-day shift matrices with zero hard constraint violations.",
      "When rules conflict, the solver extracts minimal unsatisfiable conflict cores so operators see exactly which rules collide.",
      "Exports verified schedules directly to CSV and iCalendar (.ics) formats.",
    ],
  },
  {
    id: "recall-watch",
    name: "recall-watch",
    tagline: "openFDA Drug Recall Explorer",
    summary:
      "Fast, local-first search and monitoring over 18,204+ openFDA drug enforcement recalls across Class I, II, and III severity tiers with browser-local drug watchlists.",
    categories: ["Healthcare & Public Interest"],
    liveUrl: "https://desmond-ed.github.io/recall-watch/",
    liveLabel: "Open Live Explorer",
    repoUrl: "https://github.com/Desmond-Ed/recall-watch",
    screenshot: "/screenshots/recall-watch.png",
    logo: "/logos/recall-watch.png",
    accentHex: "#0D5C46",
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "GitHub Pages", "openFDA API"],
    proofHeadline: "18,204 openFDA drug recalls indexed, automated weekly refresh, 44/44 frontend tests passing",
    metrics: [
      { label: "Indexed Drug Recalls", value: "18,204" },
      { label: "Refresh Cadence", value: "Weekly Automated CI" },
      { label: "Initial Critical Feed", value: "Top 10 Class I & II" },
      { label: "Web Test Suite", value: "44 / 44 Passing" },
    ],
    problem:
      "Clinicians, pharmacists, and patients need quick visibility into active Class I and Class II drug recalls without navigating slow government search tables or creating accounts.",
    architecture: [
      "Weekly GitHub Actions pipeline syncs openFDA enforcement records into PostgreSQL, validates a compact v2 static snapshot, and deploys to GitHub Pages.",
      "Auto-loads the 10 most recent ongoing Class I and Class II recalls immediately on mount with instant client-side filtering.",
      "Persists custom drug watchlists in local browser storage with zero server tracking or login friction.",
    ],
  },
  {
    id: "employee-management",
    name: "Employee Management",
    tagline: "Role-Based Personnel Ledger",
    summary:
      "Multi-role (Admin, HR, Employee) HRIS platform featuring server-resolved RBAC, atomic leave accounting, Celery payroll PDF generation, and forensic before/after audit diffs.",
    categories: ["Backend & Data"],
    liveUrl: "https://employee-management-woad-seven.vercel.app",
    liveLabel: "Open Live Portal",
    repoUrl: "https://github.com/Desmond-Ed/employee-management",
    screenshot: "/screenshots/employee-management.png",
    accentHex: "#6366F1",
    stack: ["Django", "Django REST Framework", "PostgreSQL", "Celery", "React", "JWT"],
    proofHeadline: "Full pytest + Vitest (77/77) CI gate, rotating/blacklisted JWTs, atomic leave transactions",
    metrics: [
      { label: "Frontend Test Suite", value: "77 / 77 Passing" },
      { label: "Auth Security", value: "Rotating + Blacklisted JWT" },
      { label: "Leave Accounting", value: "Atomic DB Transactions" },
      { label: "Auditability", value: "Forensic Field Diffs" },
    ],
    problem:
      "Internal personnel tools frequently suffer from privilege leaks between HR and staff views, race conditions in leave balance updates, and opaque payroll record changes.",
    architecture: [
      "Enforces server-resolved role permissions across Admin, HR, and Employee endpoints with rotating and blacklisted JWT refresh tokens.",
      "Executes leave approvals inside atomic database transactions to guarantee balance integrity under concurrent requests.",
      "Generates downloadable payroll PDFs asynchronously and logs structured forensic diffs for sensitive personnel mutations.",
    ],
  },
  {
    id: "marketing-data-pipeline",
    name: "Marketing Data Pipeline",
    tagline: "Automated HubSpot to BigQuery ETL",
    summary:
      "Daily scheduled Node.js ETL pipeline extracting HubSpot CRM contacts behind automated quality gates, SHA-256 email pseudonymization, partitioned BigQuery tables, and aggregate-only BI publishing.",
    categories: ["Backend & Data"],
    liveUrl: "https://datastudio.google.com/reporting/f517ada2-4800-4078-92be-2926c07fe757",
    liveLabel: "View Live Dashboard",
    repoUrl: "https://github.com/Desmond-Ed/marketing-data-pipeline",
    screenshot: "/screenshots/marketing-data-pipeline.png",
    accentHex: "#0284C7",
    stack: ["Node.js", "Google BigQuery", "GoogleSQL", "Google Sheets API", "Looker Studio", "GitHub Actions"],
    proofHeadline: "Daily 05:15 UTC automated runs passing continuously, 19/19 Vitest tests, aggregate-only BI boundary",
    metrics: [
      { label: "Scheduled Execution", value: "Daily 05:15 UTC" },
      { label: "Automated Unit Tests", value: "19 / 19 Passing" },
      { label: "Reject-Rate Quality Gate", value: "<= 20% Threshold" },
      { label: "BI Privacy Boundary", value: "Aggregate-Only Tabs" },
    ],
    problem:
      "Connecting BI dashboards directly to raw CRM tables exposes contact PII and warehouse credentials to the reporting layer while silently propagating malformed records.",
    architecture: [
      "Paginated HubSpot v3 extractor with Retry-After and exponential backoff feeds strict validation and deduplication quality gates.",
      "Stores SHA-256 email hashes and domains in idempotent day-partitioned BigQuery tables (WRITE_TRUNCATE) without persisting raw email addresses.",
      "Publishes only pre-aggregated BigQuery SQL reporting models to Google Sheets for Looker Studio, keeping raw records and credentials out of BI.",
    ],
  },
];

export const ENGINEERING_PILLARS = [
  {
    number: "01",
    title: "Never trust probabilistic outputs blindly",
    body: "LLMs translate human intent; deterministic engines (OR-Tools CP-SAT, dual-layer SQL AST parsers, Pydantic/Zod strict schemas, and policy evaluators) validate and execute.",
  },
  {
    number: "02",
    title: "Push invariants down to the lowest layer",
    body: "Tenant isolation belongs in PostgreSQL FORCE RLS, audit integrity belongs in SHA-256 hash chains and database triggers, and secret scrubbing belongs at the edge before requests leave the perimeter.",
  },
  {
    number: "03",
    title: "Prove it with adversarial tests and live deploys",
    body: "Every flagship system ships with reproducible benchmarks or adversarial breach suites (RT-*, SEC-*, SQL AST injection suites) and runs live on low-cost cloud and edge infrastructure.",
  },
];

export const STACK_GROUPS = [
  {
    title: "Languages",
    items: ["TypeScript", "Python", "SQL (PostgreSQL & GoogleSQL)", "JavaScript"],
  },
  {
    title: "Backend & Edge",
    items: ["Cloudflare Workers / Pages", "Node.js", "Hono", "FastAPI", "Django / DRF", "Next.js App Router", "Express"],
  },
  {
    title: "Data & Storage",
    items: ["PostgreSQL (FORCE RLS, pgvector)", "DuckDB-WASM", "Google BigQuery", "Upstash Redis", "Drizzle ORM"],
  },
  {
    title: "Verification & Infra",
    items: ["Google OR-Tools CP-SAT", "Pytest & Vitest", "Semgrep", "Docker", "GitHub Actions"],
  },
];
