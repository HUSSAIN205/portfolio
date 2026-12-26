"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import PhraseAnimation from "@/components/common/phrase-reveal";
import { SkillModal, type SkillItem } from "./skill-modal";

const SKILLS: SkillItem[] = [
  {
    name: "Python",
    icon: "/skills/python.svg",
    category: "AI · ML · CLI · Backend",
    accent: "#387EB8",
    summary:
      "My primary language for AI/ML pipelines, computer vision systems, RAG workflows, developer CLI tools, and full-stack Django applications.",
    highlights: [
      "Built real-time YOLOv8 & OpenCV detection pipelines for proctoring and gesture games",
      "Developed RAG and LLM tooling using SentenceTransformers, ChromaDB, and Groq",
      "Created zero-dependency CLIs, Streamlit apps, and automated image utilities",
    ],
    ecosystem: ["Django", "YOLOv8", "OpenCV", "ChromaDB", "Streamlit", "Groq"],
    projects: [
      { name: "EduSecure", url: "https://github.com/HUSSAIN205/EduSecure" },
      {
        name: "Rock_Paper_Scissors",
        url: "https://github.com/HUSSAIN205/Rock_Paper_Scissors",
      },
      {
        name: "llm-model-fetcher",
        url: "https://github.com/HUSSAIN205/llm-model-fetcher",
      },
    ],
    snippet: {
      label: "Python · RAG & CV Pipeline",
      code: `results = yolo_model.predict(frame, conf=0.45)\ncontext = chroma.query(query_texts=[prompt], n_results=2)\nreply = groq_client.chat.completions.create(...)`,
    },
  },
  {
    name: "TypeScript",
    icon: "/skills/typescript.svg",
    category: "Typed Web Apps",
    accent: "#3178C6",
    summary:
      "Used for building type-safe modern web interfaces, reusable UI component systems, and strict client-server data contracts.",
    highlights: [
      "Powers this interactive portfolio with GSAP, Framer Motion, and Radix UI",
      "Structures strongly typed state, API payloads, and invoice math hooks",
      "Prevents runtime bugs across complex multi-module Next.js frontends",
    ],
    ecosystem: ["Next.js", "React", "Tailwind CSS", "GSAP", "Framer Motion"],
    projects: [
      { name: "Portfolio", url: "https://github.com/HUSSAIN205/portfolio" },
      {
        name: "IntelliBill ERP",
        url: "https://github.com/ismailqamri/intellibill",
      },
    ],
    snippet: {
      label: "TypeScript · Typed Component Data",
      code: `export interface ProjectSpec {\n  repoName: string;\n  techStack: readonly string[];\n  accentColor: \`#\${string}\`;\n}`,
    },
  },
  {
    name: "JavaScript",
    icon: "/skills/javascript.svg",
    category: "Full-Stack & APIs",
    accent: "#F7DF1E",
    summary:
      "Core scripting language for interactive browser logic, RESTful Express backends, database models, and real-time DOM workflows.",
    highlights: [
      "Built Express 5 REST controllers for GST invoicing, purchases, and ledgers",
      "Implemented browser-side webcam proctoring hooks and dynamic UI updates",
      "Connects frontend clients smoothly to MongoDB and third-party APIs",
    ],
    ecosystem: ["Node.js", "Express 5", "Mongoose", "JWT", "REST APIs"],
    projects: [
      {
        name: "IntelliBill ERP",
        url: "https://github.com/ismailqamri/intellibill",
      },
    ],
    snippet: {
      label: "JavaScript · Express Controller",
      code: `router.post("/invoices", async (req, res) => {\n  const invoice = await createGstInvoice(req.body);\n  return res.status(201).json(invoice);\n});`,
    },
  },
  {
    name: "C",
    icon: "/skills/c.svg",
    category: "Systems Foundations",
    accent: "#00599C",
    summary:
      "Foundational procedural programming language used to build strong intuition around memory layout, pointers, and low-level execution.",
    highlights: [
      "Implemented core data structures from scratch (linked lists, stacks, queues, trees)",
      "Practiced manual memory management, pointers, and file I/O",
      "Strengthened algorithmic thinking and time/space complexity analysis",
    ],
    ecosystem: ["GCC", "Pointers & Memory", "Data Structures", "File I/O"],
    snippet: {
      label: "C · Binary Search",
      code: `int binary_search(const int *arr, int n, int target) {\n  int lo = 0, hi = n - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);\n  }\n  return -1;\n}`,
    },
  },
  {
    name: "C++",
    icon: "/skills/cpp.svg",
    category: "Algorithms & DSA",
    accent: "#00599C",
    summary:
      "Object-oriented and generic programming language used for problem solving, competitive algorithms, and high-performance logic.",
    highlights: [
      "Solved algorithmic problems using STL containers, graphs, and dynamic programming",
      "Applied OOP principles including classes, templates, and operator overloading",
      "Built fast console utilities with clean modular abstractions",
    ],
    ecosystem: ["STL", "OOP", "Graphs & DP", "Modern C++"],
    snippet: {
      label: "C++ · STL Graph Traversal",
      code: `std::vector<int> dist(n, -1);\nstd::queue<int> q;\nq.push(src);\ndist[src] = 0;`,
    },
  },
  {
    name: "HTML5",
    icon: "/skills/html5.svg",
    category: "Semantic Markup",
    accent: "#E34F26",
    summary:
      "Semantic structure and accessible markup forming the backbone of every web interface, Django template, and React application.",
    highlights: [
      "Structured multi-role dashboards and video players in Django templates",
      "Built accessible forms, dialogs, and landmark regions for SEO and screen readers",
      "Integrated HTML5 media elements (<video>, <canvas>) for interactive playback",
    ],
    ecosystem: ["Semantic Tags", "ARIA", "Canvas & Video", "SEO Metadata"],
    projects: [
      { name: "EduSecure", url: "https://github.com/HUSSAIN205/EduSecure" },
    ],
    snippet: {
      label: "HTML5 · Semantic Section",
      code: `<section aria-label="Skills">\n  <header><h2>Skills</h2></header>\n  <article>Interactive Language Cards</article>\n</section>`,
    },
  },
  {
    name: "CSS3",
    icon: "/skills/css3.svg",
    category: "Responsive Styling",
    accent: "#1572B6",
    summary:
      "Modern layout, glassmorphism, custom theming, and smooth motion styling powering responsive desktop and mobile experiences.",
    highlights: [
      "Crafted responsive Flexbox/Grid layouts with dark and light theme variables",
      "Styled cinematic overlays, backdrop blurs, gradients, and micro-interactions",
      "Combined Tailwind CSS utilities with custom keyframes and transitions",
    ],
    ecosystem: ["Tailwind CSS", "Flexbox & Grid", "CSS Variables", "Animations"],
    projects: [
      { name: "Portfolio", url: "https://github.com/HUSSAIN205/portfolio" },
    ],
    snippet: {
      label: "CSS3 · Glass Surface",
      code: `.skill-card {\n  backdrop-filter: blur(12px);\n  border: 1px solid oklch(1 0 0 / 12%);\n  transition: transform 0.3s ease;\n}`,
    },
  },
  {
    name: "SQL",
    icon: "/skills/sql.svg",
    category: "Relational Data",
    accent: "#0284C7",
    summary:
      "Structured query language for designing relational schemas, managing transactions, and writing fast analytical queries.",
    highlights: [
      "Modeled relational courses, quizzes, leaderboards, and user activity in SQLite/PostgreSQL",
      "Wrote joins, aggregations, and filtered reporting queries",
      "Maintained referential integrity across multi-table schemas",
    ],
    ecosystem: ["PostgreSQL", "SQLite", "Django ORM", "Schema Design"],
    projects: [
      { name: "EduSecure", url: "https://github.com/HUSSAIN205/EduSecure" },
    ],
    snippet: {
      label: "SQL · Leaderboard Query",
      code: `SELECT username, total_score, courses_enrolled\nFROM users_profile\nORDER BY total_score DESC\nLIMIT 10;`,
    },
  },
  {
    name: "React",
    icon: "/skills/react.svg",
    category: "Interactive UI",
    accent: "#61DAFB",
    summary:
      "Component-driven UI library for building stateful dashboards, POS-style invoice workflows, and motion-rich interfaces.",
    highlights: [
      "Built custom hooks like useInvoice for live GST calculations and keyboard shortcuts",
      "Integrated Radix UI primitives, GSAP ScrollTrigger, and Framer Motion",
      "Designed reusable, accessible cards, carousels, and modals",
    ],
    ecosystem: ["React 19", "Custom Hooks", "Radix UI", "Framer Motion"],
    projects: [
      { name: "Portfolio", url: "https://github.com/HUSSAIN205/portfolio" },
      {
        name: "IntelliBill ERP",
        url: "https://github.com/ismailqamri/intellibill",
      },
    ],
    snippet: {
      label: "React · Interactive State",
      code: `const [selected, setSelected] = useState<SkillItem | null>(null);\nreturn <SkillModal skill={selected} onClose={() => setSelected(null)} />;`,
    },
  },
  {
    name: "Next.js",
    icon: "/skills/nextjs.svg",
    category: "App Router & SSR",
    accent: "#ffffff",
    summary:
      "Full-stack React framework powering production portfolios and multi-module ERP dashboards with App Router and Turbopack.",
    highlights: [
      "Architected App Router pages with SEO metadata, sitemaps, and structured data",
      "Built multi-module business views (Dashboard, Sales, Purchases, Inventory, Reports)",
      "Optimized asset loading, responsive routing, and dark/light theme persistence",
    ],
    ecosystem: ["App Router", "Turbopack", "SSR / SSG", "next-themes"],
    projects: [
      { name: "Portfolio", url: "https://github.com/HUSSAIN205/portfolio" },
      {
        name: "IntelliBill ERP",
        url: "https://github.com/ismailqamri/intellibill",
      },
    ],
    snippet: {
      label: "Next.js · App Router Metadata",
      code: `export const metadata: Metadata = {\n  title: "Hussain Kola - Portfolio",\n  robots: { index: true, follow: true },\n};`,
    },
  },
  {
    name: "Django",
    icon: "/skills/django.svg",
    category: "Python Web & LMS",
    accent: "#0C4B33",
    summary:
      "Batteries-included Python web framework used to ship EduSecure with multi-role authentication, courses, quizzes, and staff tools.",
    highlights: [
      "Built modular Django apps for users, courses, quizzes, study materials, and adminpanel",
      "Extended AbstractUser with role-based workflows and unique learner IDs",
      "Integrated real-time YOLOv8 webcam proctoring endpoints into the lesson player",
    ],
    ecosystem: ["Django ORM", "AbstractUser", "Templates", "REST Endpoints"],
    projects: [
      { name: "EduSecure", url: "https://github.com/HUSSAIN205/EduSecure" },
    ],
    snippet: {
      label: "Django · Custom User & Apps",
      code: `INSTALLED_APPS = [\n  "users", "courses", "quizzes",\n  "study_materials", "dashboard", "adminpanel",\n]`,
    },
  },
  {
    name: "Node.js",
    icon: "/skills/nodejs.svg",
    category: "Express & REST APIs",
    accent: "#5FA04E",
    summary:
      "JavaScript server runtime used with Express and MongoDB to build scalable ERP APIs, JWT auth, and automated accounting ledgers.",
    highlights: [
      "Engineered Express 5 APIs for GST invoices, supplier credits, and double-entry ledgers",
      "Implemented JWT authentication with bcryptjs password hashing",
      "Built date-filtered Sales, Purchase, and CGST/SGST/IGST reporting endpoints",
    ],
    ecosystem: ["Express 5", "MongoDB", "Mongoose", "JWT", "bcryptjs"],
    projects: [
      {
        name: "IntelliBill ERP",
        url: "https://github.com/ismailqamri/intellibill",
      },
    ],
    snippet: {
      label: "Node.js · Express API Route",
      code: `app.use("/api/invoices", invoiceRoutes);\napp.use("/api/ledger", ledgerRoutes);\napp.use("/api/reports", reportRoutes);`,
    },
  },
  {
    name: "Claude Code",
    icon: "/skills/claude-code.svg",
    category: "Agentic Coding CLI",
    accent: "#D97757",
    summary:
      "Terminal-native AI coding agent used for multi-file refactoring, automated debugging, and rapid repository-wide implementation workflows.",
    highlights: [
      "Integrated into my LLM Model Fetcher CLI with automatic settings.json config merging",
      "Used for rapid code exploration, architectural planning, and test verification",
      "Configured custom model endpoints and harness setups across local projects",
    ],
    ecosystem: ["Terminal Agent", "settings.json", "MCP", "Git Workflows"],
    projects: [
      {
        name: "llm-model-fetcher",
        url: "https://github.com/HUSSAIN205/llm-model-fetcher",
      },
    ],
    snippet: {
      label: "Claude Code · Harness Config",
      code: `$ python Fetch_models.py --harness claude-code \\\n  --write-scope global\n✓ Merged ~/.claude/settings.json`,
    },
  },
  {
    name: "Antigravity",
    icon: "/skills/antigravity.svg",
    category: "Agentic IDE & Workflow",
    accent: "#38BDF8",
    summary:
      "Agent-first development environment used to orchestrate full-stack builds, browser QA verification, subagent workflows, and creative UI engineering.",
    highlights: [
      "Built and verified this interactive Next.js portfolio end-to-end with live browser checks",
      "Leverages parallel subagents, image generation, and automated type/lint validation",
      "Combines rapid iteration with structured planning and terminal automation",
    ],
    ecosystem: ["Agentic IDE", "Subagents", "Browser QA", "Skills & MCP"],
    projects: [
      { name: "Portfolio", url: "https://github.com/HUSSAIN205/portfolio" },
    ],
    snippet: {
      label: "Antigravity · Agentic Build Loop",
      code: `Plan -> Edit Components -> Generate Assets\n     -> tsc & eslint -> Live Browser Verify`,
    },
  },
  {
    name: "Codex",
    icon: "/skills/codex.svg",
    category: "OpenAI Coding Agent",
    accent: "#7A9DFF",
    summary:
      "OpenAI Codex CLI agent used for sandboxed task execution, code generation, and automated repository maintenance.",
    highlights: [
      "Supported directly in LLM Model Fetcher via automated config.toml generation",
      "Used for fast feature scaffolding, shell automation, and code review passes",
      "Wired to custom OpenAI-compatible and local Ollama model gateways",
    ],
    ecosystem: ["Codex CLI", "config.toml", "OpenAI API", "Sandbox"],
    projects: [
      {
        name: "llm-model-fetcher",
        url: "https://github.com/HUSSAIN205/llm-model-fetcher",
      },
    ],
    snippet: {
      label: "Codex · Harness Config",
      code: `$ python Fetch_models.py --harness codex \\\n  --base-url https://api.openai.com/v1\n✓ Generated config.toml`,
    },
  },
  {
    name: "OpenCode",
    icon: "/skills/opencode.svg",
    category: "Open-Source AI CLI",
    accent: "#6366F1",
    summary:
      "Open-source terminal coding agent connected to local Ollama servers and cloud LLM providers for flexible, provider-agnostic engineering.",
    highlights: [
      "First-class harness target in LLM Model Fetcher with opencode.json generation",
      "Runs smoothly against local Ollama endpoints as well as hosted inference APIs",
      "Enables fast terminal-based editing without vendor lock-in",
    ],
    ecosystem: ["opencode.json", "Ollama", "OpenAI-Compatible", "CLI"],
    projects: [
      {
        name: "llm-model-fetcher",
        url: "https://github.com/HUSSAIN205/llm-model-fetcher",
      },
    ],
    snippet: {
      label: "OpenCode · Local Ollama Setup",
      code: `$ python Fetch_models.py --base-url http://localhost:11434/v1 \\\n  --workers 4 --harness opencode --write-scope local`,
    },
  },
];

export default function SkillsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const headerInView = useInView(headerRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  });

  return (
    <>
      <SkillModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} />

      <div className="relative w-full overflow-hidden py-20 md:py-28 px-4 md:px-8">
        {/* Subtle ambient background glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[360px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />

        <div className="mx-auto max-w-6xl">
          {/* Heading block above programming language images */}
          <div ref={headerRef} className="mb-14 text-center">
            <motion.div
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={
                headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}
              }
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mb-4 w-fit rounded-full border border-primary/30 bg-primary/10 px-4 py-1 font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary"
            >
              ✦ Technical Stack ✦
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              animate={
                headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}
              }
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
                <PhraseAnimation phrase="Skills" />
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground md:text-base">
                Click any language, framework, or AI coding tool below to
                preview how I use it across my projects.
              </p>
            </motion.div>
          </div>

          {/* Programming language, framework & AI tool cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-4">
            {SKILLS.map((skill, index) => (
              <motion.button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                aria-label={`Preview ${skill.name} details`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{
                  duration: 0.5,
                  delay: (index % 4) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex cursor-pointer flex-col items-center justify-center gap-3.5 overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 text-center backdrop-blur-md transition-colors hover:border-primary/40"
              >
                {/* Hover accent glow */}
                <div
                  className="pointer-events-none absolute -top-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                  style={{ backgroundColor: skill.accent }}
                />

                <div className="relative flex size-14 items-center justify-center rounded-xl border border-border/50 bg-background/80 p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-110">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={skill.icon}
                    alt={`${skill.name} logo`}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-sm font-bold tracking-wide text-foreground">
                    {skill.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {skill.category}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
