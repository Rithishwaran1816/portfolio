"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Search, X, Cpu, Database, Globe, Smartphone, Cloud, Code2, Palette, Layers } from "lucide-react";
import { TECHNOLOGIES, TechnologyItem, TechCategory, TechLevel } from "@/data/technologies";

const CATEGORY_ICONS: Record<TechCategory, React.ReactNode> = {
  "AI & Machine Learning": <Cpu className="h-4 w-4" />,
  "Data & Analytics": <Database className="h-4 w-4" />,
  "Web & Full Stack": <Globe className="h-4 w-4" />,
  "Database & Backend": <Layers className="h-4 w-4" />,
  "Mobile Development": <Smartphone className="h-4 w-4" />,
  "Cloud & DevOps": <Cloud className="h-4 w-4" />,
  "Languages & Systems": <Code2 className="h-4 w-4" />,
  "Design & Experience": <Palette className="h-4 w-4" />,
};

const LEVELS: Array<TechLevel | "ALL"> = ["ALL", "BUILDING WITH", "EXPLORING", "FOUNDATION"];
const CATEGORIES = Object.keys(CATEGORY_ICONS) as TechCategory[];

const levelStyle: Record<TechLevel, string> = {
  "BUILDING WITH": "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  EXPLORING: "border-violet-400/25 bg-violet-400/10 text-violet-300",
  FOUNDATION: "border-white/10 bg-white/5 text-neutral-400",
};

export function SkillsExplorer() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<TechLevel | "ALL">("ALL");
  const [category, setCategory] = useState<TechCategory | "ALL">("ALL");
  const [activeTech, setActiveTech] = useState<TechnologyItem | null>(null);

  const counts = useMemo(() => ({
    total: TECHNOLOGIES.length,
    building: TECHNOLOGIES.filter((item) => item.level === "BUILDING WITH").length,
    exploring: TECHNOLOGIES.filter((item) => item.level === "EXPLORING").length,
    foundation: TECHNOLOGIES.filter((item) => item.level === "FOUNDATION").length,
  }), []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return TECHNOLOGIES.filter((item) => {
      const matchesLevel = level === "ALL" || item.level === level;
      const matchesCategory = category === "ALL" || item.category === category;
      const searchable = [item.name, item.description, item.category, ...item.relatedProjects, ...item.connectedTech].join(" ").toLowerCase();
      return matchesLevel && matchesCategory && (!normalized || searchable.includes(normalized));
    });
  }, [query, level, category]);

  const resetFilters = () => {
    setQuery("");
    setLevel("ALL");
    setCategory("ALL");
  };

  return (
    <main className="min-h-screen bg-[#08090d] px-5 pb-24 pt-32 text-[#e6e8f0] sm:px-8">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />
        <div className="absolute -right-40 top-[30rem] h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <Link href="/#tech" className="inline-flex w-fit items-center gap-2 text-xs font-mono tracking-wider text-neutral-400 transition hover:text-cyan-300">
          <ArrowLeft className="h-4 w-4" /> BACK TO HOME
        </Link>

        <header className="flex flex-col gap-6 border-b border-white/10 pb-9 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-[0.24em] text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
              ENGINEERING CAPABILITY INDEX
            </div>
            <h1 className="text-4xl font-black uppercase tracking-tight sm:text-6xl">
              Skills <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">Explorer.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
              A transparent view of the tools, technologies, and engineering concepts behind my work. Explore by domain, learning stage, or a connected project.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:min-w-[430px]">
            {[
              { label: "TOTAL", value: counts.total },
              { label: "BUILDING", value: counts.building },
              { label: "EXPLORING", value: counts.exploring },
              { label: "FOUNDATION", value: counts.foundation },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="font-mono text-[9px] tracking-widest text-neutral-500">{stat.label}</div>
                <div className="mt-1 text-2xl font-bold tabular-nums">{stat.value}</div>
              </div>
            ))}
          </div>
        </header>

        <section className="flex flex-col gap-5" aria-label="Technology filters">
          <div className="flex flex-col gap-3 md:flex-row">
            <label className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search technologies, projects, or concepts..."
                aria-label="Search technologies, projects, or concepts"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10"
              />
            </label>
            <button onClick={resetFilters} className="rounded-xl border border-white/10 px-4 py-3 text-xs font-mono tracking-wider text-neutral-400 transition hover:border-violet-400/40 hover:text-white">
              RESET FILTERS
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {LEVELS.map((item) => (
              <button key={item} onClick={() => setLevel(item)} aria-pressed={level === item} className={`rounded-lg border px-3 py-2 text-[10px] font-mono tracking-wider transition ${level === item ? "border-violet-300/50 bg-violet-400/15 text-violet-200" : "border-white/10 bg-white/[0.02] text-neutral-500 hover:text-white"}`}>
                {item}
              </button>
            ))}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            <button onClick={() => setCategory("ALL")} aria-pressed={category === "ALL"} className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${category === "ALL" ? "border-cyan-300/50 bg-cyan-400/10 text-cyan-200" : "border-white/10 text-neutral-500 hover:text-white"}`}>
              ALL DOMAINS
            </button>
            {CATEGORIES.map((item) => (
              <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${category === item ? "border-cyan-300/50 bg-cyan-400/10 text-cyan-200" : "border-white/10 text-neutral-500 hover:text-white"}`}>
                {CATEGORY_ICONS[item]} {item}
              </button>
            ))}
          </div>
        </section>

        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <p className="font-mono text-xs tracking-wider text-neutral-500">INDEX / <span className="text-cyan-300">{filtered.length.toString().padStart(2, "0")}</span> RESULTS</p>
          <p className="hidden text-[10px] font-mono tracking-wider text-neutral-600 sm:block">SELECT A NODE TO INSPECT</p>
        </div>

        {filtered.length > 0 ? (
          <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((tech) => (
                <motion.button
                  key={tech.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setActiveTech(tech)}
                  className="group flex min-h-48 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-left transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-300/10 text-violet-200">
                      {CATEGORY_ICONS[tech.category]}
                    </div>
                    <span className={`rounded-md border px-2 py-1 text-[9px] font-mono tracking-wide ${levelStyle[tech.level]}`}>{tech.level}</span>
                  </div>
                  <div className="mt-6">
                    <h2 className="font-semibold text-white transition group-hover:text-cyan-200">{tech.name}</h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-neutral-500">{tech.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[10px] font-mono text-neutral-600">
                    <span className="truncate">{tech.category}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition group-hover:text-cyan-300" />
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
            <Search className="mx-auto h-7 w-7 text-neutral-600" />
            <h2 className="mt-4 text-lg font-semibold">No matching technologies</h2>
            <p className="mt-2 text-sm text-neutral-500">Try another keyword or clear the active filters.</p>
            <button onClick={resetFilters} className="mt-5 text-xs font-mono tracking-wider text-cyan-300 hover:text-white">CLEAR SEARCH</button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeTech && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActiveTech(null)}
            role="presentation"
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="skill-detail-title"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#101117] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-cyan-300">{activeTech.category} / {activeTech.level}</p>
                  <h2 id="skill-detail-title" className="mt-2 text-2xl font-bold text-white">{activeTech.name}</h2>
                </div>
                <button onClick={() => setActiveTech(null)} aria-label="Close technology details" className="rounded-lg border border-white/10 p-2 text-neutral-400 transition hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="py-5 text-sm leading-7 text-neutral-300">{activeTech.description}</p>
              {activeTech.relatedProjects.length > 0 && (
                <div className="border-t border-white/10 pt-4">
                  <p className="mb-3 font-mono text-[10px] tracking-widest text-neutral-500">RELATED PROJECTS</p>
                  <div className="flex flex-wrap gap-2">{activeTech.relatedProjects.map((project) => <span key={project} className="rounded-lg border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-xs text-violet-200">{project}</span>)}</div>
                </div>
              )}
              {activeTech.connectedTech.length > 0 && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="mb-3 font-mono text-[10px] tracking-widest text-neutral-500">CONNECTED CONCEPTS</p>
                  <div className="flex flex-wrap gap-2">{activeTech.connectedTech.map((item) => <span key={item} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-neutral-300">{item}</span>)}</div>
                </div>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
