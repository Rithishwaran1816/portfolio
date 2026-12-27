"use client";

import React from "react";
import { AgriTrustInteractiveCard } from "./AgriTrustInteractiveCard";
import { AquaGuardInteractiveCard } from "./AquaGuardInteractiveCard";
import { MentoringAppInteractiveCard } from "./MentoringAppInteractiveCard";
import { FolderGit2 } from "lucide-react";

export const ProjectArchiveSection: React.FC = () => {
  return (
    <section className="relative py-24 px-6 sm:px-12 bg-slate-50 dark:bg-[#070707] overflow-hidden transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col gap-14">
        {/* Section Subheading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-widest font-bold">
                SYSTEMS ARCHIVE // ENGINEERING HIGHLIGHTS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
              DEPLOYED <span className="text-gradient-cyan">SOLUTIONS.</span>
            </h2>
          </div>

          <p className="text-slate-600 dark:text-neutral-400 text-xs sm:text-sm font-mono max-w-sm">
            Interactive multi-domain products addressing agriculture telemetry, community water intelligence, and institutional mentoring.
          </p>
        </div>

        {/* Project Cards Grid / Stack */}
        <div className="flex flex-col gap-10">
          <AgriTrustInteractiveCard />
          <AquaGuardInteractiveCard />
          <MentoringAppInteractiveCard />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {[
              { href: "/projects/agritrust", label: "OPEN AGRITRUST CASE FILE", number: "02" },
              { href: "/projects/aquaguard", label: "OPEN AQUAGUARD CASE FILE", number: "03" },
              { href: "/projects/mentoring-app", label: "OPEN MENTORING CASE FILE", number: "04" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.025] px-4 py-3 font-mono text-[10px] sm:text-xs tracking-wide text-slate-700 dark:text-neutral-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300"
              >
                <span><span className="mr-2 text-cyan-600 dark:text-cyan-400">{item.number} //</span>{item.label}</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
