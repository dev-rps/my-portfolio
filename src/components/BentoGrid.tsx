"use client";

import { motion } from "framer-motion";
import { Users, Zap, ExternalLink, Calendar, Code, ArrowRight } from "lucide-react";

export default function BentoGrid() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full select-none font-mono">
      
      {/* CARD 1: Nueravos Community */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="bg-white dark:bg-[#12131a] border-3 border-brutal-border brutal-shadow-lg flex flex-col justify-between relative overflow-hidden group rounded-sm"
      >
        {/* LIGHT MODE ONLY: warm yellow accent strip — hidden in dark */}
        <div className="h-2 w-full bg-[#FFC83B] dark:hidden" />

        <div className="px-6 pt-5 pb-6 flex flex-col gap-6">
          <div className="absolute top-0 right-0 w-24 h-24 bg-accent-yellow/15 translate-x-8 -translate-y-8 rounded-full blur-2xl group-hover:scale-120 transition-transform duration-500 pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-4">
              {/* Icon bg: warm cream in light, accent-yellow in dark (original) */}
              <span className="p-2.5 bg-[#FFF3CD] dark:bg-accent-yellow border-2 border-brutal-border brutal-shadow-sm flex items-center justify-center text-black">
                <Users className="stroke-[2.5]" size={20} />
              </span>
              <span className="font-extrabold text-[10px] px-2.5 py-1 bg-[#FFC83B] text-black dark:bg-accent dark:text-black border-2 border-brutal-border brutal-shadow-sm flex items-center gap-1">
                <Calendar size={11} /> EST. 2024
              </span>
            </div>
            
            {/* Title: near-black in light, accent (FFDE4D yellow) in dark */}
            <h3 className="text-xl sm:text-2xl font-black text-[#1a1a1a] dark:text-accent tracking-tight mb-2">
              NUERAVOS COMMUNITY
            </h3>
            {/* Body text: dark charcoal in light, zinc-300 in dark (original) */}
            <p className="text-xs sm:text-sm font-bold text-[#444444] dark:text-zinc-300 leading-relaxed mb-4">
              A developer hub hosting high-octane coding bootcamps, technical seminars, hackathons, and web3/AI product builds. Bridging systems engineering with startup hustle.
            </p>
            
            <div className="flex flex-wrap gap-1.5">
              {/* Tag 1: tinted green bg in light, transparent green in dark */}
              <span className="px-2 py-0.5 bg-[#e6f4ed] dark:bg-transparent dark:border-accent-green/40 border border-brutal-border text-[11px] font-black rounded-full text-[#3e564d] dark:text-accent-green">
                150+ Builders
              </span>
              {/* Tag 2: tinted blue bg in light, transparent blue in dark */}
              <span className="px-2 py-0.5 bg-[#ddeaf5] dark:bg-transparent dark:border-accent-blue/40 border border-brutal-border text-[11px] font-black rounded-full text-[#2b5172] dark:text-accent-blue">
                5+ Seminars
              </span>
              {/* Tag 3: tinted red bg in light, transparent red in dark */}
              <span className="px-2 py-0.5 bg-[#ffe8e3] dark:bg-transparent dark:border-accent/40 border border-brutal-border text-[11px] font-black rounded-full text-[#c0341a] dark:text-accent">
                AI Agents
              </span>
            </div>
          </div>

          <button
            onClick={() => alert("Redirecting to Join the Movement... Welcome to Nueravos!")}
            className="w-full py-2.5 bg-[#FF5A36] text-white font-black text-xs sm:text-sm border-3 border-brutal-border brutal-shadow brutal-btn cursor-pointer flex items-center justify-center gap-2 hover:bg-[#FFC83B] hover:text-black dark:hover:bg-accent-blue dark:hover:text-black transition-colors"
          >
            JOIN THE MOVEMENT <ArrowRight size={16} className="stroke-[3]" />
          </button>
        </div>
      </motion.div>

      {/* CARD 2: Hackathons & Rapid Builds */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="bg-white dark:bg-[#12131a] border-3 border-brutal-border brutal-shadow-lg flex flex-col justify-between relative overflow-hidden group rounded-sm"
      >
        {/* LIGHT MODE ONLY: slate blue accent strip — hidden in dark */}
        <div className="h-2 w-full bg-[#3E7CB1] dark:hidden" />

        <div className="px-6 pt-5 pb-6 flex flex-col gap-6">
          <div className="absolute top-0 right-0 w-24 h-24 bg-accent-blue/15 translate-x-8 -translate-y-8 rounded-full blur-2xl group-hover:scale-120 transition-transform duration-500 pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-4">
              {/* Icon bg: tinted blue in light, theme blue in dark */}
              <span className="p-2.5 bg-[#ddeaf5] dark:bg-accent-blue text-black dark:text-black border-2 border-brutal-border brutal-shadow-sm flex items-center justify-center">
                <Zap className="stroke-[2.5]" size={20} />
              </span>
              <span className="font-extrabold text-[10px] px-2.5 py-1 bg-[#FF5A36] text-white border-2 border-brutal-border brutal-shadow-sm flex items-center gap-1">
                <Code size={11} /> RECORD
              </span>
            </div>

            {/* Title: near-black in light, accent (FFDE4D yellow) in dark */}
            <h3 className="text-xl sm:text-2xl font-black text-[#1a1a1a] dark:text-accent tracking-tight mb-2">
              HACKATHONS & RAPID BUILDS
            </h3>
            {/* Body text: dark charcoal in light, zinc-300 in dark */}
            <p className="text-xs sm:text-sm font-bold text-[#444444] dark:text-zinc-300 leading-relaxed mb-4">
              Rapid-prototype solutions engineered under high pressure. Emphasizing clean, functional JVM builds, performance optimization, and robust architectural patterns.
            </p>

            {/* Project rows: light blue tint in light, dark panel in dark */}
            <div className="space-y-2 text-xs sm:text-sm text-[#1a1a1a] dark:text-zinc-200">
              <div className="p-2 bg-[#f0f6fb] dark:bg-[#1a1b26] border-2 border-brutal-border brutal-shadow-sm flex justify-between items-center text-[11px] font-black">
                <span>🚀 Project VeloStore (Spring WebFlux, Redis)</span>
                <span className="text-[#3E7CB1] dark:text-accent font-extrabold">10k req/s</span>
              </div>
              <div className="p-2 bg-[#f0f6fb] dark:bg-[#1a1b26] border-2 border-brutal-border brutal-shadow-sm flex justify-between items-center text-[11px] font-black">
                <span>⚡ Project HydraDB (Java NIO Channels)</span>
                <span className="text-[#3E7CB1] dark:text-accent font-extrabold">24h Dev</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => alert("Launching GitHub Repository Log...")}
            className="w-full py-2.5 bg-[#3E7CB1] text-white dark:bg-accent-blue dark:text-black font-black text-xs sm:text-sm border-3 border-brutal-border brutal-shadow brutal-btn cursor-pointer flex items-center justify-center gap-2 hover:bg-[#FFC83B] hover:text-black dark:hover:bg-accent dark:hover:text-black transition-colors"
          >
            EXPLORE GITHUB BUILDS <ExternalLink size={15} />
          </button>
        </div>
      </motion.div>

    </section>
  );
}
