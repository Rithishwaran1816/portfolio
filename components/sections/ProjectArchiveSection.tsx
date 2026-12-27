"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Orbit, Radio } from "lucide-react";
import { PROJECTS } from "@/data/projects";

const NODE_POSITIONS = [
  { x: 18, y: 23 },
  { x: 82, y: 23 },
  { x: 18, y: 77 },
  { x: 82, y: 77 },
] as const;

export const ProjectArchiveSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const reduceMotion = useReducedMotion();
  const selectedProject = PROJECTS.find((project) => project.id === selectedId) ?? PROJECTS[0];

  return (
    <section className="relative overflow-hidden bg-slate-50 px-6 py-24 transition-colors duration-300 dark:bg-[#07080c] sm:px-12">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[150px]" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 dark:border-white/[0.08] sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                SYSTEMS ARCHIVE // INTERACTIVE MAP
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              PROJECT <span className="text-gradient-cyan">CONSTELLATION.</span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-slate-600 dark:text-neutral-400 sm:text-sm">
            Explore the systems, follow their connections, and open an engineering case file.
            Select any node to inspect its mission and technology stack.
          </p>
        </div>

        {/* Desktop constellation */}
        <div className="relative hidden min-h-[620px] overflow-hidden rounded-3xl border border-slate-200 bg-white/60 dark:border-white/[0.08] dark:bg-[#0a0b11]/70 lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(85,214,232,0.07),transparent_48%)]" />
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 620"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {PROJECTS.map((project, index) => {
              const point = NODE_POSITIONS[index];
              return (
                <motion.line
                  key={project.id}
                  x1="500"
                  y1="310"
                  x2={(point.x / 100) * 1000}
                  y2={(point.y / 100) * 620}
                  stroke={project.accentColor}
                  strokeWidth={selectedId === project.id ? 2.2 : 1.1}
                  strokeOpacity={selectedId === project.id ? 0.8 : 0.28}
                  strokeDasharray="7 9"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : index * 0.12 }}
                />
              );
            })}
            <motion.circle
              cx="500"
              cy="310"
              r="7"
              fill="#55d6e8"
              animate={reduceMotion ? undefined : { r: [6, 10, 6], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>

          <div className="absolute left-1/2 top-1/2 z-10 flex h-36 w-48 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#0b1018]/95 px-4 text-center shadow-[0_0_60px_rgba(85,214,232,0.12)]">
            <Orbit className="mb-2 h-6 w-6 text-cyan-300" />
            <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-cyan-300">PROJECT NETWORK</p>
            <p className="mt-1 text-lg font-black tracking-tight text-white">4 SYSTEMS</p>
            <p className="mt-1 font-mono text-[9px] tracking-widest text-neutral-500">ONE ENGINEERING UNIVERSE</p>
          </div>

          {PROJECTS.map((project, index) => {
            const point = NODE_POSITIONS[index];
            const active = selectedId === project.id;
            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                aria-pressed={active}
                aria-label={`Inspect ${project.title}`}
                className={`absolute z-20 w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border p-5 text-left backdrop-blur-xl transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${active ? "bg-white shadow-2xl dark:bg-[#111722]" : "bg-white/80 hover:bg-white dark:bg-[#0d1119]/90 dark:hover:bg-[#111722]"}`}
                style={{
                  left: `${point.x}%`,
                  top: `${point.y}%`,
                  borderColor: active ? project.accentColor : "rgba(148,163,184,0.22)",
                  boxShadow: active ? `0 0 34px ${project.glowColor}` : undefined,
                }}
                whileHover={reduceMotion ? undefined : { y: -5, scale: 1.025 }}
                whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold tracking-widest" style={{ color: project.accentColor }}>
                    NODE // {project.number}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-slate-500 dark:text-neutral-500">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accentColor }} />
                    {active ? "SELECTED" : "EXPLORE"}
                  </span>
                </div>
                <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-neutral-400">{project.subtitle}</p>
                <p className="mt-4 border-t border-slate-200 pt-3 font-mono text-[9px] tracking-wider text-slate-500 dark:border-white/10 dark:text-neutral-500">
                  {project.category}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile and tablet project selector */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
          {PROJECTS.map((project) => {
            const active = selectedId === project.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                aria-pressed={active}
                className="rounded-2xl border bg-white/80 p-5 text-left transition-all dark:bg-white/[0.025]"
                style={{ borderColor: active ? project.accentColor : "rgba(148,163,184,0.22)" }}
              >
                <span className="font-mono text-[10px] font-bold tracking-widest" style={{ color: project.accentColor }}>
                  NODE // {project.number}
                </span>
                <h3 className="mt-2 text-base font-black text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-neutral-400">{project.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Selected project detail */}
        <motion.div
          key={selectedProject.id}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.28 }}
          className="grid gap-8 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl dark:border-white/10 dark:bg-white/[0.025] sm:p-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4" style={{ color: selectedProject.accentColor }} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em]" style={{ color: selectedProject.accentColor }}>
                SELECTED SYSTEM // {selectedProject.number}
              </span>
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {selectedProject.title}
            </h3>
            <p className="font-mono text-xs font-bold tracking-wide" style={{ color: selectedProject.accentColor }}>
              {selectedProject.subtitle}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-neutral-300">
              {selectedProject.description}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="mb-3 font-mono text-[10px] font-bold tracking-widest text-slate-500 dark:text-neutral-500">TECHNOLOGY SIGNALS</p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.slice(0, 6).map((technology) => (
                  <span key={technology} className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300">
                    {technology}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/projects/${selectedProject.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-mono text-[10px] font-bold tracking-wider text-slate-950 transition-colors hover:bg-cyan-300"
              >
                OPEN CASE FILE <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              {selectedProject.isFlagship && (
                <Link
                  href={selectedProject.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 px-5 py-3 font-mono text-[10px] font-bold tracking-wider text-violet-700 transition-colors hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950/30"
                >
                  ENTER LLM LAB <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
