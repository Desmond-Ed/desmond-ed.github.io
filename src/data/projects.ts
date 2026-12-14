export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  roleTag: string;
  tagline: string;
  summary: string;
  tier: "flagship" | "additional";
  liveUrl: string;
  liveLabel: string;
  repoUrl: string;
  screenshot: string;
  logo?: string;
  accentHex: string;
  stack: string[];
  headlineMetric: string;
  metrics: ProjectMetric[];
  challenge: string;
  contribution: string[];
  whatTestingProved: string;
}

export const PROFILE = {
  name: "Desmond Eguono",
  eyebrow: "Backend, Security & AI Systems Engineer",
  heroHeadline: "I build deterministic AI guardrails and privacy-first software.",
  heroSubheadline:
    "Building open-source, local-first AI tools, compliance backends, and security guardrails designed for healthcare clinics, nonprofits, and lean teams.",
  engineeringOrigin:
    "My B.Eng. in Polymer Engineering (Ahmadu Bello University, Zaria) trained me to think in hard process constraints, safety interlocks, and failure modes. I bring that same engineering discipline to backend systems, database isolation, and AI safety.",
  email: "nicelydes@gmail.com",
  resumeUrl: "/Desmond_Eguono_Resume.pdf",
  github: "https://github.com/Desmond-Ed",
  linkedin: "https://www.linkedin.com/in/desmond-eguono-9065ab317",
  openTo:
    "Backend, AI Infrastructure, Security Engineering, and Full-Stack roles or fellowships",
};

export const PROOF_STRIP = [
  { value: "DuckDB-WASM & SQL AST", label: "Browser-local analytics with zero raw-row uploads" },
  { value: "PostgreSQL FORCE RLS", label: "Engine-enforced tenant isolation & SHA-256 chains" },
  { value: "OR-Tools CP-SAT", label: "Exact constraint scheduling with conflict cores" },
  { value: "18,204 openFDA Recalls", label: "Weekly automated sync & local watchlist explorer" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "quarry-local",
    name: "QuarryLocal",
    roleTag: "AI Safety & Local-First Analytics",
    tagline: "Zero-Upload Browser Data Workbench",
    summary:
      "Lets small clinics and community teams query sensitive spreadsheets in plain English via DuckDB-WASM without uploading a single raw row to third-party servers.",
    tier: "flagship",
    liveUrl: "https://quarry-local.sluicewall.workers.dev",
    liveLabel: "Try Live Workbench",
    repoUrl: "https://github.com/Desmond-Ed/quarry-local",
    screenshot: "/screenshots/quarry-local.png",
    logo: "/logos/quarry-local.png",
    accentHex: "#06B6D4",
    stack: ["DuckDB-WASM", "TypeScript", "React", "Cloudflare Workers", "Hono"],
    headlineMetric: "15/15 SQL injections blocked · 30/30 AST-validated · <1.2 KB metadata",
    metrics: [
      { label: "Adversarial SQL Blocks", value: "15 / 15 (0 retries)" },
      { label: "Analytical Queries AST-Validated", value: "30 / 30" },
      { label: "Self-Heal Recovery (<=2 retries)", value: "5 / 5" },
      { label: "Max Outbound Schema Payload", value: "1,125 bytes (0 raw rows)" },
    ],
    challenge:
      "Small clinics and lean teams want plain-language answers from spreadsheets, but HIPAA rules and tight budgets prevent uploading raw records to consumer AI services without a BAA.",
    contribution: [
      "Built a zero-row schema serializer that shares only column names, DuckDB types, null rates, and min/max bounds (under 1.2 KB).",
      "Engineered a dual-layer SQL AST guardrail (comment-stripping lexer + node-sql-parser walk) blocking DDL, DML, pragmas, and external file or HTTP reads before execution.",
      "Separated safety from usability: aborts immediately (0 retries) on policy violations while routing harmless syntax or schema errors into a bounded 2-step repair loop.",
      "Deployed with $0 analytical server compute by running all SQL inside a browser DuckDB-WASM Web Worker.",
    ],
    whatTestingProved:
      "Prompt tuning alone could not make AI-generated SQL safe. Separating deterministic policy rejection (0 retries) from harmless query repair (<=2 retries) turned an unpredictable model into dependable software for non-specialists.",
  },
  {
    id: "veri-ward",
    name: "VeriWard",
    roleTag: "Healthcare Compliance & Database Security",
    tagline: "Multi-Tenant Clinic & Vendor Compliance Engine",
    summary:
      "Continuous vendor risk assessment, automated BAA tracking, and SHA-256 hash-chained audit trails with tenant isolation enforced directly inside PostgreSQL 16.",
    tier: "flagship",
    liveUrl: "https://veri-ward.vercel.app",
    liveLabel: "Try Live Platform",
    repoUrl: "https://github.com/Desmond-Ed/veri-ward",
    screenshot: "/screenshots/veri-ward.png",
    logo: "/logos/veri-ward.png",
    accentHex: "#10B981",
    stack: ["Next.js 15", "PostgreSQL 16", "FORCE RLS", "Drizzle ORM", "Semgrep"],
    headlineMetric: "PostgreSQL FORCE RLS · SEC-01..05 breach suite · SHA-256 chain",
    metrics: [
      { label: "Tenant Isolation Layer", value: "PostgreSQL FORCE RLS" },
      { label: "Adversarial Breach Suite", value: "SEC-01..SEC-05" },
      { label: "Audit Ledger Integrity", value: "SHA-256 Hash Chain" },
      { label: "Browser Hardening", value: "Nonce OWASP CSP" },
    ],
    challenge:
      "Multi-tenant healthcare apps often depend on application-level WHERE clauses. One missed filter in a single endpoint can leak vendor BAAs and clinic compliance records across organizations.",
    contribution: [
      "Pushed tenant isolation down to PostgreSQL 16 using FORCE ROW LEVEL SECURITY bound to per-request session context.",
      "Implemented anti-escalation RBAC separating Clinic Admin, Auditor, and External Vendor permissions on the server.",
      "Built an immutable SHA-256 hash-chained audit ledger with client-verifiable integrity checks.",
      "Added custom Semgrep tenant-isolation rules and an adversarial breach suite (SEC-01..SEC-05) in CI.",
    ],
    whatTestingProved:
      "Even if an application route omits a tenant filter, PostgreSQL FORCE RLS blocks cross-tenant reads at the storage engine boundary, eliminating an entire class of silent data-leak bugs.",
  },
  {
    id: "sluice-wall",
    name: "SluiceWall",
    roleTag: "Agent Security & Edge Infrastructure",
    tagline: "MCP Agent Firewall & HITL Command Center",
    summary:
      "Sub-5ms Cloudflare Workers edge proxy that sits in front of MCP tool servers to block header smuggling, tool rug-pulls, DLP secret leaks, and prompt injection.",
    tier: "flagship",
    liveUrl: "https://sluicewall-proxy.sluicewall.workers.dev",
    liveLabel: "Try Attack Simulator",
    repoUrl: "https://github.com/Desmond-Ed/sluice-wall",
    screenshot: "/screenshots/sluice-wall.png",
    logo: "/logos/sluice-wall.png",
    accentHex: "#10B981",
    stack: ["Cloudflare Workers", "TypeScript", "MCP", "Upstash Redis", "Neon Postgres"],
    headlineMetric: "<5ms edge inspection · RT-01..06 passing · Digest-bound HITL",
    metrics: [
      { label: "Red-Team Attack Suite", value: "RT-01..RT-06 Passing" },
      { label: "Edge Proxy Overhead", value: "< 5 ms" },
      { label: "Automated Tests", value: "63 / 63 Passing" },
      { label: "Approval Security", value: "Cryptographic Digest" },
    ],
    challenge:
      "AI agents calling external MCP tools are exposed to silent tool definition rug-pulls, hidden prompt injection inside tool responses, secret exfiltration, and unreviewed destructive actions.",
    contribution: [
      "Built a Cloudflare Workers edge proxy inspecting JSON-RPC MCP traffic with under 5ms added latency.",
      "Pinned upstream tool schemas by cryptographic hash so modified tool definitions trigger immediate blocks.",
      "Designed a digest-bound Human-in-the-Loop (HITL) approval queue with DLP secret scrubbing and a SHA-256 audit ledger.",
      "Shipped an interactive live Attack Simulator (RT-01..RT-05) so reviewers can fire real probes in one click.",
    ],
    whatTestingProved:
      "Running the full red-team suite inside Cloudflare's workerd runtime verified that edge-level inspection stops tool rug-pulls and secret leaks before malicious responses ever reach the model context.",
  },
  {
    id: "cadence-sat",
    name: "CadenceSAT",
    roleTag: "Neuro-Symbolic AI & Optimization",
    tagline: "Exact Constraint Scheduler (OR-Tools CP-SAT)",
    summary:
      "Compiles natural-language scheduling policies into typed ConstraintIR and solves mathematically exact fleet dispatch and clinic nurse rosters with conflict explanations.",
    tier: "flagship",
    liveUrl: "https://cadence-sat.pages.dev",
    liveLabel: "Try Live Scheduler",
    repoUrl: "https://github.com/Desmond-Ed/cadence-sat",
    screenshot: "/screenshots/cadence-sat.png",
    logo: "/logos/cadence-sat.png",
    accentHex: "#6366F1",
    stack: ["FastAPI", "Python", "OR-Tools CP-SAT", "Pydantic v2", "React"],
    headlineMetric: "22/22 feasible solves · 0% violations · 8/8 exact conflict cores",
    metrics: [
      { label: "Feasible Scenarios Solved", value: "22 / 22 (100%)" },
      { label: "Hard Constraint Violations", value: "0% (vs 100% greedy)" },
      { label: "Exact Conflict Cores", value: "8 / 8 (100%)" },
      { label: "Mean Solve Latency", value: "53.7 ms" },
    ],
    challenge:
      "LLMs hallucinate when generating multi-constraint shift schedules directly, silently breaking rest-gap policies, clinical coverage minimums, or staff availability rules.",
    contribution: [
      "Separated natural-language rule compilation (strict Pydantic v2 ConstraintIR) from mathematical optimization (Google OR-Tools CP-SAT).",
      "Implemented unsatisfiable conflict-core extraction so operators immediately see which specific policies collide.",
      "Built a full 7-day interactive schedule matrix with instant CSV and iCalendar (.ics) export.",
    ],
    whatTestingProved:
      "Across 22 benchmark scenarios, the neuro-symbolic solver achieved 0% hard violations in 53.7ms mean latency (compared to 100% violation rate on a greedy baseline) and isolated 8/8 exact conflict cores.",
  },
  {
    id: "recall-watch",
    name: "recall-watch",
    roleTag: "Public Health Data",
    tagline: "openFDA Drug Recall Explorer",
    summary:
      "Local-first search and browser watchlist across 18,204+ openFDA drug recalls, auto-loading recent ongoing Class I and Class II recalls with weekly automated syncs.",
    tier: "additional",
    liveUrl: "https://desmond-ed.github.io/recall-watch/",
    liveLabel: "Live Explorer",
    repoUrl: "https://github.com/Desmond-Ed/recall-watch",
    screenshot: "/screenshots/recall-watch.png",
    logo: "/logos/recall-watch.png",
    accentHex: "#0D5C46",
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "GitHub Pages"],
    headlineMetric: "18,204 recalls · Weekly automated CI · 44/44 tests",
    metrics: [
      { label: "Indexed Recalls", value: "18,204" },
      { label: "Refresh Cadence", value: "Weekly GitHub Actions" },
      { label: "Frontend Test Suite", value: "44 / 44 Passing" },
    ],
    challenge:
      "Pharmacists, clinicians, and patients need fast access to ongoing Class I and Class II drug recalls without wrestling with slow government tables or creating accounts.",
    contribution: [
      "Automated a weekly PostgreSQL sync and verified v2 static snapshot export to GitHub Pages.",
      "Auto-loaded the 10 most recent ongoing Class I and II recalls on mount with instant search and local watchlist persistence.",
    ],
    whatTestingProved:
      "Static snapshot delivery eliminates ongoing server costs while keeping search instant across 18,204+ enforcement records.",
  },
  {
    id: "employee-management",
    name: "Employee Management",
    roleTag: "Full-Stack RBAC",
    tagline: "Role-Based Personnel Ledger",
    summary:
      "Multi-role (Admin, HR, Employee) platform with server-resolved RBAC, atomic leave accounting, Celery payroll PDFs, and forensic audit diffs.",
    tier: "additional",
    liveUrl: "https://employee-management-woad-seven.vercel.app",
    liveLabel: "Live Portal",
    repoUrl: "https://github.com/Desmond-Ed/employee-management",
    screenshot: "/screenshots/employee-management.png",
    accentHex: "#6366F1",
    stack: ["Django", "DRF", "PostgreSQL", "Celery", "React"],
    headlineMetric: "77/77 Vitest + Pytest CI · Rotating JWT · Atomic leave ledger",
    metrics: [
      { label: "Frontend Tests", value: "77 / 77 Passing" },
      { label: "Auth Security", value: "Rotating + Blacklisted JWT" },
      { label: "Audit Trail", value: "Forensic Field Diffs" },
    ],
    challenge:
      "Internal HR systems frequently leak privilege across roles, suffer race conditions on leave balances, and lack audit trails for payroll edits.",
    contribution: [
      "Enforced server-resolved role permissions with rotating and blacklisted JWTs.",
      "Wrapped leave approvals in atomic database transactions and logged before/after forensic audit diffs.",
    ],
    whatTestingProved:
      "Automated Pytest and Vitest CI gates catch RBAC regressions and leave balance edge cases before deployment.",
  },
  {
    id: "marketing-data-pipeline",
    name: "Marketing Data Pipeline",
    roleTag: "Data Engineering ETL",
    tagline: "Automated HubSpot to BigQuery ETL",
    summary:
      "Daily scheduled Node.js ETL with SHA-256 email pseudonymization, automated quality gates, partitioned BigQuery tables, and aggregate-only Looker Studio reporting.",
    tier: "additional",
    liveUrl: "https://datastudio.google.com/reporting/f517ada2-4800-4078-92be-2926c07fe757",
    liveLabel: "Live Dashboard",
    repoUrl: "https://github.com/Desmond-Ed/marketing-data-pipeline",
    screenshot: "/screenshots/marketing-data-pipeline.png",
    accentHex: "#0284C7",
    stack: ["Node.js", "BigQuery", "GoogleSQL", "Looker Studio", "GitHub Actions"],
    headlineMetric: "Daily 05:15 UTC cron · 19/19 Vitest · Aggregate-only BI",
    metrics: [
      { label: "Schedule", value: "Daily 05:15 UTC" },
      { label: "Unit Tests", value: "19 / 19 Passing" },
      { label: "Privacy Boundary", value: "Aggregate-Only Sheets" },
    ],
    challenge:
      "Connecting BI tools directly to raw CRM tables exposes contact PII and warehouse credentials to the reporting layer.",
    contribution: [
      "Built a paginated HubSpot extractor with Retry-After backoff, 20% reject-rate quality gates, and SHA-256 email pseudonymization.",
      "Published only pre-aggregated BigQuery SQL views to Google Sheets for Looker Studio.",
    ],
    whatTestingProved:
      "Continuous daily scheduled runs confirm idempotent daily partitions and clean privacy separation between warehouse and BI.",
  },
];

export const STACK_GROUPS = [
  {
    title: "Languages",
    items: ["TypeScript", "Python", "SQL (PostgreSQL & GoogleSQL)", "JavaScript"],
  },
  {
    title: "Backend & Edge",
    items: ["Cloudflare Workers / Pages", "Node.js", "Hono", "FastAPI", "Django / DRF", "Next.js 15"],
  },
  {
    title: "Data & Security",
    items: ["PostgreSQL FORCE RLS", "DuckDB-WASM", "Google BigQuery", "Upstash Redis", "Drizzle ORM"],
  },
  {
    title: "Verification",
    items: ["OR-Tools CP-SAT", "Pytest & Vitest", "Semgrep", "Docker", "GitHub Actions"],
  },
];
