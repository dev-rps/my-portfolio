"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, Layers, Cpu, Code2, Sparkles, FolderGit2 } from "lucide-react";
import MenuBar from "@/components/MenuBar";
import TerminalWindow from "@/components/TerminalWindow";
import BentoGrid from "@/components/BentoGrid";
import SystemUpgrades from "@/components/SystemUpgrades";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [upgradesOpen, setUpgradesOpen] = useState(true);
  const [projectsOpen, setProjectsOpen] = useState(true);

  // Sync dark theme to HTML element
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className={`flex flex-col flex-1 min-h-screen relative overflow-x-hidden desktop-grid pt-16 selection:bg-accent-yellow selection:text-black`}>
      {/* Dynamic Siri-Style Cursor Tracker */}
      <CustomCursor />

      {/* Top OS System Menu Bar */}
      <MenuBar
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenUpgrades={() => setUpgradesOpen(true)}
        onOpenProjects={() => setProjectsOpen(true)}
      />

      {/* Main Interactive Desktop Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-10 relative z-10">
        
        {/* Desktop Hero Section */}
        <section className="flex flex-col gap-6 max-w-4xl select-none font-mono">
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 text-xs font-black bg-[#FFC83B] text-black dark:bg-accent-yellow dark:text-black border-2 border-brutal-border brutal-shadow-sm flex items-center gap-1">
              <Code2 size={13} className="stroke-[2.5]" /> JDK_21_COMPILED
            </span>
            <span className="px-2.5 py-1 text-xs font-black bg-foreground text-background dark:bg-accent dark:text-black border-2 border-brutal-border brutal-shadow-sm flex items-center gap-1">
              <Sparkles size={13} /> FOUNDER & BUILDER
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[0.92] text-foreground dark:text-accent-yellow">
            <span className="bg-[#00FF66] text-black dark:bg-accent-green dark:text-black px-3 py-1 border-3 border-brutal-border brutal-shadow inline-block rotate-[1deg] mb-2 sm:mb-3">
              BUILDING RIGID BACKENDS.
            </span>
            <br className="hidden sm:inline" />
            <span className="bg-[#FF5A36] text-white px-3 py-1 border-3 border-brutal-border brutal-shadow inline-block rotate-[-1.5deg] mt-2 sm:mt-0">
              SHIPPING BOLD IDEAS.
            </span>
          </h1>

          <p className="text-base sm:text-xl font-bold text-[#1a1a1a] dark:text-zinc-200 leading-relaxed max-w-2xl mt-2">
            Hi, I&apos;m an ambitious 3rd-year CS Student & Java Backend Engineer. I specialize in JVM performance tuning, object-oriented systems design, and building rapid prototypes. Founder of <span className="underline decoration-[#FF5A36] dark:decoration-accent decoration-3 font-black text-[#FF5A36] dark:text-accent">Nueravos Community</span>.
          </p>

          {/* Desktop Launcher Shortcuts */}
          <div className="flex flex-wrap gap-3 mt-4">
            <button
              onClick={() => setTerminalOpen((prev) => !prev)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-black border-3 border-brutal-border brutal-shadow brutal-btn cursor-pointer ${
                terminalOpen ? "bg-[#FF5A36] text-white" : "bg-white text-foreground dark:bg-background dark:text-foreground"
              }`}
            >
              <TerminalIcon size={16} /> {terminalOpen ? "CLOSE_TERMINAL" : "RUN_TERMINAL.EXE"}
            </button>
            
            <button
              onClick={() => setProjectsOpen((prev) => !prev)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-black border-3 border-brutal-border brutal-shadow brutal-btn cursor-pointer ${
                projectsOpen ? "bg-[#FFC83B] text-black dark:bg-accent-yellow dark:text-black" : "bg-white text-foreground dark:bg-background dark:text-foreground"
              }`}
            >
              <FolderGit2 size={16} /> {projectsOpen ? "CLOSE_BENTO" : "OPEN_BENTO_LOGS.DB"}
            </button>
          </div>
        </section>

        {/* Workspace Layout - Grid of Windows */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left / Drag Area (Terminal + Logs) */}
          <div className="lg:col-span-7 flex flex-col gap-8 w-full">
            <AnimatePresence>
              {terminalOpen && (
                <TerminalWindow
                  isOpen={terminalOpen}
                  onClose={() => setTerminalOpen(false)}
                  isDarkMode={isDarkMode}
                />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {projectsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="w-full flex flex-col gap-4"
                >
                  <div className="flex items-center gap-2 border-b-2 border-brutal-border pb-1 select-none">
                    <Layers size={18} className="text-foreground dark:text-accent-yellow" />
                    <h2 className="text-lg font-black text-foreground dark:text-accent-yellow">BENTO_LOGS.DB</h2>
                  </div>
                  <BentoGrid />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Area (System Stats & Progress Tracks) */}
          <div className="lg:col-span-5 flex flex-col gap-8 w-full">
            <AnimatePresence>
              {upgradesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="w-full"
                >
                  <SystemUpgrades />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </section>
      </main>

      {/* Styled Brutalist Footer */}
      <footer className="w-full bg-white dark:bg-[#12131a] border-t-3 border-brutal-border py-6 text-center font-mono text-xs text-foreground/75 select-none mt-auto">
        <p className="font-bold">
          © {new Date().getFullYear()} DEVOS - ALL RIGHTS RESERVED. SECURE BACKENDS & SNAPPY UIs.
        </p>
      </footer>
    </div>
  );
}
