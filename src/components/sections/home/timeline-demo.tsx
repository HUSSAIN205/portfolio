import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, GraduationCap, Layers, Sparkles } from "lucide-react";
import { Timeline } from "@/components/ui/timeline";

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-border/70 bg-background/70 px-3 py-1 font-mono text-[11px] text-muted-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export function TimelineDemo() {
  const data = [
    {
      title: "Education",
      subtitle: "B.E. in AI & ML",
      content: (
        <div className="group overflow-hidden rounded-2xl border border-border/60 bg-card/60 shadow-xl backdrop-blur-md transition-colors hover:border-primary/40">
          {/* Campus visual */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/college%20edited.png"
              alt="Anjuman Institute of Technology & Management Campus"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35" />

            {/* Framed crest badge so dark crest text stays crisp */}
            <div className="absolute left-4 top-4 z-10 flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md sm:left-5 sm:top-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/High%20Quality%20Logo.png"
                alt="Anjuman Institute of Technology & Management Logo"
                className="h-9 w-9 object-contain sm:h-11 sm:w-11"
              />
              <div className="hidden sm:block">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-900">
                  AITM Bhatkal
                </p>
                <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-600">
                  Est. 1980
                </p>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 sm:left-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-black/70 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                <GraduationCap size={13} className="text-primary" />
                AITM Campus
              </span>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <h4 className="text-lg font-bold tracking-tight text-foreground md:text-2xl">
              Anjuman Institute of Technology &amp; Management
            </h4>
            <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-primary">
              Bachelor of Engineering — Artificial Intelligence &amp; Machine Learning
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Pursuing a B.E. focused on Artificial Intelligence, Machine Learning,
              and software engineering — applying coursework directly into
              computer vision models, RAG pipelines, and full-stack web apps.
            </p>
            <TagList
              tags={[
                "Artificial Intelligence",
                "Machine Learning",
                "Python",
                "Data Structures",
                "Software Engineering",
              ]}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Project",
      subtitle: "Flagship Platform",
      content: (
        <div className="group overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 shadow-xl backdrop-blur-md transition-colors hover:border-primary/40 md:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            {/* Crisp light badge so the dark-navy EduSecure logo reads clearly in both themes */}
            <div className="inline-flex items-center rounded-xl border border-border/60 bg-white px-4 py-2.5 shadow-sm">
              <Image
                src="/EduSecure.png"
                alt="EduSecure Logo"
                width={180}
                height={56}
                className="h-10 w-auto object-contain md:h-12"
              />
            </div>

            <Link
              href="https://github.com/HUSSAIN205/EduSecure"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3.5 py-1.5 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Layers size={13} />
              GitHub Repo
              <ArrowUpRight size={13} />
            </Link>
          </div>

          <h4 className="text-lg font-bold tracking-tight text-foreground md:text-2xl">
            EduSecure — AI-Powered Learning &amp; Proctoring Platform
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Full-stack Django e-learning platform combining course video playback
            (YouTube &amp; HTML5), timestamped in-video pop quizzes, study
            materials, friend leaderboards, a custom staff panel, and real-time
            YOLOv8 webcam AI proctoring.
          </p>
          <TagList
            tags={["Python", "Django", "YOLOv8", "OpenCV", "SQLite / PostgreSQL"]}
          />
        </div>
      ),
    },
    {
      title: "Hackathon",
      subtitle: "National Level",
      content: (
        <div className="group overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 shadow-xl backdrop-blur-md transition-colors hover:border-primary/40 md:p-8">
          <div className="mb-5 flex flex-wrap items-center gap-4">
            <div className="relative h-16 w-28 overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm md:h-20 md:w-36">
              <Image
                src="/Sih.jpg"
                alt="Smart India Hackathon Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
              <Award size={13} />
              SIH Participant
            </span>
          </div>

          <h4 className="text-lg font-bold tracking-tight text-foreground md:text-2xl">
            Smart India Hackathon (SIH)
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Collaborated in a fast-paced engineering team to ideate, architect,
            and pitch a technology-driven software solution addressing a
            real-world problem statement for India&apos;s national-level hackathon.
          </p>
          <TagList
            tags={[
              "Team Collaboration",
              "Rapid Prototyping",
              "System Design",
              "Problem Solving",
            ]}
          />
        </div>
      ),
    },
    {
      title: "Internship",
      subtitle: "Creative & Digital",
      content: (
        <div className="group overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 shadow-xl backdrop-blur-md transition-colors hover:border-primary/40 md:p-8">
          <div className="mb-5 flex flex-wrap items-center gap-4">
            {/* Dark pill frame matches Qgraphy.png's black background seamlessly */}
            <div className="inline-flex items-center rounded-xl border border-white/15 bg-black px-4 py-2.5 shadow-sm">
              <Image
                src="/Qgraphy.png"
                alt="Qgraphy Logo"
                width={180}
                height={52}
                className="h-8 w-auto object-contain md:h-10"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <Sparkles size={13} className="text-primary" />
              Branding &amp; Media
            </span>
          </div>

          <h4 className="text-lg font-bold tracking-tight text-foreground md:text-2xl">
            Qgraphy — Branding, Motion &amp; Digital Design
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Delivered digital content, motion graphics, and visual brand assets
            for client campaigns — sharpening the visual eye and UX polish I now
            bring into frontend and product engineering.
          </p>
          <TagList
            tags={["UI/UX Polish", "Motion Graphics", "Visual Design", "Client Delivery"]}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
