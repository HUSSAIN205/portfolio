"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Github, Terminal } from "lucide-react";
import type { showReelI } from "@/data/show-reel";
import { CARD_VARIANTS } from "./constants";
import { padIndex } from "./utils";
import { ScrambleText } from "./scramble-text";

interface ReelCardProps {
  item: showReelI;
  index: number;
  total: number;
  direction: number;
  onOpen: () => void;
}

/**
 * HUD overlay for each software project slide — category, repo slug,
 * scramble title, description, tech stack chips, and terminal snippet preview.
 */
export function ReelCard({
  item,
  index,
  total,
  direction,
  onOpen,
}: ReelCardProps) {
  return (
    <motion.div
      key={item.title}
      custom={direction}
      variants={CARD_VARIANTS}
      initial="enter"
      animate="active"
      exit="exit"
      className="absolute inset-0 z-10"
      onClick={onOpen}
    >
      {/* Ghost index watermark */}
      <motion.span
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 0.06, x: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="pointer-events-none absolute bottom-0 right-6 select-none font-mono font-black leading-none text-white"
        style={{ fontSize: "clamp(160px, 26vw, 340px)", lineHeight: 0.85 }}
      >
        {padIndex(index)}
      </motion.span>

      {/* ── TOP HUD ── */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between px-6 pt-7 md:px-14">
        <div>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-mono text-[10px] font-semibold tracking-[0.4em] text-white/40 uppercase"
          >
            Software Works · GitHub
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="font-mono text-xl font-black uppercase tracking-tight text-white md:text-2xl"
          >
            Show Reel
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.24 }}
          className="flex items-center gap-2 pt-1"
        >
          <span className="mr-2 font-mono text-[10px] font-semibold tracking-[0.3em] text-white/40 uppercase">
            {padIndex(index)} / {padIndex(total - 1)}
          </span>
          <div className="hidden sm:flex items-center gap-2">
            {Array.from({ length: total }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scaleX: i === index ? 1 : 0.5,
                  opacity: i === index ? 1 : 0.2,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="h-[2px] w-6 origin-left rounded-full bg-white"
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── BOTTOM HUD ── */}
      <div className="absolute inset-x-0 bottom-24 md:bottom-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 px-6 md:px-14">
        <div className="flex max-w-2xl flex-col gap-3.5">
          {/* Category + Repo Slug */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.45 }}
            className="flex flex-wrap items-center gap-2"
          >
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md"
              style={{
                borderColor: `${item.accentColor}66`,
                backgroundColor: `${item.accentColor}22`,
              }}
            >
              <Code2 size={11} />
              {item.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[11px] text-white/75 backdrop-blur-md">
              <Github size={11} />
              {item.repoName}
            </span>
          </motion.div>

          {/* Title */}
          <h3
            className="font-mono font-black uppercase leading-[1.05] tracking-wider text-white"
            style={{
              fontSize: "clamp(1.75rem, 4.4vw, 3.6rem)",
              textShadow: "0 4px 40px rgba(0,0,0,0.95)",
            }}
          >
            <ScrambleText text={item.title} trigger />
          </h3>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.45 }}
            className="max-w-xl text-sm leading-relaxed text-white/75 md:text-base"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
          >
            {item.description}
          </motion.p>

          {/* Tech Stack + Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap items-center gap-2 pt-1"
          >
            {item.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/12 bg-black/40 px-3 py-1.5 font-mono text-[11px] font-medium text-white/90 backdrop-blur-md"
              >
                {tech}
              </span>
            ))}

            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-black transition-transform hover:scale-105"
            >
              <Github size={12} />
              View Repo
              <ArrowUpRight size={12} />
            </a>
          </motion.div>
        </div>

        {/* Desktop Terminal / Code Snippet Card */}
        {item.snippet && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.55 }}
            className="hidden lg:block w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-black/65 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/50">
                <Terminal size={11} />
                {item.snippet.label}
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-white/85">
              <code>{item.snippet.code}</code>
            </pre>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
