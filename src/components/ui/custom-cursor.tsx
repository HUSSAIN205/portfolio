"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";

export default function CustomCursor() {
  const [hoverState, setHoverState] = useState<
    "default" | "link" | "button" | "text"
  >("default");
  const [hoverText, setHoverText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // MotionValues keep mousemove updates off React's render path (zero re-renders/sec)
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const dotX = useSpring(rawX, { stiffness: 1000, damping: 40, mass: 0.1 });
  const dotY = useSpring(rawY, { stiffness: 1000, damping: 40, mass: 0.1 });
  const ringX = useSpring(rawX, { stiffness: 400, damping: 28, mass: 0.5 });
  const ringY = useSpring(rawY, { stiffness: 400, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setIsVisible((prev) => (prev ? prev : true));
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target || !target.tagName) return;

      const clickable = target.closest(
        "a, button, input, textarea, select, [role='button'], .cursor-pointer",
      );

      if (clickable) {
        const text = clickable.getAttribute("data-cursor-text");
        if (text) {
          setHoverState("text");
          setHoverText(text);
        } else if (clickable.tagName.toLowerCase() === "a") {
          setHoverState("link");
        } else {
          setHoverState("button");
        }
      } else {
        setHoverState("default");
        setHoverText("");
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const style = document.createElement("style");
    style.innerHTML = `
      * {
        cursor: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, [rawX, rawY]);

  if (isTouchDevice || !isVisible) return null;

  const isHovering = hoverState !== "default";
  const showIcon = hoverState === "link";
  const showText = hoverState === "text";

  return (
    <>
      {/* Main dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Trailing circle / Hover state */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full mix-blend-difference"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isHovering ? 80 : 32,
          height: isHovering ? 80 : 32,
          backgroundColor: isHovering
            ? "rgba(255, 255, 255, 1)"
            : "transparent",
          border: isHovering
            ? "0px solid rgba(255, 255, 255, 0)"
            : "1px solid rgba(255, 255, 255, 1)",
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 28,
          mass: 0.5,
        }}
      >
        <AnimatePresence mode="wait">
          {showIcon && (
            <motion.div
              key="icon"
              initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
              transition={{ duration: 0.2 }}
              className="text-black"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </motion.div>
          )}
          {showText && (
            <motion.div
              key="text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-bold uppercase tracking-widest text-black"
            >
              {hoverText}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
