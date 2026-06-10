"use client";

import { motion } from "framer-motion";
import { Cpu, Terminal, Sparkles, MessageSquare } from "lucide-react";

export default function SystemUpgrades() {
  const skillsData = [
    {
      title: "Core Java Foundations",
      subtitle: "Virtual Threads (Loom), GC Tuning (ZGC), Concurrency Models",
      percentage: 92,
      color: "bg-[#3E7CB1] dark:bg-accent-blue", // Slate Blue -> Theme Blue
      textColor: "text-white dark:text-black",
      icon: <Terminal size={15} />,
    },
    {
      title: "Advanced Prompt Engineering",
      subtitle: "Structured JSON Output parsing, Semantic Router agents, RAG",
      percentage: 85,
      color: "bg-[#FF5A36]", // Remains terracotta orange in both modes
      textColor: "text-white",
      icon: <Sparkles size={15} />,
    },
    {
      title: "Evangelism & Communication",
      subtitle: "Keynote Speaking, Technical Writing, Event curation",
      percentage: 88,
      color: "bg-[#FFC83B] dark:bg-accent-yellow", // Gold Yellow -> Yellow
      textColor: "text-black dark:text-black",
      icon: <MessageSquare size={15} />,
    },
  ];

  // Utility to print ASCII blocks based on percentage
  const getASCIIBlocks = (percentage: number) => {
    const totalBlocks = 12;
    const filledBlocks = Math.round((percentage / 100) * totalBlocks);
    const emptyBlocks = totalBlocks - filledBlocks;
    return "█".repeat(filledBlocks) + "░".repeat(emptyBlocks);
  };

  return (
    <section className="bg-white dark:bg-background border-3 border-brutal-border brutal-shadow-lg p-6 w-full font-mono select-none rounded-sm">
      <div className="flex items-center gap-2 mb-6 border-b-2 border-brutal-border pb-3">
        <Cpu className="text-foreground dark:text-accent animate-pulse" size={18} />
        <h3 className="text-sm sm:text-base font-black tracking-tight text-foreground dark:text-accent">
          SYSTEM_UPGRADES.LOG
        </h3>
      </div>

      <div className="space-y-6">
        {skillsData.map((skill, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <span className="inline-flex items-center gap-1.5 font-black text-xs sm:text-sm text-foreground dark:text-accent">
                  {skill.icon} {skill.title}
                </span>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-bold mt-0.5 leading-relaxed">
                  {skill.subtitle}
                </p>
              </div>
              <span className="text-[10px] font-black px-2 py-0.5 bg-foreground text-background dark:bg-accent dark:text-black border border-brutal-border self-start sm:self-center">
                {skill.percentage}% OPTIMIZED
              </span>
            </div>

            {/* Redesigned Segmented ASCII Style Progress Bar */}
            <div className="flex items-center gap-2">
               {/* Segmented Bar Visualizer */}
              <div className="w-full h-7 bg-[#FAF6F0] dark:bg-[#1a1b26] border-2 border-brutal-border brutal-shadow-sm overflow-hidden relative flex items-center px-1">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 70, damping: 15 }}
                  className={`h-4.5 ${skill.color} border border-brutal-border flex items-center justify-end pr-1.5`}
                >
                  <span className={`text-[8px] font-extrabold ${skill.textColor || 'text-white'} opacity-80 hidden sm:inline`}>
                    OK_
                  </span>
                </motion.div>
              </div>

              {/* Segmented text indicators */}
              <span className="text-[10px] font-black text-[#1a1a1a] dark:text-accent-yellow hidden xl:inline select-none leading-none">
                [{getASCIIBlocks(skill.percentage)}]
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Retro Status Diagnostic Footer */}
      <div className="mt-6 p-3 bg-[#FAF6F0] dark:bg-[#1a1b26] border-2 border-brutal-border border-dashed text-[10px] sm:text-xs text-zinc-700 dark:text-zinc-300 flex flex-wrap gap-x-4 gap-y-1 font-bold">
        <span>● OVERALL_COMPILATION: SUCCESS</span>
        <span>● OpenJDK 21 LTS</span>
        <span>● CACHE_STATUS: ACTIVE</span>
      </div>
    </section>
  );
}
