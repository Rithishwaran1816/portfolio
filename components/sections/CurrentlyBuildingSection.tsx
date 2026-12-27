"use client";

import React from "react";
import { GlowingCard } from "@/components/ui/GlowingCard";
import { Cpu, Sprout, Droplets, Sparkles, Box } from "lucide-react";

export const CurrentlyBuildingSection: React.FC = () => {
  const engineeringTracks = [
    {
      id: "llm",
      title: "MY OWN LLM",
      focus: "Transformer architecture, attention mechanisms, positional embeddings, and language-model fundamentals.",
      domain: "AI RESEARCH",
      icon: <Cpu className="h-4 w-4 text-violet-600 dark:text-violet-400" />,
    },
    {
      id: "agritrust",
      title: "AGRITRUST",
      focus: "Agricultural intelligence through crop analysis, farm data, and soil and weather telemetry.",
      domain: "AGRITECH",
      icon: <Sprout className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
    },
    {
      id: "aquaguard",
      title: "AQUAGUARD",
      focus: "Community water-health monitoring, geospatial analysis, and early-warning concepts.",
      domain: "PUBLIC-IMPACT SYSTEMS",
      icon: <Droplets className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />,
    },
    {
      id: "intelligent-products",
      title: "INTELLIGENT PRODUCTS",
      focus: "Agent workflows, structured tool execution, and practical AI-powered application design.",
      domain: "AGENTIC SYSTEMS",
      icon: <Box className="h-4 w-4 text-amber-600 dark:text-amber-400" />,
    },
    {
      id: "zyphora",
      title: "ZYPHORA CREATIONS",
      focus: "Websites, application development, chatbot experiences, and digital solutions for real-world needs.",
      domain: "DIGITAL STUDIO",
      icon: <Sparkles className="h-4 w-4 text-pink-600 dark:text-pink-400" />,
    },
  ];

  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 px-6 py-20 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#070707] sm:px-12">
      <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
                SELECTED ENGINEERING TRACKS
              </span>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              BUILDING, LEARNING & EXPERIMENTING
            </h3>
          </div>
          <p className="max-w-md text-xs leading-6 text-slate-500 dark:text-neutral-400 sm:text-right">
            A snapshot of the problem spaces and product domains explored across my engineering work. Project stages evolve, so no artificial completion percentages are displayed.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {engineeringTracks.map((item) => (
            <GlowingCard
              key={item.id}
              className="flex flex-col justify-between gap-5 border border-slate-200 bg-white p-5 shadow-md dark:border-white/10 dark:bg-[#0F0F0F]/90"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {item.icon}
                  <h4 className="text-sm font-mono font-bold tracking-wider text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                </div>
                <span className="shrink-0 rounded border border-violet-300/40 bg-violet-100 px-2 py-1 font-mono text-[9px] tracking-wide text-violet-800 dark:border-violet-500/25 dark:bg-violet-950/40 dark:text-violet-300">
                  {item.domain}
                </span>
              </div>
              <p className="text-xs font-light leading-relaxed text-slate-600 dark:text-neutral-300">
                {item.focus}
              </p>
              <div className="border-t border-slate-200 pt-3 font-mono text-[10px] tracking-wider text-slate-500 dark:border-white/5 dark:text-neutral-500">
                ENGINEERING AREA
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>
    </section>
  );
};
