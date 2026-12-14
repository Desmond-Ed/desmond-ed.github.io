import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  PROOF_STRIP,
  STACK_GROUPS,
  type ProjectItem,
} from "./data/projects";
import { ProjectDrawer } from "./components/ProjectDrawer";

const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === "flagship");
const ADDITIONAL_PROJECTS = PROJECTS.filter((p) => p.tier === "additional");
const HERO_PREVIEW_PROJECTS = FLAGSHIP_PROJECTS.slice(0, 3);

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [heroPreviewIndex, setHeroPreviewIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activePreview = HERO_PREVIEW_PROJECTS[heroPreviewIndex];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light") {
        setTheme("light");
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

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
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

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
      {/* Minimal Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#090D16]/90">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <img
              src="/avatar.png"
              alt="Desmond Eguono"
              className="h-8 w-8 rounded-full object-cover ring-1 ring-slate-300 dark:ring-slate-700"
            />
            <span className="text-sm font-bold sm:text-base">{PROFILE.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-slate-600 md:flex dark:text-slate-400">
            <a href="#work" className="transition hover:text-slate-950 dark:hover:text-white">
              Selected Work
            </a>
            <a href="#more-work" className="transition hover:text-slate-950 dark:hover:text-white">
              More Systems
            </a>
            <a href="#about" className="transition hover:text-slate-950 dark:hover:text-white">
              About & Stack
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
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500 sm:text-sm dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 5-Second Split Hero: Immediate Clarity + Real Live Work Above the Fold */}
        <section className="border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left: Clear Who / What / Who I Build For */}
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                  {PROFILE.eyebrow}
                </p>

                <h1 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl dark:text-white">
                  {PROFILE.heroHeadline}
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  {PROFILE.heroSubheadline}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  >
                    View Case Studies
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <FileText className="h-4 w-4" />
                    Resume (PDF)
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Right: Live Work Visible Immediately Above the Fold */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-[#0F1623]">
                  {/* Switcher bar */}
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2.5 dark:border-slate-800">
                    <div className="flex items-center gap-1" role="tablist" aria-label="Featured live previews">
                      {HERO_PREVIEW_PROJECTS.map((item, idx) => {
                        const active = idx === heroPreviewIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setHeroPreviewIndex(idx)}
                            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                              active
                                ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950"
                                : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                            }`}
                          >
                            {item.logo && (
                              <img src={item.logo} alt="" className="h-3.5 w-3.5 rounded-xs object-contain" />
                            )}
                            {item.name}
                          </button>
                        );
                      })}
                    </div>

                    <a
                      href={activePreview.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      Live App
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>

                  {/* Real App Screenshot */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(activePreview)}
                    className="group relative block w-full overflow-hidden bg-slate-950 text-left"
                    aria-label={`Open ${activePreview.name} case study`}
                  >
                    <img
                      src={activePreview.screenshot}
                      alt={`${activePreview.name} live interface preview`}
                      className="aspect-16/10 w-full object-cover object-top transition duration-300 group-hover:scale-[1.015]"
                    />
                  </button>

                  {/* Caption Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <span className="font-mono text-[11px] text-slate-700 dark:text-emerald-300">
                      {activePreview.headlineMetric}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activePreview)}
                      className="text-xs font-semibold text-slate-900 hover:underline dark:text-white"
                    >
                      Read Case Study
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Grounded Engineering Scope Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800/80">
              {PROOF_STRIP.map((stat) => (
                <div key={stat.value}>
                  <div className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Curated Top 4 Flagship Case Studies (Quality over Quantity) */}
        <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Selected Case Studies (01 / 04)
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Four flagship systems, live with zero login walls
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Each system below solves a real safety, privacy, or optimization failure mode and ships with reproducible proof you can verify in your browser.
            </p>
          </div>

          <div className="mt-12 space-y-14">
            {FLAGSHIP_PROJECTS.map((project, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 lg:grid-cols-12 dark:border-slate-800 dark:bg-[#0F1623]"
                >
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-left dark:border-slate-800"
                      aria-label={`Inspect ${project.name} case study`}
                    >
                      <img
                        src={project.screenshot}
                        alt={`${project.name} live product interface`}
                        className="aspect-16/10 w-full object-cover object-top transition duration-300 group-hover:scale-[1.015]"
                      />
                    </button>
                  </div>

                  {/* Story Column */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        {project.logo && (
                          <img
                            src={project.logo}
                            alt={`${project.name} logo`}
                            className="h-7 w-7 rounded-md object-contain"
                          />
                        )}
                        <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                          0{index + 1} / {project.roleTag}
                        </span>
                      </div>

                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                        {project.tagline}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.summary}
                      </p>

                      {/* Proof Box */}
                      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Verified Result
                        </div>
                        <p className="mt-1 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                          {project.headlineMetric}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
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

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                      >
                        {project.liveLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Case Study
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Code
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Compact "More Shipped Systems" Index (Keeps Focus Sharp) */}
        <section
          id="more-work"
          className="border-y border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0B111E]"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  More Shipped Systems
                </div>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                  Public-interest data, HRIS & automated ETL
                </h2>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
              >
                All repositories on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-7 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0F1623]">
              {ADDITIONAL_PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="grid grid-cols-1 items-center gap-4 p-5 transition hover:bg-white md:grid-cols-12 dark:hover:bg-slate-900/50"
                >
                  <div className="flex items-center gap-3 md:col-span-4">
                    {project.logo ? (
                      <img
                        src={project.logo}
                        alt={`${project.name} logo`}
                        className="h-7 w-7 shrink-0 rounded-md object-contain"
                      />
                    ) : (
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold text-white"
                        style={{ backgroundColor: project.accentHex }}
                      >
                        {project.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <div>
                      <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                        {project.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.summary}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                      {project.headlineMetric}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
                    >
                      {project.liveLabel}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      Notes
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      Code
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Technical Stack */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-4 w-4" />
                Engineering Background
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Process safety discipline applied to software
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.engineeringOrigin}
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0F1623]">
                <div className="text-sm font-bold text-slate-950 dark:text-white">
                  B.Eng. Polymer Engineering
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Ahmadu Bello University, Zaria
                </div>
                <div className="mt-3 border-t border-slate-200 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <span className="font-mono font-semibold text-slate-900 dark:text-emerald-400">
                    Open to:
                  </span>{" "}
                  {PROFILE.openTo}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Core Stack
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Production tools I ship with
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
          </div>
        </section>
      </main>

      {/* Prominent Frictionless Contact CTA Footer */}
      <footer
        id="contact"
        className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B111E]"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0F1623]">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                Want to work together?
              </h2>
              <p className="mt-1.5 max-w-lg text-sm text-slate-600 dark:text-slate-400">
                Available for backend, AI infrastructure, security engineering, and nonprofit technical fellowships.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <Mail className="h-4 w-4" />
                Email {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
            <span>Desmond Eguono. Static edge build with zero trackers or cookies.</span>
            <div className="flex items-center gap-5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-slate-900 dark:hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-slate-900 dark:hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono transition hover:text-slate-900 dark:hover:text-white"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
