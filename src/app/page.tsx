"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import AboutMe from "@/components/sections/about/about-me";
import Preloader from "@/components/common/preloader";
import ShowReel from "@/components/sections/showreel";
import AboutScrollSection from "@/components/sections/about/about-scroll-section";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Code-split below-the-fold sections so initial hydration stays lean
const SkillsSection = dynamic(
  () => import("@/components/sections/home/skills-section"),
);
const TimelineDemo = dynamic(() =>
  import("@/components/sections/home/timeline-demo").then(
    (m) => m.TimelineDemo,
  ),
);
const CollabSec = dynamic(
  () => import("@/components/sections/home/collab-section"),
);
const CalBooking = dynamic(
  () => import("@/components/sections/home/cal-booking"),
);

export default function Home() {
  // The Preloader owns load-progress state internally so updates never
  // re-render the main page tree.
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaded = () => {
    setIsLoading(false);
    document.body.style.cursor = "default";
    window.scrollTo(0, 0);
    setTimeout(() => {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.refresh();
    }, 200);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center scroll-smooth">
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={handleLoaded} />}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="w-full scroll-mt-24">
        <AboutMe />
      </section>

      <ShowReel />

      {/* About Scroll Section */}
      <section id="about" className="">
        <AboutScrollSection />
      </section>

      {/* Skills Section */}
      <section id="skills" className="w-full scroll-mt-24">
        <SkillsSection />
      </section>

      {/* Projects & Milestones Section */}
      <section id="projects" className="w-full scroll-mt-24">
        <TimelineDemo />
      </section>

      <CollabSec />

      {/* Contact Section */}
      <section id="contact" className="w-full scroll-mt-24">
        <CalBooking />
      </section>
    </div>
  );
}
