"use client";

import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLenis } from "lenis/react";
import { showRealData, type showReelI } from "@/data/show-reel";
import { Grain } from "./grain";
import { ReelCard } from "./reel-card";
import { VideoModal } from "./video-modal";
import { parseVideoSource, sanitizeMediaUrl } from "./utils";

/**
 * Persistent backdrop for a single software project slide.
 * Renders an ambient accent aura + architectural grid + optional preview image
 * or video demo. Mounted once for active/adjacent slides — only opacity toggles.
 */
function ProjectBackdrop({
  item,
  isActive,
  mountVideo,
}: {
  item: showReelI;
  isActive: boolean;
  mountVideo: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const parsed = useMemo(
    () => parseVideoSource(item.videoUrl || item.vimeoId),
    [item.videoUrl, item.vimeoId],
  );
  const previewSrc = item.thumbnail ? sanitizeMediaUrl(item.thumbnail) : "";

  useEffect(() => {
    if (!videoRef.current) return;
    if (isActive && mountVideo) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isActive, mountVideo]);

  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        zIndex: isActive ? 2 : 1,
        opacity: isActive ? 1 : 0,
        transition: "opacity 0.7s ease-in-out",
      }}
    >
      {/* Subtle architectural grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient project accent glow */}
      <div
        className="absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full opacity-25 blur-[140px]"
        style={{ backgroundColor: item.accentColor }}
      />
      <div
        className="absolute -left-24 bottom-1/4 h-[340px] w-[340px] rounded-full opacity-15 blur-[120px]"
        style={{ backgroundColor: item.accentColor }}
      />

      {/* Optional screenshot / preview image */}
      {previewSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={previewSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          draggable={false}
        />
      )}

      {/* Optional background video player if videoUrl is provided */}
      {mountVideo && parsed && (
        parsed.type === "direct" ? (
          <video
            ref={videoRef}
            src={parsed.src}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : parsed.bgEmbedUrl ? (
          <iframe
            src={parsed.bgEmbedUrl}
            loading="lazy"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "max(100%, 177.78vh)",
              height: "max(100%, 56.25vw)",
              transform: "translate(-50%, -50%)",
              border: 0,
              pointerEvents: "none",
            }}
            allow="autoplay; encrypted-media; fullscreen"
            title={item.title}
          />
        ) : null
      )}

      {/* Cinematic grade overlays */}
      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/45 to-black/75" />
      <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/25 to-transparent" />
    </div>
  );
}

export default function ShowReel() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [locked, setLocked] = useState(false);
  const [modal, setModal] = useState<showReelI | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [lastNav, setLastNav] = useState(0);
  const [isTouch, setIsTouch] = useState(false);
  const [inView, setInView] = useState(true);

  const sectionRef = useRef<HTMLElement | null>(null);
  const lockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const lenis = useLenis();
  const hasRestedOnReel = useRef(false);
  const gestureSettled = useRef(false);
  const isScrollAnimating = useRef(false);
  const lastWheelAt = useRef(0);
  const gestureTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const total = showRealData.length;

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  // Pause autoplay timer when ShowReel is scrolled off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const mountedIndices = useMemo(() => {
    const set = new Set<number>();
    if (total === 0) return set;
    set.add(active);
    set.add((active + 1) % total);
    set.add((active - 1 + total) % total);
    return set;
  }, [active, total]);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 40 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 40 });

  // 10-second autoplay — pauses while modal is open or section is off-screen
  useEffect(() => {
    if (modal || !inView || total <= 1) return;
    const id = setInterval(() => {
      setDir(1);
      setActive((prev) => (prev + 1) % total);
    }, 10000);
    return () => clearInterval(id);
  }, [modal, inView, total, lastNav]);

  const navigate = useCallback(
    (step: number) => {
      if (locked || total <= 1) return;
      const next = (active + step + total) % total;
      setDir(step);
      setActive(next);
      setLastNav(Date.now());
      setLocked(true);
      if (lockTimer.current) clearTimeout(lockTimer.current);
      lockTimer.current = setTimeout(() => setLocked(false), 700);
    },
    [active, locked, total],
  );

  const handleDragStart = useCallback(
    (e: React.PointerEvent) => {
      if (modal) return;
      suppressClick.current = false;
      dragStart.current = { x: e.clientX, y: e.clientY };
    },
    [modal],
  );

  const handleDragEnd = useCallback(
    (e: React.PointerEvent) => {
      if (!dragStart.current || modal) return;
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      dragStart.current = null;

      const SWIPE_THRESHOLD = 50;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_THRESHOLD) {
        suppressClick.current = true;
        navigate(dx < 0 ? 1 : -1);
      }
    },
    [modal, navigate],
  );

  // Two-step scroll: 1st scroll down from top lands on ShowReel,
  // 2nd scroll down smoothly scrolls past ShowReel to the next section.
  useEffect(() => {
    const scrollToY = (targetY: number, duration = 0.75) => {
      isScrollAnimating.current = true;
      if (animTimer.current) clearTimeout(animTimer.current);

      const finish = () => {
        isScrollAnimating.current = false;
        if (
          hasRestedOnReel.current &&
          performance.now() - lastWheelAt.current >= 160
        ) {
          gestureSettled.current = true;
        }
      };

      if (lenis) {
        lenis.scrollTo(targetY, {
          duration,
          lock: true,
          force: true,
          onComplete: finish,
        });
        animTimer.current = setTimeout(finish, duration * 1000 + 80);
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
        animTimer.current = setTimeout(finish, duration * 1000 + 80);
      }
    };

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const reelTop = el.offsetTop;
      if (window.scrollY < reelTop - 60) {
        hasRestedOnReel.current = false;
        gestureSettled.current = false;
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (modal) return;
      const el = sectionRef.current;
      if (!el) return;
      if (Math.abs(e.deltaY) < 2) return;

      const y = window.scrollY;
      const reelTop = el.offsetTop;
      const reelBottom = reelTop + el.offsetHeight;

      // Once user has scrolled past ShowReel, let normal page scroll work freely
      if (y >= reelBottom - 40) return;

      // Detect pause between separate wheel/trackpad gestures (inertia debounce)
      lastWheelAt.current = performance.now();
      if (gestureTimer.current) clearTimeout(gestureTimer.current);
      gestureTimer.current = setTimeout(() => {
        if (!isScrollAnimating.current) {
          gestureSettled.current = true;
        }
      }, 160);

      // Absorb wheel events while a snap animation is in progress
      if (isScrollAnimating.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      if (e.deltaY > 0) {
        // 1st downward scroll from Hero (above ShowReel): snap cleanly onto ShowReel
        if (y < reelTop - 12 || !hasRestedOnReel.current) {
          e.preventDefault();
          e.stopPropagation();
          hasRestedOnReel.current = true;
          gestureSettled.current = false;
          if (Math.abs(y - reelTop) > 8) {
            scrollToY(reelTop, 0.75);
          }
          return;
        }

        // Still receiving inertia from the 1st scroll gesture — hold on ShowReel
        if (!gestureSettled.current) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        // 2nd downward scroll while resting on ShowReel: scroll past to next section
        e.preventDefault();
        e.stopPropagation();
        gestureSettled.current = false;
        scrollToY(reelBottom, 0.85);
        return;
      }

      // Upward scroll while resting near top of ShowReel: return cleanly to Hero
      if (e.deltaY < 0 && y <= reelTop + 20) {
        e.preventDefault();
        e.stopPropagation();
        hasRestedOnReel.current = false;
        gestureSettled.current = false;
        if (y > 8) {
          scrollToY(0, 0.75);
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel, { capture: true });
      if (gestureTimer.current) clearTimeout(gestureTimer.current);
      if (animTimer.current) clearTimeout(animTimer.current);
    };
  }, [lenis, modal]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") navigate(-1);
      if (e.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  if (total === 0) return null;

  return (
    <>
      <Grain />

      {/* Fullscreen project detail modal */}
      <VideoModal item={modal} onClose={() => setModal(null)} />

      <section
        ref={sectionRef}
        className={`relative h-dvh md:h-screen w-full select-none overflow-hidden bg-black ${
          modal || isTouch ? "cursor-auto" : "cursor-none"
        }`}
        style={{ touchAction: "pan-y" }}
        aria-label="Show Reel"
        onPointerDown={handleDragStart}
        onPointerUp={handleDragEnd}
        onMouseMove={(e) => {
          if (!modal) {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
          }
        }}
        onMouseEnter={() => {
          if (!modal) setCursorVisible(true);
        }}
        onMouseLeave={() => setCursorVisible(false)}
      >
        {showRealData.map((item, i) => {
          if (!mountedIndices.has(i)) return null;
          const mountVideo = isTouch ? i === active : true;
          return (
            <ProjectBackdrop
              key={`backdrop-${item.repoName}`}
              item={item}
              isActive={i === active}
              mountVideo={mountVideo}
            />
          );
        })}

        {/* Custom inspect cursor — desktop / fine-pointer only */}
        {!isTouch && (
          <motion.div
            style={{ x: springX, y: springY }}
            animate={{
              opacity: cursorVisible && !modal ? 1 : 0,
              scale: cursorVisible && !modal ? 1 : 0.5,
            }}
            transition={{
              opacity: { duration: 0.2 },
              scale: { duration: 0.2 },
            }}
            className="pointer-events-none fixed left-0 top-0 z-9998 flex size-18 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm"
          >
            <ArrowUpRight size={18} />
            <span className="font-mono text-[8px] font-bold tracking-widest uppercase">
              Open
            </span>
          </motion.div>
        )}

        {/* Full-bleed cards */}
        <AnimatePresence custom={dir} mode="wait">
          <ReelCard
            key={active}
            item={showRealData[active]}
            index={active}
            total={total}
            direction={dir}
            onOpen={() => {
              if (suppressClick.current) return;
              setModal(showRealData[active]);
            }}
          />
        </AnimatePresence>

        {/* Prev / Next + dot navigation */}
        <div
          className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              navigate(-1);
            }}
            disabled={total <= 1}
            aria-label="Previous project"
            whileHover={total <= 1 ? {} : { scale: 1.1 }}
            whileTap={total <= 1 ? {} : { scale: 0.92 }}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronLeft size={18} />
          </motion.button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
              <motion.button
                key={i}
                aria-label={`Go to project ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (i !== active) {
                    setDir(i > active ? 1 : -1);
                    setActive(i);
                    setLastNav(Date.now());
                  }
                }}
                animate={{
                  width: i === active ? 20 : 6,
                  opacity: i === active ? 1 : 0.35,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="h-1.5 cursor-pointer rounded-full bg-white"
              />
            ))}
          </div>

          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              navigate(1);
            }}
            disabled={total <= 1}
            aria-label="Next project"
            whileHover={total <= 1 ? {} : { scale: 1.1 }}
            whileTap={total <= 1 ? {} : { scale: 0.92 }}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronRight size={18} />
          </motion.button>
        </div>

        <AnimatePresence>
          {active === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 font-mono text-[10px] font-semibold tracking-[0.4em] text-white/30 uppercase"
            >
              Scroll to Explore ↓
            </motion.p>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
