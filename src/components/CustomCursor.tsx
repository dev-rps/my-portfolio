"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  // Mouse coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring physics for smooth siri-like floating trail
  const trailConfig = { damping: 25, stiffness: 220, mass: 0.6 };
  const trailX = useSpring(cursorX, trailConfig);
  const trailY = useSpring(cursorY, trailConfig);

  // Quick spring for the center dot
  const dotConfig = { damping: 40, stiffness: 500, mass: 0.2 };
  const dotX = useSpring(cursorX, dotConfig);
  const dotY = useSpring(cursorY, dotConfig);

  useEffect(() => {
    setMounted(true);
    
    const checkTouch = () => {
      setIsTouchDevice(
        "ontouchstart" in window || navigator.maxTouchPoints > 0
      );
    };
    
    checkTouch();
    window.addEventListener("resize", checkTouch);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === "BUTTON" || 
        target.tagName === "A" || 
        target.closest("button") || 
        target.closest("a") ||
        target.getAttribute("role") === "button" ||
        target.classList.contains("brutal-btn") ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA";
      
      setIsHovered(!!isInteractive);
    };

    if (!isTouchDevice) {
      window.addEventListener("mousemove", moveCursor);
      window.addEventListener("mouseover", handleMouseOver);
    }

    return () => {
      window.removeEventListener("resize", checkTouch);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isTouchDevice]);

  if (!mounted || isTouchDevice) return null;

  return (
    <>
      {/* Siri-like Glowing Outer Wave Ring */}
      <motion.div
        style={{
          translateX: trailX,
          translateY: trailY,
        }}
        className="fixed top-0 left-0 pointer-events-none z-[9999] -ml-6 -mt-6 flex items-center justify-center"
        animate={{
          scale: isHovered ? 1.4 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Animated Siri Ring 1 */}
        <motion.div
          animate={{
            rotate: 360,
            borderRadius: ["42% 58% 70% 30% / 45% 45% 55% 55%", "70% 30% 52% 48% / 60% 40% 60% 40%", "42% 58% 70% 30% / 45% 45% 55% 55%"],
          }}
          transition={{
            rotate: { repeat: Infinity, duration: 6, ease: "linear" },
            borderRadius: { repeat: Infinity, duration: 4, ease: "easeInOut" },
          }}
          className="w-12 h-12 border-2 border-accent dark:border-accent opacity-60 shadow-[0_0_10px_var(--accent)] absolute"
        />

        {/* Animated Siri Ring 2 (Counter rotating) */}
        <motion.div
          animate={{
            rotate: -360,
            borderRadius: ["50% 50% 30% 70% / 50% 60% 40% 50%", "30% 70% 70% 30% / 50% 30% 70% 50%", "50% 50% 30% 70% / 50% 60% 40% 50%"],
          }}
          transition={{
            rotate: { repeat: Infinity, duration: 8, ease: "linear" },
            borderRadius: { repeat: Infinity, duration: 5, ease: "easeInOut" },
          }}
          className="w-10 h-10 border border-accent-secondary dark:border-accent opacity-40 shadow-[0_0_8px_var(--accent-secondary)] absolute"
        />
      </motion.div>

      {/* Tiny Core Focus Dot */}
      <motion.div
        style={{
          translateX: dotX,
          translateY: dotY,
        }}
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-foreground dark:bg-accent border border-background pointer-events-none z-[10000] -ml-1.25 -mt-1.25 rounded-full shadow-[0_0_4px_var(--foreground)]"
        animate={{
          scale: isHovered ? 0.6 : 1,
        }}
      />
    </>
  );
}
