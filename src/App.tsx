import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
} from "lucide-react";
import {
  ENGINEERING_PILLARS,
  HERO_STATS,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
  type ProjectCategory,
  type ProjectItem,
} from "./data/projects";
import { ProjectDrawer } from "./components/ProjectDrawer";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI Safety & Guardrails",
  "Healthcare & Public Interest",
  "Backend & Data",
];

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    return "dark";
  });
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const featuredProject = useMemo(
    () => (activeCategory === "All" ? filteredProjects.find((p) => p.featured) ?? null : null),
    [activeCategory, filteredProjects]
  );

  const gridProjects = useMemo(
    () =>
      featuredProject
        ? filteredProjects.filter((p) => p.id !== featuredProject.id)
        : filteredProjects,
    [featuredProject, filteredProjects]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors dark:bg-[#090D16] dark:text-slate-100">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#090D16]/90">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <img src="/favicon.svg" alt="Desmond Eguono monogram" className="h-7 w-7 rounded-md" />
            <span className="text-sm sm:text-base">{PROFILE.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-slate-600 md:flex dark:text-slate-400">
            <a href="#systems" className="transition hover:text-slate-950 dark:hover:text-white">
              Live Systems
            </a>
            <a href="#engineering" className="transition hover:text-slate-950 dark:hover:text-white">
              Engineering
            </a>
            <a href="#stack" className="transition hover:text-slate-950 dark:hover:text-white">
              Stack & Background
            </a>
            <a href="#contact" className="transition hover:text-slate-950 dark:hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 sm:inline-flex dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 sm:text-sm dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              <Mail className="h-3.5 w-3.5" />
              Email Me
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="bg-grid-editorial border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open to AI Infrastructure, Backend & Security Roles
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
                {PROFILE.role}
              </h1>

              <p className="mt-4 text-lg font-medium text-slate-800 sm:text-xl dark:text-slate-200">
                {PROFILE.headline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                {PROFILE.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#systems"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  Explore Live Systems
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Github className="h-4 w-4" />
                  github.com/Desmond-Ed
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {PROFILE.email}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Verified Proof Bar */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white/90 p-4 dark:border-slate-800 dark:bg-[#0F1623]/90"
                >
                  <div className="font-mono text-2xl font-bold text-slate-950 dark:text-emerald-400">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {stat.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Production Systems */}
        <section id="systems" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Verified Live Systems
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Production software, testable in your browser
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Every project below is deployed live, backed by passing automated tests, and includes verifiable security or accuracy benchmarks.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                const count =
                  category === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.categories.includes(category)).length;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-emerald-500 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0F1623] dark:text-slate-300 dark:hover:border-slate-700"
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Flagship Spotlight */}
          {featuredProject && (
            <article className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0F1623]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative border-b border-slate-200 bg-slate-950 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-slate-800">
                  <img
                    src={featuredProject.screenshot}
                    alt={`${featuredProject.name} live workbench screenshot`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {featuredProject.logo && (
                          <img
                            src={featuredProject.logo}
                            alt={`${featuredProject.name} logo`}
                            className="h-7 w-7 rounded-md object-contain"
                          />
                        )}
                        <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                          {featuredProject.name}
                        </h3>
                      </div>
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                        Featured Flagship
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {featuredProject.tagline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {featuredProject.summary}
                    </p>

                    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Verified Benchmark Proof
                      </div>
                      <p className="mt-1 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                        {featuredProject.proofHeadline}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {featuredProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                    >
                      {featuredProject.liveLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Code
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(featuredProject)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Architecture Notes
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Systems Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {gridProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F1623] dark:hover:border-slate-700"
              >
                <div className="relative aspect-16/10 overflow-hidden border-b border-slate-200 bg-slate-950 dark:border-slate-800">
                  <img
                    src={project.screenshot}
                    alt={`${project.name} live interface screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      {project.logo ? (
                        <img
                          src={project.logo}
                          alt={`${project.name} logo`}
                          className="h-6 w-6 rounded-md object-contain"
                        />
                      ) : (
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded-md font-mono text-[10px] font-bold text-white"
                          style={{ backgroundColor: project.accentHex }}
                        >
                          {project.name.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                      <div>
                        <h3 className="text-lg font-bold leading-tight text-slate-950 dark:text-white">
                          {project.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.summary}
                    </p>

                    <div className="mt-3.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[11px] leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-emerald-300">
                      {project.proofHeadline}
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                    >
                      {project.liveLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Code
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Architecture Notes
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How I Engineer */}
        <section
          id="engineering"
          className="border-y border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0B111E]"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Engineering Discipline
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              How I design reliable software
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ENGINEERING_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0F1623]"
                >
                  <div className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {pillar.number}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Stack & Background */}
        <section id="stack" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Layers className="h-4 w-4" />
                Core Stack
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Tools I build and ship with
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {STACK_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0F1623]"
                  >
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {group.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-4 w-4" />
                Background
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                From process constraints to software interlocks
              </h2>

              <div className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0F1623]">
                <div>
                  <div className="text-sm font-bold text-slate-950 dark:text-white">
                    B.Eng. Polymer Engineering
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Ahmadu Bello University, Zaria
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {PROFILE.engineeringOrigin}
                </p>

                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Open To
                  </div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                    {PROFILE.openTo}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Contact Footer */}
      <footer
        id="contact"
        className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B111E]"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Let's build dependable software together
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Reach out directly for engineering roles, fellowships, or public-interest technical collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-500">
            <span>Desmond Eguono. Static edge build with zero trackers or cookies.</span>
            <span className="font-mono">github.com/Desmond-Ed</span>
          </div>
        </div>
      </footer>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
