import React from "react";
import Image from "next/image";
import { Timeline } from "@/components/ui/timeline";
import { FeatureCard } from "./features";
import PhraseAnimation from "@/components/common/phrase-reveal";

export function TimelineDemo() {
  const data = [
    {
      title: "Internships",
      content: (
        <div>
          <div className="mb-6">
            <Image
              src="/Qgraphy.png"
              alt="Qgraphy Logo"
              width={380}
              height={120}
              className="h-14 md:h-18 w-auto object-contain max-w-full drop-shadow-md"
            />
          </div>
          <h3 className="text-xs font-normal text-neutral-800 md:text-3xl dark:text-neutral-200">
            <PhraseAnimation phrase="Qgraphy - Branding, Logo & Graphic Design" />
          </h3>
          <p className="mb-8 text-xs text-muted-foreground md:text-lg mt-1.5">
            <PhraseAnimation phrase="Worked on video editing, motion graphics, and digital content creation for brand campaigns and client projects." />
          </p>
        </div>
      ),
    },
    {
      title: "Education",
      content: (
        <div>
          {/* AITM College Campus Image with Logo Overlay */}
          <div className="relative mb-6 w-full h-[260px] sm:h-[340px] md:h-[420px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl group">
            <Image
              src="/college edited.png"
              alt="Anjuman Institute of Technology & Management Campus"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none" />

            {/* Anjuman Logo Overlay */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10">
              <Image
                src="/High Quality Logo.png"
                alt="Anjuman Institute of Technology & Management Logo"
                width={220}
                height={70}
                className="h-12 sm:h-16 w-auto object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
              />
            </div>

            {/* Campus Badge */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10">
              <span className="inline-block rounded-full bg-primary/80 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                AITM Campus
              </span>
            </div>
          </div>

          <h3 className="text-xs font-normal text-neutral-800 md:text-3xl dark:text-neutral-200">
            <PhraseAnimation
              phrase={`Anjuman Institute of Technology & Management - Bachelor of Engineering in Artificial Intelligence & Machine Learning`}
            />
          </h3>
          <p className="mb-8 text-xs text-muted-foreground md:text-lg mt-1.5">
            <PhraseAnimation
              phrase={`Pursuing a B.E. with a focus on Artificial Intelligence, Machine Learning, and software development, while building practical skills through projects and hands-on learning.`}
            />
          </p>
        </div>
      ),
    },
    {
      title: "Hackathon",
      content: (
        <div>
          {/* SIH Logo */}
          <div className="mb-6">
            <Image
              src="/Sih.jpg"
              alt="Smart India Hackathon Logo"
              width={380}
              height={140}
              className="h-16 md:h-20 w-auto object-contain max-w-full rounded-xl drop-shadow-md"
            />
          </div>

          <h3 className="text-xs font-normal text-neutral-800 md:text-3xl dark:text-neutral-200">
            <PhraseAnimation phrase="SIH - Smart India Hackathon" />
          </h3>
          <p className="mb-8 text-xs text-muted-foreground md:text-lg mt-1.5">
            <PhraseAnimation phrase="Smart India Hackathon (SIH) Participant - Team Project Collaborated with a team to ideate, develop, and present a technology-driven solution for a real-world problem as part of India’s national-level hackathon." />
          </p>
        </div>
      ),
    },
    {
      title: "Project",
      content: (
        <div>
          {/* EduSecure Logo */}
          <div className="mb-6">
            <Image
              src="/EduSecure.png"
              alt="EduSecure Logo"
              width={380}
              height={140}
              className="h-16 md:h-20 w-auto object-contain max-w-full rounded-xl drop-shadow-md"
            />
          </div>

          <h3 className="text-xs font-normal text-neutral-800 md:text-3xl dark:text-neutral-200">
            <PhraseAnimation phrase="EduSecure — an AI-Powered Learning & Proctoring Platform" />
          </h3>
          <p className="mb-8 text-xs text-muted-foreground md:text-lg mt-1.5">
            <PhraseAnimation
              phrase={
                "EduSecure is an intelligent education platform designed for both " +
                "students and teachers, combining online learning with AI-assisted " +
                "examination proctoring. It includes features like automated " +
                "grading, AI-driven personalized learning paths, and secure " +
                "proctoring to ensure exam integrity."
              }
            />
          </p>
        </div>
      ),
    },
  ];
  return (
    <div className="relative w-full overflow-clip mt-10">
      <Timeline data={data} />
    </div>
  );
}
