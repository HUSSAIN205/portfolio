"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, CheckCircle2, Code2, Github, Terminal, X } from "lucide-react";
import type { showReelI } from "@/data/show-reel";
import { Dialog, DialogPortal, DialogOverlay } from "@/components/ui/dialog";
import { parseVideoSource, sanitizeMediaUrl } from "./utils";

interface VideoModalProps {
  item: showReelI | null;
  onClose: () => void;
}

export function VideoModal({ item, onClose }: VideoModalProps) {
  const parsed = item
    ? parseVideoSource(item.videoUrl || item.vimeoId)
    : null;
  const previewSrc = item?.thumbnail ? sanitizeMediaUrl(item.thumbnail) : "";

  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DialogPortal>
        <DialogOverlay className="bg-black/85 backdrop-blur-md" />

        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-4 md:inset-10 z-50 flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 text-white shadow-2xl outline-none"
        >
          <DialogPrimitive.Title className="sr-only">
            {item?.title ?? "Project Details"}
          </DialogPrimitive.Title>

          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-white">
                <Github size={14} />
                {item?.repoName}
              </span>
              {item?.category && (
                <span
                  className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                  style={{
                    borderColor: `${item.accentColor}66`,
                    backgroundColor: `${item.accentColor}22`,
                  }}
                >
                  <Code2 size={10} />
                  {item.category}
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
          {item && (
            <div className="flex-1 overflow-y-auto p-6 md:p-10">
              <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-12">
                {/* Left: Details & Highlights */}
                <div className="flex flex-col gap-6 lg:col-span-7">
                  <div>
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-white/45">
                      Primary Language · {item.language}
                    </p>
                    <h3 className="font-mono text-3xl font-black uppercase tracking-tight text-white md:text-4xl">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-base leading-relaxed text-white/80">
                    {item.description}
                  </p>

                  <div>
                    <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                      Key Highlights
                    </h4>
                    <ul className="flex flex-col gap-2.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0"
                            style={{ color: item.accentColor }}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-white/90"
                    >
                      <Github size={15} />
                      Open Repository on GitHub
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                {/* Right: Optional Video, Screenshot, or Terminal Snippet */}
                <div className="flex flex-col gap-4 lg:col-span-5">
                  {parsed ? (
                    parsed.type === "direct" ? (
                      <div className="overflow-hidden rounded-xl border border-white/15 bg-black">
                        <video
                          key={parsed.src}
                          src={parsed.src}
                          autoPlay
                          controls
                          playsInline
                          className="aspect-video w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="overflow-hidden rounded-xl border border-white/15 bg-black">
                        <iframe
                          key={parsed.embedUrl}
                          src={parsed.embedUrl}
                          className="aspect-video w-full"
                          style={{ border: 0 }}
                          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; gyroscope; accelerometer"
                          referrerPolicy="strict-origin-when-cross-origin"
                          title={item.title}
                        />
                      </div>
                    )
                  ) : previewSrc ? (
                    <div className="overflow-hidden rounded-xl border border-white/15 bg-black/60">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewSrc}
                        alt={`${item.title} preview`}
                        className="w-full object-cover"
                      />
                    </div>
                  ) : null}

                  {item.snippet && (
                    <div className="overflow-hidden rounded-xl border border-white/15 bg-black/70">
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/55">
                          <Terminal size={12} />
                          {item.snippet.label}
                        </span>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-white/85">
                        <code>{item.snippet.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
