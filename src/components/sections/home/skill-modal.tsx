"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, CheckCircle2, Code2, Terminal, X } from "lucide-react";
import { Dialog, DialogOverlay, DialogPortal } from "@/components/ui/dialog";

export interface SkillItem {
  name: string;
  icon: string;
  category: string;
  accent: string;
  summary: string;
  highlights: string[];
  ecosystem: string[];
  projects?: { name: string; url: string }[];
  snippet: {
    label: string;
    code: string;
  };
}

interface SkillModalProps {
  skill: SkillItem | null;
  onClose: () => void;
}

/**
 * Full-screen/dialog preview modal for a selected programming language or
 * framework — mirrors the Show Reel modal experience on card click.
 */
export function SkillModal({ skill, onClose }: SkillModalProps) {
  return (
    <Dialog open={!!skill} onOpenChange={(open) => !open && onClose()}>
      <DialogPortal>
        <DialogOverlay className="bg-black/85 backdrop-blur-md" />

        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-4 md:inset-10 z-50 flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 text-white shadow-2xl outline-none"
        >
          <DialogPrimitive.Title className="sr-only">
            {skill?.name ?? "Language Preview"}
          </DialogPrimitive.Title>

          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-white">
                <Code2 size={14} />
                {skill?.name}
              </span>
              {skill?.category && (
                <span
                  className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                  style={{
                    borderColor: `${skill.accent}66`,
                    backgroundColor: `${skill.accent}22`,
                  }}
                >
                  {skill.category}
                </span>
              )}
            </div>

            <DialogPrimitive.Close
              onClick={onClose}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/25"
            >
              <X size={16} />
              <span className="sr-only">Close</span>
            </DialogPrimitive.Close>
          </div>

          {/* Body */}
          {skill && (
            <div className="flex-1 overflow-y-auto p-6 md:p-10">
              <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-12">
                {/* Left: Description, Highlights, Ecosystem & Projects */}
                <div className="flex flex-col gap-6 lg:col-span-7">
                  <div>
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-white/45">
                      Skill Preview · {skill.category}
                    </p>
                    <h3 className="font-mono text-3xl font-black uppercase tracking-tight text-white md:text-4xl">
                      {skill.name}
                    </h3>
                  </div>

                  <p className="text-base leading-relaxed text-white/80">
                    {skill.summary}
                  </p>

                  <div>
                    <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                      How I Use {skill.name}
                    </h4>
                    <ul className="flex flex-col gap-2.5">
                      {skill.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0"
                            style={{ color: skill.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                      Libraries & Ecosystem
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skill.ecosystem.map((lib) => (
                        <span
                          key={lib}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/90"
                        >
                          {lib}
                        </span>
                      ))}
                    </div>
                  </div>

                  {skill.projects && skill.projects.length > 0 && (
                    <div>
                      <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                        Built With {skill.name}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {skill.projects.map((proj) => (
                          <a
                            key={proj.name}
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-white/90"
                          >
                            {proj.name}
                            <ArrowUpRight size={14} />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Language Emblem + Code Preview */}
                <div className="flex flex-col gap-4 lg:col-span-5">
                  <div className="relative flex items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-black/60 p-10">
                    <div
                      className="pointer-events-none absolute h-40 w-40 rounded-full opacity-25 blur-3xl"
                      style={{ backgroundColor: skill.accent }}
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skill.icon}
                      alt={`${skill.name} logo`}
                      className="relative z-10 size-28 object-contain drop-shadow-2xl"
                    />
                  </div>

                  <div className="overflow-hidden rounded-xl border border-white/15 bg-black/70">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                      <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/55">
                        <Terminal size={12} />
                        {skill.snippet.label}
                      </span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-white/85">
                      <code>{skill.snippet.code}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
