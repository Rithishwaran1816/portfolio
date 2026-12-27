import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Layers3, Cpu, Workflow } from "lucide-react";
import { PROJECTS } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return PROJECTS.find((project) => project.id === slug);
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found | Rithishwaran" };

  return {
    title: `${project.title} — Engineering Case File | Rithishwaran`,
    description: project.description,
  };
}

export default async function ProjectCaseFilePage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-6 pb-24 pt-28 text-slate-900 transition-colors duration-300 dark:bg-[#07080c] dark:text-white sm:px-12">
      <div
        className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full blur-[150px] opacity-20"
        style={{ backgroundColor: project.glowColor }}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-20" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-12">
        <Link
          href="/#work"
          className="inline-flex w-fit items-center gap-2 font-mono text-xs font-bold text-slate-600 transition-colors hover:text-cyan-600 dark:text-neutral-400 dark:hover:text-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" /> BACK TO PROJECT ARCHIVE
        </Link>

        <header className="space-y-6 border-b border-slate-200 pb-10 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="rounded-md border px-3 py-1 font-mono text-[10px] font-bold tracking-widest"
              style={{ borderColor: project.accentColor, color: project.accentColor }}
            >
              {project.number} // {project.badge}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500">
              {project.category}
            </span>
          </div>

          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="font-mono text-sm font-bold tracking-wide sm:text-base" style={{ color: project.accentColor }}>
              {project.subtitle}
            </p>
            <p className="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-neutral-300 sm:text-lg">
              {project.description}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 dark:text-neutral-500">
              {project.tagline}
            </p>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-xl dark:border-white/10 dark:bg-white/[0.025] sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <Layers3 className="h-5 w-5" style={{ color: project.accentColor }} />
              <h2 className="font-mono text-xs font-bold tracking-widest">PROJECT STORY</h2>
            </div>
            <p className="text-sm leading-8 text-slate-600 dark:text-neutral-300 sm:text-base">
              {project.fullStory}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-xl dark:border-white/10 dark:bg-white/[0.025] sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <Cpu className="h-5 w-5" style={{ color: project.accentColor }} />
              <h2 className="font-mono text-xs font-bold tracking-widest">ENGINEERING METRICS</h2>
            </div>
            <div className="space-y-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="border-b border-slate-200 pb-3 last:border-0 dark:border-white/10">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-neutral-500">{metric.label}</p>
                  <p className="mt-1 text-sm font-semibold">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-white/10 dark:bg-white/[0.025] sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <Workflow className="h-5 w-5" style={{ color: project.accentColor }} />
              <h2 className="font-mono text-xs font-bold tracking-widest">SYSTEM ARCHITECTURE</h2>
            </div>
            <ol className="space-y-3">
              {project.architectureStages.map((stage, index) => (
                <li key={stage} className="flex items-start gap-3 text-sm text-slate-700 dark:text-neutral-300">
                  <span className="mt-0.5 font-mono text-[10px] font-bold" style={{ color: project.accentColor }}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{stage}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-8">
            {project.interactiveFlow && (
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-white/10 dark:bg-white/[0.025] sm:p-8">
                <h2 className="mb-6 font-mono text-xs font-bold tracking-widest">EXECUTION FLOW</h2>
                <div className="space-y-4">
                  {project.interactiveFlow.map((step, index) => (
                    <div key={step.step} className="flex gap-3">
                      <span className="font-mono text-[10px] font-bold" style={{ color: project.accentColor }}>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="font-mono text-[11px] font-bold tracking-wide">{step.step}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-neutral-400">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-white/10 dark:bg-white/[0.025] sm:p-8">
              <h2 className="mb-4 font-mono text-xs font-bold tracking-widest">TECHNOLOGY STACK</h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((technology) => (
                  <span key={technology} className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300">
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-white/10 dark:bg-white/[0.025] sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-cyan-600 dark:text-cyan-400">END OF CASE FILE</p>
            <h2 className="mt-2 text-xl font-bold">Want to discuss this system?</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-neutral-400">Explore more work or start a conversation.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/#work" className="rounded-xl border border-slate-300 px-4 py-3 font-mono text-[10px] font-bold tracking-wider transition-colors hover:border-cyan-500 dark:border-white/15">
              MORE PROJECTS
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-3 font-mono text-[10px] font-bold tracking-wider text-slate-950 transition-colors hover:bg-cyan-300">
              CONTACT <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
