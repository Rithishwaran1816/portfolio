"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Code2, Cpu, Github, Linkedin, Sparkles } from "lucide-react";
import { HeroNeuralCore } from "@/components/3d/HeroNeuralCore";

const socials = [
  { label: "GitHub", href: "https://github.com/Rithishwaran1816", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/rithishwarank18/", icon: Linkedin },
];

export const HeroSection: React.FC = () => {
  return (
    <section className="portfolio-hero relative isolate min-h-[92svh] overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:min-h-screen lg:px-16 lg:pb-24">
      <div aria-hidden="true" className="portfolio-hero__grain pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-[#762F46]/20 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-0 h-[30rem] w-[30rem] rounded-full bg-[#D8B77E]/[0.08] blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative z-10 flex flex-col items-start"
        >
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B77E]/30 bg-[#D8B77E]/[0.07] px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E6C995]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D8B77E] shadow-[0_0_12px_#D8B77E]" />
              Independent builder · India
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">Portfolio / 2026</span>
          </div>

          <p className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-[#D8B77E]">Hello, I&apos;m</p>
          <h1 className="max-w-4xl text-[clamp(3.4rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-[#FFF6EF]">
            Rithishwaran<span className="text-[#D8B77E]">.</span>
            <span className="mt-4 block text-[0.42em] font-normal leading-tight tracking-[-0.035em] text-[#C8B9B2]">
              I turn curious ideas into <span className="editorial-italic text-[#E4C99D]">working technology.</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#B7AAA5] sm:text-lg">
            Information Technology student, full-stack developer and AI enthusiast exploring intelligent systems, thoughtful software and products built to solve real problems.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="/#work" className="portfolio-cta portfolio-cta--primary">
              Explore selected work <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href="/contact" className="portfolio-cta portfolio-cta--secondary">
              Get in touch <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2 text-xs text-[#B7AAA5]">
              <Code2 className="h-4 w-4 text-[#D8B77E]" />
              Full-stack development
            </div>
            <div className="flex items-center gap-2 text-xs text-[#B7AAA5]">
              <Cpu className="h-4 w-4 text-[#D8B77E]" />
              AI and intelligent systems
            </div>
            <div className="flex items-center gap-2 text-xs text-[#B7AAA5]">
              <Sparkles className="h-4 w-4 text-[#D8B77E]" />
              Founder, Zyphora Creations
            </div>
          </div>

          <div className="mt-8 flex items-center gap-5">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs text-[#8E817C] transition-colors hover:text-[#E4C99D]" aria-label={label}>
                <Icon className="h-4 w-4" /> {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative mx-auto flex w-full max-w-[610px] items-center justify-center lg:translate-x-5"
        >
          <div className="relative aspect-square w-full">
            <div className="absolute inset-[8%] rounded-full border border-[#D8B77E]/15" />
            <div className="absolute inset-[17%] rounded-full border border-dashed border-[#D8B77E]/20" />
            <div className="absolute inset-[25%] rounded-full bg-[#762F46]/10 blur-3xl" />
            <HeroNeuralCore />
            <div className="absolute left-[2%] top-[17%] hidden items-center gap-3 rounded-xl border border-white/10 bg-[#171216]/85 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:flex">
              <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-[#D8B77E]/30">
                <Image src="/profile2.jpg" alt="Portrait of Rithishwaran" fill sizes="36px" className="object-cover object-top" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-[#FFF6EF]">Rithishwaran K</p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-[#A99A93]">Developer · Builder</p>
              </div>
            </div>
            <div className="absolute bottom-[13%] right-0 rounded-xl border border-[#D8B77E]/20 bg-[#171216]/85 px-4 py-3 shadow-2xl backdrop-blur-xl">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#9F8E87]">Currently exploring</p>
              <p className="mt-1 text-xs font-medium text-[#E8D7C9]">AI · Cloud · Product engineering</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-6 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30 sm:flex lg:left-16">
        <span className="h-px w-10 bg-[#D8B77E]/50" /> Scroll to explore
      </div>
    </section>
  );
};
