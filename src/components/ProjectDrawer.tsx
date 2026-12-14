import { useEffect } from "react";
import { ArrowUpRight, CheckCircle2, Code2, ShieldCheck, X } from "lucide-react";
import type { ProjectItem } from "../data/projects";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-[#0B111E] dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-slate-800 dark:bg-[#0B111E]/95">
          <div className="flex items-center gap-3">
            {project.logo ? (
              <img
                src={project.logo}
                alt={`${project.name} logo`}
                className="h-7 w-7 rounded-md object-contain"
              />
            ) : (
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md font-mono text-xs font-semibold text-white"
                style={{ backgroundColor: project.accentHex }}
              >
                {project.name.slice(0, 2).toUpperCase()}
              </span>
            )}
            <div>
              <h2 id="drawer-project-title" className="text-base font-semibold">
                {project.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{project.tagline}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture notes"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
            <img
              src={project.screenshot}
              alt={`${project.name} live interface screenshot`}
              className="aspect-16/10 w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              {project.liveLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800/80"
            >
              <Code2 className="h-4 w-4" />
              Source Code
            </a>
          </div>

          <section className="space-y-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Problem Statement
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {project.problem}
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Verified Proof & Metrics
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{metric.label}</div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 dark:text-emerald-400">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Architecture & Guardrails
            </h3>
            <ul className="space-y-2.5">
              {project.architecture.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
