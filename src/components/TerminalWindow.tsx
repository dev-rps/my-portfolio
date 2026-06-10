"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, X, Minus, Square } from "lucide-react";

interface TerminalWindowProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

interface CommandHistory {
  input: string;
  output: React.ReactNode;
}

export default function TerminalWindow({
  isOpen,
  onClose,
  isDarkMode,
}: TerminalWindowProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      input: "system_init",
      output: (
        <div className="space-y-1">
          {/* LIGHT: terracotta red. DARK: accent (FFDE4D yellow) — original */}
          <p className="text-[#FF5A36] dark:text-accent font-black text-sm">
            ► NUERAVOS KERNEL v4.0.0 LOADED SUCCESSFULLY
          </p>
          {/* LIGHT: near-black. DARK: foreground */}
          <p className="text-[#1a1a1a] dark:text-foreground/90">
            Welcome to the developer workstation. Type commands in the shell to begin.
          </p>
          <p className="text-[#1a1a1a] dark:text-foreground/75">
            Available help directory: Type{" "}
            {/* LIGHT: near-black bold. DARK: accent yellow — original */}
            <span className="font-extrabold text-[#1a1a1a] dark:text-accent underline">help</span> and press Enter.
          </p>
        </div>
      ),
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const commandText = input.trim().toLowerCase();
    if (!commandText) return;

    let response: React.ReactNode = "";

    switch (commandText) {
      case "help":
        response = (
          /* LIGHT: near-black body. DARK: foreground */
          <div className="space-y-1.5 text-[#1a1a1a] dark:text-foreground/90">
            {/* LIGHT: near-black header. DARK: accent yellow — original */}
            <p className="font-extrabold text-[#1a1a1a] dark:text-accent">Available Shell Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 pl-2">
              {/* LIGHT: terracotta red keywords. DARK: accent-yellow — original */}
              <p>• <span className="font-black text-[#FF5A36] dark:text-accent-yellow">help</span> - Display directories.</p>
              <p>• <span className="font-black text-[#FF5A36] dark:text-accent-yellow">skills</span> - Print skill metrics.</p>
              <p>• <span className="font-black text-[#FF5A36] dark:text-accent-yellow">community</span> - View community logs.</p>
              <p>• <span className="font-black text-[#FF5A36] dark:text-accent-yellow">clear</span> - Clear output log.</p>
            </div>
          </div>
        );
        break;
 
      case "skills":
        response = (
          <div className="space-y-3 text-[#1a1a1a] dark:text-foreground/90 text-xs sm:text-sm">
            {/* LIGHT: slate blue ASCII art. DARK: theme blue */}
            <pre className="text-[#3E7CB1] dark:text-accent-blue font-extrabold leading-none select-none my-2 overflow-x-auto text-[8px] sm:text-[10px]">
{`   _  _ _  _ ____ ____ ____ _  _ ____ ____ 
   |\\ | |  | |___ |__/ |__| |  | |  | [__  
   | \\| |__| |___ |  \\ |  |  \\/  |__| ___] `}
            </pre>
            {/* LIGHT: linen cream panel. DARK: dark panel */}
            <div className="border-2 border-brutal-border p-3 space-y-2 bg-[#FAF6F0] dark:bg-[#1a1b26] brutal-shadow-sm text-[#1a1a1a] dark:text-zinc-300">
              {/* LIGHT: near-black labels. DARK: accent yellow */}
              <p>⚡ <span className="font-black text-[#1a1a1a] dark:text-accent">Core Java:</span> Multithreading, Project Loom Virtual Threads, GC strategies, concurrency locks.</p>
              <p>⚡ <span className="font-black text-[#1a1a1a] dark:text-accent">Architecture:</span> Spring Boot 3.x, REST, HikariCP Connection Pools, Redis, Kafka stream patterns.</p>
              <p>⚡ <span className="font-black text-[#1a1a1a] dark:text-accent">AI Agentic Workflows:</span> Prompt engineering, structured parsing, semantic tools routing.</p>
            </div>
          </div>
        );
        break;

      case "community":
        response = (
          <div className="space-y-2 text-[#1a1a1a] dark:text-foreground/90">
            {/* LIGHT: slate blue. DARK: theme blue */}
            <p className="font-black text-[#3E7CB1] dark:text-accent-blue text-sm">🌐 THE NUERAVOS DEVELOPER HUB</p>
            <p className="text-[#1a1a1a] dark:text-foreground/90">An ecosystem engineered for hackathon coordination, builder meetups, and open-source contributions.</p>
            {/* LIGHT: near-black stats. DARK: accent yellow — original */}
            <div className="flex flex-wrap gap-x-4 text-xs font-black text-[#1a1a1a] dark:text-accent mt-1">
              <span>[150+ MEMBERS]</span>
              <span>[5+ TECHNICAL WORKSHOPS]</span>
              <span>[12+ SHIPPED MVPS]</span>
            </div>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        response = (
          <p className="text-red-500">
            nueravos-shell: command not found: &apos;{commandText}&apos;. Type &apos;help&apos; to view help directory.
          </p>
        );
    }

    setHistory((prev) => [...prev, { input: commandText, output: response }]);
    setInput("");
  };

  if (!isOpen) return null;

  return (
    <motion.div
      drag
      dragHandleClassName="terminal-drag-header"
      dragMomentum={false}
      dragElastic={0.05}
      initial={{ x: 10, y: 30, scale: 0.98, opacity: 0 }}
      animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
      className="w-full max-w-2xl bg-white dark:bg-background border-3 border-brutal-border brutal-shadow-lg overflow-hidden flex flex-col font-mono text-sm absolute md:sticky md:top-24 z-30 cursor-default select-text"
      style={{ minHeight: "380px" }}
    >
      {/* Classic OS Title/Header Bar */}
      <div className="terminal-drag-header flex items-center justify-between bg-white dark:bg-background px-3 py-2 border-b-3 border-brutal-border cursor-move select-none gap-3">
        <div className="flex items-center gap-1.5 w-16">
          <button
            onClick={onClose}
            className="w-3.5 h-3.5 rounded-full bg-accent dark:bg-red-500 border-2 border-brutal-border flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
            title="Close"
          />
          <div className="w-3.5 h-3.5 rounded-full bg-accent-yellow dark:bg-red-400 border-2 border-brutal-border" />
          <div className="w-3.5 h-3.5 rounded-full bg-accent-green dark:bg-red-300 border-2 border-brutal-border" />
        </div>
        <div className="flex-1 titlebar-stripes hidden sm:block" />
        <span className="font-extrabold text-[11px] sm:text-xs text-foreground bg-white dark:bg-background px-2 whitespace-nowrap border border-brutal-border shadow-sm">
          nueravos-terminal.sh
        </span>
        <div className="flex-1 titlebar-stripes hidden sm:block" />
        <div className="w-16 hidden sm:block" />
      </div>

      {/* Terminal Output Area
          LIGHT: warm linen cream bg (#FAF6F0), near-black text
          DARK: variable background, foreground */}
      <div
        onClick={focusInput}
        className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[300px] bg-[#FAF6F0] dark:bg-background text-[#1a1a1a] dark:text-foreground"
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex items-center gap-1">
              <span className="text-accent dark:text-accent font-extrabold select-none">usr@nueravos:~$</span>
              <span className="font-extrabold text-[#1a1a1a] dark:text-foreground">{item.input}</span>
            </div>
            <div className="pl-4 border-l-2 border-dotted border-brutal-border/40 py-0.5">{item.output}</div>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Input Bar
          LIGHT: linen cream. DARK: body bg panel, black border */}
      <form
        onSubmit={handleCommand}
        className="flex items-center gap-1 px-4 py-2 border-t-3 border-brutal-border dark:border-black bg-[#FAF6F0] dark:bg-body-bg/50"
      >
        <span className="text-accent dark:text-black dark:bg-accent-green font-extrabold select-none px-1.5 py-0.5 border border-transparent dark:border-black">usr@nueravos:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none font-bold text-[#1a1a1a] dark:text-foreground caret-[#1a1a1a] dark:caret-foreground"
          autoFocus
          placeholder="Type command here..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>
    </motion.div>
  );
}
