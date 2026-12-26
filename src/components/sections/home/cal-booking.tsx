"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getCalApi } from "@calcom/embed-react";
import PhraseAnimation from "@/components/common/phrase-reveal";

const CalBooking = () => {
  const containerRef = useRef(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax Logic
  const yImage = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const yCalendar = useTransform(scrollYProgress, [0, 1], [100, -100]);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  const handleBookClick = async () => {
    const cal = await getCalApi({ namespace: "30min" });
    cal("modal", {
      calLink: "kels893/30min",
    });
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full py-10 md:py-20 overflow-hidden px-4 md:px-8"
    >
      {/* 1. Heading with scroll-triggered reveal */}
      <div
        ref={headerRef}
        className="container relative z-10 mb-16 px-6 text-center mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={
            headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}
          }
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-4 w-fit rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium text-primary uppercase tracking-widest"
        >
          Book time
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
          animate={
            headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}
          }
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            <PhraseAnimation phrase="Let's  Make  Something " />
            <span className="block bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              <PhraseAnimation
                phrase="Awesome  Together"
                className="text-primary"
              />
            </span>
          </h3>
        </motion.div>

        {/* Sweeping line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={headerInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="mx-auto mt-6 h-px max-w-xs bg-linear-to-r from-primary/60 via-primary/20 to-transparent"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          Contact Us.
        </motion.div>
      </div>

      {/* 2. Responsive Container: Flex Column on Mobile, Block on Desktop */}
      <div className="relative flex flex-col items-center lg:block max-w-7xl mx-auto">
        {/* --- LAYER 1: The Image (ichigo2 moved slightly right) --- */}
        <motion.div
          style={{ y: yImage }}
          className="relative z-0 w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[500px] lg:ml-20 xl:ml-36 flex justify-center lg:justify-start"
        >
          <Image
            src="/ichigo2.png"
            alt="Profile photo"
            width={800}
            height={1000}
            loading="lazy"
            sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 500px"
            className="block object-contain w-full h-auto max-h-[380px] lg:max-h-[460px] drop-shadow-2xl"
          />
        </motion.div>

        {/* --- LAYER 2: The Overlays --- */}
        <motion.div
          style={{ y: yImage }}
          className="absolute -top-1 w-full h-32 md:h-60 bg-gradient-to-b from-background to-transparent pointer-events-none z-10"
        />
        <motion.div
          style={{ y: yImage }}
          className="absolute -bottom-1 w-full h-32 md:h-60 bg-gradient-to-t from-background to-transparent pointer-events-none z-10"
        />

        {/* --- LAYER 3: The Custom Cal Project Card (Sleeker & More Compact) --- */}
        <motion.div
          style={{ y: yCalendar }}
          className="
            relative z-30 mt-6 w-full max-w-md 
            lg:absolute lg:top-12 lg:right-4 xl:right-12 lg:mt-0 lg:w-[400px] xl:w-[450px]
          "
        >
          <div className="relative rounded-2xl bg-[#09090b]/95 border border-white/10 p-5 sm:p-6 md:p-7 shadow-2xl backdrop-blur-2xl overflow-hidden">
            {/* Red Corner Framing Marks */}
            <div className="absolute top-3.5 left-3.5 w-5 h-5 border-t-2 border-l-2 border-[#e11d48] pointer-events-none" />
            <div className="absolute top-3.5 right-3.5 w-5 h-5 border-t-2 border-r-2 border-[#e11d48] pointer-events-none" />
            <div className="absolute bottom-3.5 left-3.5 w-5 h-5 border-b-2 border-l-2 border-[#e11d48] pointer-events-none" />
            <div className="absolute bottom-3.5 right-3.5 w-5 h-5 border-b-2 border-r-2 border-[#e11d48] pointer-events-none" />

            {/* Status Badge */}
            <div className="flex items-center gap-2 mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e11d48] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e11d48]" />
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-300 font-semibold">
                AVAILABLE FOR PROJECTS
              </span>
            </div>

            {/* Title & Action Button */}
            <div className="flex items-center justify-between gap-3 mb-6 sm:mb-7">
              <div className="space-y-0.5">
                <h4 className="text-2xl sm:text-3xl md:text-[32px] font-black text-white tracking-tight leading-tight">
                  Got a project?
                </h4>
                <h4 className="text-2xl sm:text-3xl md:text-[32px] font-black text-[#e11d48] tracking-tight leading-tight">
                  Let&apos;s build it.
                </h4>
              </div>

              {/* White Round Arrow Button */}
              <motion.button
                onClick={handleBookClick}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="size-13 sm:size-15 md:size-16 rounded-full bg-white text-black flex items-center justify-center shadow-[0_8px_25px_rgba(255,255,255,0.2)] transition-colors hover:bg-neutral-100 cursor-pointer shrink-0 group"
                aria-label="Book a call on Cal.com"
                title="Book a call"
              >
                <ArrowUpRight className="size-6 sm:size-7 md:size-7 text-black stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>
            </div>

            {/* Bottom Disciplines Bar */}
            <div className="border-t border-white/10 pt-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-neutral-400">
              <span>WEB APPS</span>
              <span className="text-[#e11d48] font-bold">✦</span>
              <span>AI SYSTEMS</span>
              <span className="text-[#e11d48] font-bold">✦</span>
              <span>FULL-STACK</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CalBooking;
