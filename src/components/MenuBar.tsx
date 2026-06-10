"use client";

import { useEffect, useState } from "react";
import { Terminal, Sun, Moon, Cpu, Layers, Disc } from "lucide-react";

interface MenuBarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenTerminal: () => void;
  onOpenUpgrades: () => void;
  onOpenProjects: () => void;
}

export default function MenuBar({
  isDarkMode,
  toggleDarkMode,
  onOpenTerminal,
  onOpenUpgrades,
  onOpenProjects,
}: MenuBarProps) {
  const [time, setTime] = useState("");
  const [cpu, setCpu] = useState(14);
  const [ram, setRam] = useState(3.8);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateClock();
    const clockInterval = setInterval(updateClock, 1000);

    const statsInterval = setInterval(() => {
      setCpu((prev) => {
        const delta = Math.floor(Math.random() * 7) - 3;
        return Math.max(8, Math.min(65, prev + delta));
      });
      setRam((prev) => {
        const delta = Number((Math.random() * 0.2 - 0.1).toFixed(1));
        return Math.max(3.2, Math.min(5.8, Number((prev + delta).toFixed(1))));
      });
    }, 4000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(statsInterval);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white dark:bg-background border-b-3 border-brutal-border px-4 py-2 font-mono flex items-center justify-between text-xs sm:text-sm select-none">
      {/* System Brand / Desktop Icon */}
      <div className="flex items-center gap-3">
        <div className="font-extrabold text-black dark:text-black px-2.5 py-0.5 bg-accent-yellow border-2 border-brutal-border brutal-shadow-sm flex items-center gap-1.5 rotate-[-1deg]">
          <Disc size={13} className="animate-spin" /> DEVOS v4.0.0
        </div>
        <span className="hidden md:inline text-foreground/40 font-black">|</span>
        <span className="hidden md:inline font-bold text-foreground/80 dark:text-zinc-300">
          STATUS: COMPILING_
        </span>
      </div>

      {/* Navigation / Window Shortcuts */}
      <nav className="flex items-center gap-1 sm:gap-2">
        <button
          onClick={onOpenTerminal}
          className="px-3 py-1 font-black text-foreground border-2 border-transparent hover:border-brutal-border hover:bg-accent-blue hover:text-white transition-all flex items-center gap-1.5 cursor-pointer brutal-btn"
        >
          <Terminal size={14} /> <span>Terminal</span>
        </button>
        <button
          onClick={onOpenProjects}
          className="px-3 py-1 font-black text-foreground border-2 border-transparent hover:border-brutal-border hover:bg-accent-yellow hover:text-black transition-all flex items-center gap-1.5 cursor-pointer brutal-btn"
        >
          <Layers size={14} /> <span>Bento_Grid</span>
        </button>
        <button
          onClick={onOpenUpgrades}
          className="px-3 py-1 font-black text-foreground border-2 border-transparent hover:border-brutal-border hover:bg-accent hover:text-white transition-all flex items-center gap-1.5 cursor-pointer brutal-btn"
        >
          <Cpu size={14} /> <span>Upgrades</span>
        </button>
      </nav>

      {/* Stats, Clock & Toggler */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Dynamic Resource Pills */}
        <div className="hidden lg:flex items-center gap-2 pr-2 border-r-2 border-brutal-border">
          <span className="flex items-center gap-1 px-2 py-0.5 bg-[#1a1a1a] text-white dark:bg-background dark:text-foreground border border-brutal-border font-bold text-[11px]">
            <Cpu size={11} className="text-accent-yellow" /> CPU: {cpu}%
          </span>
          <span className="flex items-center gap-1 px-2 py-0.5 bg-[#1a1a1a] text-white dark:bg-background dark:text-foreground border border-brutal-border font-bold text-[11px]">
            <Layers size={11} className="text-accent-blue" /> RAM: {ram}GB
          </span>
        </div>

        {/* Rolling Time */}
        <div className="font-bold px-3 py-1 border-2 border-brutal-border bg-foreground text-background dark:bg-accent-yellow dark:text-black brutal-shadow-sm text-center">
          {time || "00:00:00"}
        </div>

        {/* Dark Mode Theme Selector */}
        <button
          onClick={toggleDarkMode}
          className="p-1.5 border-2 border-brutal-border bg-accent text-white dark:bg-accent dark:text-white brutal-btn brutal-shadow-sm flex items-center justify-center cursor-pointer"
          title="Toggle Theme"
        >
          {isDarkMode ? <Sun size={15} className="stroke-[2.5]" /> : <Moon size={15} className="stroke-[2.5]" />}
        </button>
      </div>
    </header>
  );
}
