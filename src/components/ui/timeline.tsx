"use client";

import { useScroll, useTransform, motion, useInView } from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import PhraseAnimation from "@/components/common/phrase-reveal";

interface TimelineEntry {
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const headerInView = useInView(headerRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateHeight = () => {
      setHeight(el.scrollHeight);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 15%", "end 70%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="relative w-full overflow-hidden bg-background py-20 md:py-28 md:px-10"
      ref={containerRef}
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[340px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />

      {/* ── Section header ── */}
      <div
        ref={headerRef}
        className="container relative z-10 mx-auto mb-14 px-6 text-center md:mb-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={
            headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}
          }
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-4 w-fit rounded-full border border-primary/30 bg-primary/10 px-4 py-1 font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary"
        >
          ✦ Journey &amp; Milestones ✦
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
          animate={
            headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}
          }
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            <PhraseAnimation phrase="Experience &" />
            <span className="block bg-linear-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              <PhraseAnimation phrase="Highlights" className="text-primary" />
            </span>
          </h2>
        </motion.div>

        {/* Sweeping accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={headerInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="mx-auto mt-6 h-px max-w-xs bg-linear-to-r from-primary/60 via-primary/20 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-xl text-sm text-muted-foreground md:text-base"
        >
          Academic foundation, national hackathon builds, internship experience,
          and flagship software engineering projects.
        </motion.p>
      </div>

      {/* ── Timeline spine + rows ── */}
      <div ref={ref} className="relative mx-auto max-w-6xl px-4 pb-8 md:px-6">
        {data.map((item, index) => (
          <TimelineRow key={item.title} item={item} index={index} />
        ))}

        {/* Vertical spine aligned exactly with the 32px (size-8) node circle center:
            px-4 (16px) + 15px = 31px on mobile; md:px-6 (24px) + 15px = 39px on md+ */}
        <div
          style={{ height: height + "px" }}
          className="pointer-events-none absolute left-[31px] top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-border to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)] md:left-[39px]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-primary via-primary/60 to-transparent from-[0%] via-[15%]"
          />
        </div>
      </div>
    </div>
  );
};

// ── Per-row scroll-reveal wrapper ────────────────────────────────────────────
function TimelineRow({
  item,
  index,
}: {
  item: TimelineEntry;
  index: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const rowInView = useInView(rowRef, {
    once: true,
    margin: "0px 0px -60px 0px",
  });

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      animate={rowInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{
        duration: 0.75,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative flex flex-col gap-5 md:flex-row md:gap-10 ${
        index === 0 ? "pt-4" : "pt-12 md:pt-20"
      }`}
    >
      {/* Left sticky milestone rail — node circle is in-flow so it can never overlap text */}
      <div className="relative z-20 flex items-start gap-4 md:sticky md:top-32 md:w-64 md:shrink-0 md:self-start lg:w-72">
        <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background shadow-sm">
          <div className="size-2.5 rounded-full bg-primary" />
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-primary/80">
            0{index + 1}
          </span>
          <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {item.title}
          </h3>
          {item.subtitle && (
            <span className="mt-1 font-mono text-xs text-muted-foreground">
              {item.subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Right milestone card content */}
      <div className="w-full pl-12 md:pl-0">{item.content}</div>
    </motion.div>
  );
}
