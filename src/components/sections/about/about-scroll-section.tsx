"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Ratio: 5 units (3D scroll scrub) + 2 units (text reveal) = 7 total
const SCENE_DURATION = 5;
const TEXT_DURATION = 2;

// oklch(59.71% 0.23 23.86) ≈ #e11d2a — site-wide crimson accent
const redColor = "oklch(59.71% 0.23 23.86)";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Particle {
  cloud: Vec3;
  sphere: Vec3;
  torus: Vec3;
  size: number;
  isCrimson: boolean;
  phase: number;
}

// Golden-ratio icosahedron vertices & edges for crisp 3D wireframe
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_ICO_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < RAW_ICO_VERTS.length; i++) {
  for (let j = i + 1; j < RAW_ICO_VERTS.length; j++) {
    const d = Math.hypot(
      RAW_ICO_VERTS[i].x - RAW_ICO_VERTS[j].x,
      RAW_ICO_VERTS[i].y - RAW_ICO_VERTS[j].y,
      RAW_ICO_VERTS[i].z - RAW_ICO_VERTS[j].z,
    );
    if (d < 1.15) ICO_EDGES.push([i, j]);
  }
}

// Subdivide edges once for a denser secondary wireframe shell
const SUB_POINTS: Vec3[] = [...RAW_ICO_VERTS];
const SUB_EDGES: [number, number][] = [];
const midCache = new Map<string, number>();

function getMidpoint(a: number, b: number): number {
  const key = a < b ? `${a}-${b}` : `${b}-${a}`;
  const cached = midCache.get(key);
  if (cached !== undefined) return cached;
  const va = SUB_POINTS[a];
  const vb = SUB_POINTS[b];
  const mx = (va.x + vb.x) / 2;
  const my = (va.y + vb.y) / 2;
  const mz = (va.z + vb.z) / 2;
  const len = Math.hypot(mx, my, mz);
  const idx = SUB_POINTS.length;
  SUB_POINTS.push({ x: mx / len, y: my / len, z: mz / len });
  midCache.set(key, idx);
  return idx;
}

const ICO_FACES: [number, number, number][] = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

const edgeSet = new Set<string>();
function pushSubEdge(u: number, v: number) {
  const key = u < v ? `${u}-${v}` : `${v}-${u}`;
  if (!edgeSet.has(key)) {
    edgeSet.add(key);
    SUB_EDGES.push([u, v]);
  }
}

for (const [a, b, c] of ICO_FACES) {
  const ab = getMidpoint(a, b);
  const bc = getMidpoint(b, c);
  const ca = getMidpoint(c, a);
  pushSubEdge(a, ab);
  pushSubEdge(ab, b);
  pushSubEdge(b, bc);
  pushSubEdge(bc, c);
  pushSubEdge(c, ca);
  pushSubEdge(ca, a);
  pushSubEdge(ab, bc);
  pushSubEdge(bc, ca);
  pushSubEdge(ca, ab);
}

// Deterministic pseudo-random generator so SSR/client render identically
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createParticles(count: number): Particle[] {
  const rand = mulberry32(202605);
  const list: Particle[] = [];

  for (let i = 0; i < count; i++) {
    // 1. Dispersed nebula cloud
    const cr = 1.2 + rand() * 1.9;
    const cTheta = rand() * Math.PI * 2;
    const cPhi = Math.acos(2 * rand() - 1);
    const cloud: Vec3 = {
      x: cr * Math.sin(cPhi) * Math.cos(cTheta),
      y: cr * Math.sin(cPhi) * Math.sin(cTheta),
      z: cr * Math.cos(cPhi),
    };

    // 2. Fibonacci geodesic sphere shell
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const goldenAngle = i * Math.PI * (3 - Math.sqrt(5));
    const shellR = 0.92 + (rand() - 0.5) * 0.14;
    const sphere: Vec3 = {
      x: Math.cos(goldenAngle) * radiusAtY * shellR,
      y: y * shellR,
      z: Math.sin(goldenAngle) * radiusAtY * shellR,
    };

    // 3. Precision torus knot / orbital ring
    const t = (i / count) * Math.PI * 2 * 3;
    const tubeAngle = rand() * Math.PI * 2;
    const R = 0.88;
    const r = 0.28 + (rand() - 0.5) * 0.08;
    const torus: Vec3 = {
      x: (R + r * Math.cos(tubeAngle)) * Math.cos(t),
      y: (R + r * Math.cos(tubeAngle)) * Math.sin(t) * 0.72 + Math.sin(t * 2) * 0.16,
      z: r * Math.sin(tubeAngle) + Math.cos(t * 2) * 0.24,
    };

    list.push({
      cloud,
      sphere,
      torus,
      size: 0.9 + rand() * 1.8,
      isCrimson: rand() < 0.28,
      phase: rand() * Math.PI * 2,
    });
  }

  return list;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function rotateVec(v: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate around Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = v.x * cosY - v.z * sinY;
  const z1 = v.x * sinY + v.z * cosY;

  // Rotate around X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = v.y * cosX - z1 * sinX;
  const z2 = v.y * sinX + z1 * cosX;

  // Rotate around Z
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  return {
    x: x1 * cosZ - y2 * sinZ,
    y: x1 * sinZ + y2 * cosZ,
    z: z2,
  };
}

const PARTICLES = createParticles(520);

const AboutScrollSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const scrollProgressRef = useRef(0);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });

  // 60fps 3D wireframe + particle loop — pauses automatically when off-screen
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();

    const renderFrame = (now: number) => {
      const time = (now - start) * 0.001;
      const p = scrollProgressRef.current;

      // Smooth pointer parallax easing
      pointerCurrentRef.current.x +=
        (pointerTargetRef.current.x - pointerCurrentRef.current.x) * 0.06;
      pointerCurrentRef.current.y +=
        (pointerTargetRef.current.y - pointerCurrentRef.current.y) * 0.06;

      // Morph weights:
      // 0.0 -> 0.45: cloud -> geodesic sphere
      // 0.45 -> 1.0: geodesic sphere -> precision torus
      const toSphere = smoothstep(0.02, 0.42, p);
      const toTorus = smoothstep(0.55, 0.96, p);

      // Shift sculpture subtly right on desktop during phase 2 so it frames the About card
      const desktopShift = width >= 768 ? smoothstep(0.7, 1.0, p) * width * 0.2 : 0;
      const cx = width * 0.5 + desktopShift + pointerCurrentRef.current.x * 24;
      const cy = height * 0.5 + pointerCurrentRef.current.y * 18;

      const baseScale = Math.min(width, height) * (width < 640 ? 0.32 : 0.3);
      const zoomScale = baseScale * (0.92 + toSphere * 0.16 - toTorus * 0.05);
      const fov = 3.2;

      // Deep dark studio background + crimson radial aura
      ctx.fillStyle = "#060608";
      ctx.fillRect(0, 0, width, height);

      const auraRadius = Math.max(width, height) * 0.52;
      const aura = ctx.createRadialGradient(cx, cy, 0, cx, cy, auraRadius);
      aura.addColorStop(0, `rgba(225, 29, 42, ${0.14 + toSphere * 0.08})`);
      aura.addColorStop(0.45, "rgba(120, 12, 24, 0.07)");
      aura.addColorStop(1, "rgba(6, 6, 8, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 72;
      const gridOffsetY = (p * 140) % gridSize;
      ctx.beginPath();
      for (let gx = (width % gridSize) / 2; gx < width; gx += gridSize) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = gridOffsetY; gy < height; gy += gridSize) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Rotations driven by scroll + slow ambient spin + pointer
      const ry = p * Math.PI * 2.6 + time * 0.18 + pointerCurrentRef.current.x * 0.45;
      const rx = 0.35 + p * Math.PI * 0.75 + Math.sin(time * 0.35) * 0.12 - pointerCurrentRef.current.y * 0.35;
      const rz = p * 0.6 + time * 0.06;

      // 1. Draw subdivided wireframe geodesic lattice
      const wireAlpha = smoothstep(0.08, 0.45, p) * (1 - toTorus * 0.45);
      if (wireAlpha > 0.01) {
        const projectedSub = SUB_POINTS.map((pt) => {
          const pulse = 1 + Math.sin(time * 1.4 + pt.y * 3) * 0.018;
          const r = rotateVec(
            { x: pt.x * pulse, y: pt.y * pulse, z: pt.z * pulse },
            rx,
            ry,
            rz,
          );
          const persp = fov / (fov - r.z);
          return {
            x: cx + r.x * zoomScale * persp,
            y: cy + r.y * zoomScale * persp,
            z: r.z,
          };
        });

        ctx.lineWidth = 1;
        for (const [u, v] of SUB_EDGES) {
          const a = projectedSub[u];
          const b = projectedSub[v];
          const depth = (a.z + b.z) * 0.5;
          const alpha = Math.max(0.03, Math.min(0.45, (depth + 1.1) * 0.2)) * wireAlpha;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // Outer crimson primary icosahedron frame
        const outerScale = zoomScale * (1.28 - toTorus * 0.18);
        const projectedOuter = RAW_ICO_VERTS.map((pt) => {
          const r = rotateVec(pt, -rx * 0.6, ry * 0.75 + 0.4, -rz);
          const persp = fov / (fov - r.z);
          return {
            x: cx + r.x * outerScale * persp,
            y: cy + r.y * outerScale * persp,
            z: r.z,
          };
        });

        ctx.lineWidth = 1.25;
        for (const [u, v] of ICO_EDGES) {
          const a = projectedOuter[u];
          const b = projectedOuter[v];
          const depth = (a.z + b.z) * 0.5;
          const alpha = Math.max(0.08, Math.min(0.7, (depth + 1.1) * 0.3)) * wireAlpha;
          ctx.strokeStyle = `rgba(225, 29, 42, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // 2. Draw orbital telemetry rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(p * 1.2 + time * 0.08);
      ctx.strokeStyle = `rgba(225, 29, 42, ${(0.18 + toTorus * 0.2).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, zoomScale * 1.48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3. Project & depth-sort morphing particles
      const projectedParticles: {
        x: number;
        y: number;
        z: number;
        r: number;
        isCrimson: boolean;
        alpha: number;
      }[] = [];

      for (let i = 0; i < PARTICLES.length; i++) {
        const pt = PARTICLES[i];
        const drift = Math.sin(time * 1.3 + pt.phase) * 0.025 * (1 - toTorus * 0.5);

        const sx = lerp(pt.cloud.x, pt.sphere.x, toSphere);
        const sy = lerp(pt.cloud.y, pt.sphere.y, toSphere);
        const sz = lerp(pt.cloud.z, pt.sphere.z, toSphere);

        const mx = lerp(sx, pt.torus.x, toTorus) + drift;
        const my = lerp(sy, pt.torus.y, toTorus) + drift;
        const mz = lerp(sz, pt.torus.z, toTorus);

        const rot = rotateVec({ x: mx, y: my, z: mz }, rx, ry, rz);
        const persp = fov / (fov - rot.z);
        const alpha = Math.max(0.15, Math.min(0.95, (rot.z + 1.4) * 0.38));

        projectedParticles.push({
          x: cx + rot.x * zoomScale * persp,
          y: cy + rot.y * zoomScale * persp,
          z: rot.z,
          r: Math.max(0.7, pt.size * persp * 0.9),
          isCrimson: pt.isCrimson,
          alpha,
        });
      }

      projectedParticles.sort((a, b) => a.z - b.z);

      for (let i = 0; i < projectedParticles.length; i++) {
        const pt = projectedParticles[i];
        ctx.fillStyle = pt.isCrimson
          ? `rgba(225, 29, 42, ${pt.alpha.toFixed(3)})`
          : `rgba(245, 245, 250, ${(pt.alpha * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (isVisible) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && rafId === 0) {
          rafId = requestAnimationFrame(renderFrame);
        } else if (!isVisible && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(section);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      observer.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // GSAP ScrollTrigger timeline — scrubs the 3D scene & reveals the About card
  useGSAP(
    () => {
      if (!sectionRef.current || !pinWrapperRef.current || !textRef.current)
        return;

      const scrubProxy = { progress: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: pinWrapperRef.current,
          scrub: 0.5,
        },
      });

      // Phase 1 — scrub the 3D canvas morph from 0 -> 1
      tl.to(
        scrubProxy,
        {
          progress: 1,
          ease: "none",
          duration: SCENE_DURATION,
          onUpdate: () => {
            scrollProgressRef.current = scrubProxy.progress;
          },
        },
        0,
      );

      // Scroll hint fades out smoothly during the first part of the scrub
      const scrollHint =
        pinWrapperRef.current.querySelector<HTMLElement>("[data-scroll-hint]");

      if (scrollHint) {
        tl.to(
          scrollHint,
          { opacity: 0, ease: "none", duration: SCENE_DURATION * 0.45 },
          0,
        );
      }

      // Phase 2 — reveal the About card while the sculpted torus keeps spinning
      const overlay = textRef.current.querySelector<HTMLElement>(
        "[data-reveal-overlay]",
      );

      if (overlay) {
        tl.fromTo(
          overlay,
          { opacity: 0 },
          { opacity: 1, ease: "none", duration: TEXT_DURATION / 2 },
          SCENE_DURATION,
        );
      }

      const textLines =
        textRef.current.querySelectorAll<HTMLElement>("[data-reveal-line]");

      tl.fromTo(
        textLines.length ? textLines : textRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          duration: TEXT_DURATION,
          stagger: textLines.length
            ? TEXT_DURATION / (textLines.length * 2)
            : 0,
        },
        SCENE_DURATION,
      );

      const handleResize = () => {
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    },
    { scope: sectionRef, dependencies: [] },
  );

  return (
    <div ref={sectionRef} className="relative h-[700vh]">
      {/* Pinned container — holds both interactive 3D canvas and text overlay */}
      <div
        ref={pinWrapperRef}
        onPointerMove={(e) => {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          pointerTargetRef.current = { x: nx, y: ny };
        }}
        onPointerLeave={() => {
          pointerTargetRef.current = { x: 0, y: 0 };
        }}
        className="relative h-screen w-full overflow-hidden bg-[#060608]"
      >
        {/* Interactive 3D wireframe + particle morphing canvas */}
        <canvas ref={canvasRef} className="h-full w-full" />

        {/* Subtle HUD telemetry corner */}
        <div
          className="pointer-events-none absolute bottom-6 right-6 z-10 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-white/35 md:block"
        >
          <span>Neural Lattice // 520 Nodes</span>
        </div>

        {/* Scroll hint — nudges the user to keep scrolling */}
        <div
          data-scroll-hint
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 md:inset-y-auto md:bottom-10 md:justify-start"
        >
          <span
            className="text-[10px] uppercase tracking-[0.35em] text-white/70 md:text-xs"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Scroll to morph
          </span>
          <span
            className="flex h-9 w-5.5 items-start justify-center rounded-full border pt-2"
            style={{ borderColor: "oklch(59.71% 0.23 23.86 / 0.6)" }}
          >
            <span
              className="h-1.5 w-1.5 animate-bounce rounded-full"
              style={{ backgroundColor: redColor }}
            />
          </span>
        </div>

        {/* Creative about card — revealed once the morph sequence completes */}
        <div ref={textRef} className="pointer-events-none absolute inset-0">
          {/* Readability gradient over the canvas */}
          <div
            data-reveal-overlay
            className="absolute inset-0 bg-linear-to-r from-black/85 via-black/40 to-transparent opacity-0"
          />

          <div className="absolute inset-y-0 left-0 flex w-full flex-col justify-center px-6 sm:w-[55%] sm:px-14 lg:px-20">
            <div className="relative max-w-xl p-8 sm:p-10">
              {/* Corner brackets */}
              <div
                data-reveal-line
                className="absolute left-0 top-0 h-8 w-8 border-l border-t opacity-0"
                style={{ borderColor: "oklch(59.71% 0.23 23.86 / 0.6)" }}
              />
              <div
                data-reveal-line
                className="absolute right-0 top-0 h-8 w-8 border-r border-t opacity-0"
                style={{ borderColor: "oklch(59.71% 0.23 23.86 / 0.6)" }}
              />
              <div
                data-reveal-line
                className="absolute bottom-0 left-0 h-8 w-8 border-b border-l opacity-0"
                style={{ borderColor: "oklch(59.71% 0.23 23.86 / 0.6)" }}
              />
              <div
                data-reveal-line
                className="absolute bottom-0 right-0 h-8 w-8 border-b border-r opacity-0"
                style={{ borderColor: "oklch(59.71% 0.23 23.86 / 0.6)" }}
              />

              <p
                data-reveal-line
                className="mb-5 text-[10px] uppercase tracking-[0.3em] opacity-0 md:text-xs"
                style={{
                  fontFamily: "'DM Mono', monospace",
                  color: redColor,
                }}
              >
                ✦ About Me ✦
              </p>

              <h2
                data-reveal-line
                className="mb-5 text-3xl font-bold leading-[1.08] text-white opacity-0 sm:text-4xl lg:text-5xl"
              >
                Turning ideas &{" "}
                <span
                  className="font-normal italic"
                  style={{
                    fontFamily: "'DM Serif Display', Georgia, serif",
                    color: redColor,
                  }}
                >
                  code
                </span>{" "}
                into shipped software.
              </h2>

              <p
                data-reveal-line
                className="mb-6 max-w-md text-sm leading-relaxed text-white/70 opacity-0 sm:text-base"
              >
                Software developer, AI &amp; ML engineering student, and vibe
                coder building end-to-end systems — from full-stack web apps
                and GST ERPs to computer vision models, RAG pipelines, and
                developer CLIs. Always experimenting, automating the boring
                stuff, and shipping fast.
              </p>

              {/* Accent divider */}
              <div
                data-reveal-line
                className="mb-6 h-px w-24 opacity-0"
                style={{
                  backgroundImage: `linear-gradient(to right, ${redColor}, transparent)`,
                }}
              />

              {/* Discipline chips */}
              <div
                data-reveal-line
                className="mb-8 flex flex-wrap items-center gap-3 opacity-0"
              >
                {["VIBE CODER", "FULL-STACK DEV", "AI / ML BUILDER"].map(
                  (discipline, i) => (
                    <span
                      key={discipline}
                      className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/55"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {i !== 0 && (
                        <span
                          className="h-1 w-1 rounded-full"
                          style={{ backgroundColor: redColor }}
                        />
                      )}
                      {discipline}
                    </span>
                  ),
                )}
              </div>

              <p data-reveal-line className="opacity-0">
                <span
                  className="text-xs uppercase tracking-[0.25em] text-white"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  Always building · Open to collaborate
                </span>{" "}
                <span style={{ color: redColor }}>✦</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutScrollSection;
