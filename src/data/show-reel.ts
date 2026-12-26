import { youtubeThumb, vimeoThumb } from "@/components/sections/showreel/utils";

export { youtubeThumb, vimeoThumb };

export interface showReelI {
  title: string;
  repoName: string;
  repoUrl: string;
  category: string;
  language: string;
  description: string;
  highlights: string[];
  techStack: string[];
  snippet?: {
    label: string;
    code: string;
  };
  accentColor: string;
  /** Optional preview image (local path in public/ or remote URL) */
  thumbnail?: string;
  /** Optional video demo source (YouTube, Vimeo, or local/remote MP4/WebM) */
  videoUrl?: string;
  /** @deprecated Use videoUrl instead */
  vimeoId?: string;
}

export const showRealData: showReelI[] = [
  {
    title: "EduSecure",
    repoName: "HUSSAIN205/EduSecure",
    repoUrl: "https://github.com/HUSSAIN205/EduSecure",
    category: "Full-Stack & AI Proctoring",
    language: "Python",
    description:
      "Django-based e-learning platform featuring course video playback, timestamped in-video pop quizzes, leaderboards, a custom staff panel, and real-time YOLOv8 webcam AI proctoring.",
    highlights: [
      "Real-time YOLOv8 webcam AI proctoring during lessons and exams",
      "YouTube & HTML5 course player with timestamped in-video pop quizzes",
      "Role-based accounts (Teacher, Student, Admin, Learner) with certificates",
      "Friend connections, leaderboards, and visibility-scoped study materials",
    ],
    techStack: ["Python", "Django", "YOLOv8", "OpenCV", "HTML/CSS/JS"],
    thumbnail:
      "https://raw.githubusercontent.com/HUSSAIN205/EduSecure/main/docs/images/dashboard.png",
    snippet: {
      label: "Architecture · Django + YOLOv8",
      code: `$ python manage.py runserver\n✓ AI Proctoring Engine  [YOLOv8 Active]\n✓ Pop-Quiz Sync         [Timestamped]\n✓ Staff Control Panel   [Ready]`,
    },
    accentColor: "#e11d2a",
  },
  {
    title: "IntelliBill ERP",
    repoName: "ismailqamri/intellibill",
    repoUrl: "https://github.com/ismailqamri/intellibill",
    category: "Full-Stack ERP & Billing",
    language: "TypeScript / JavaScript",
    description:
      "GST-enabled ERP and billing system for retail and wholesale businesses combining invoicing, inventory, purchases, double-direction accounting ledgers, and GST reporting.",
    highlights: [
      "MRP-inclusive GST invoicing with partial payments, customer advances, and sales returns",
      "Inventory CRUD with HSN codes, automatic stock changes, and low-stock alerts",
      "Double-direction accounting ledger across cash, UPI, bank, and card",
      "Dashboard analytics plus Sales, Purchase, and CGST/SGST/IGST reports",
    ],
    techStack: ["Next.js", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    thumbnail: "/projects/intellibill.jpg",
    snippet: {
      label: "API · GST Billing + Ledger",
      code: `POST /api/invoices     # MRP-inclusive GST\nGET  /api/ledger       # Credit / Debit balances\nGET  /api/reports/gst  # CGST / SGST / IGST`,
    },
    accentColor: "#f59e0b",
  },
  {
    title: "Rock Paper Scissors AI",
    repoName: "HUSSAIN205/Rock_Paper_Scissors",
    repoUrl: "https://github.com/HUSSAIN205/Rock_Paper_Scissors",
    category: "Computer Vision",
    language: "Python",
    description:
      "Real-time Rock, Paper, Scissors hand gesture detection and interactive Player vs. CPU webcam game powered by YOLOv8 and OpenCV.",
    highlights: [
      "Live webcam gesture detection & stabilization with YOLOv8",
      "Interactive Player vs. CPU mode with 3-second countdown rounds",
      "OpenCV HUD with bounding boxes, live move readout, and scoreboard",
      "Includes local training script (train.py), Colab notebook, and unit tests",
    ],
    techStack: ["Python", "YOLOv8", "OpenCV", "Roboflow"],
    thumbnail: "/projects/rock-paper-scissors.jpg",
    snippet: {
      label: "CLI · Live Webcam Mode",
      code: `$ python webcam.py --mode game --conf 0.45\n[SPACE] Start Round   [G] Detect/Game\n[M] Mirror View       [R] Reset Score`,
    },
    accentColor: "#38bdf8",
  },
  {
    title: "LLM Model Fetcher",
    repoName: "HUSSAIN205/llm-model-fetcher",
    repoUrl: "https://github.com/HUSSAIN205/llm-model-fetcher",
    category: "Developer CLI",
    language: "Python",
    description:
      "Zero-dependency Python CLI tool to fetch available models from OpenAI-compatible or Ollama API endpoints, smoke-test them concurrently, and generate AI harness configs.",
    highlights: [
      "Zero external dependencies — works with any OpenAI-compatible or Ollama endpoint",
      "Concurrent model smoke-testing (--workers) with glob filtering and JSON export",
      "Generates & merges configs for Claude Code, OpenCode, Codex CLI, Aider, Cline, and more",
      "Supports custom auth headers, reasoning models, and interactive setup",
    ],
    techStack: ["Python", "CLI", "OpenAI API", "Ollama"],
    thumbnail: "/projects/llm-model-fetcher.jpg",
    snippet: {
      label: "CLI · Probe & Config Gen",
      code: `$ python Fetch_models.py --base-url http://localhost:11434/v1 \\\n  --workers 4 --harness opencode --write-scope local`,
    },
    accentColor: "#a855f7",
  },
  {
    title: "College Policy RAG",
    repoName: "HUSSAIN205/college-policy-rag",
    repoUrl: "https://github.com/HUSSAIN205/college-policy-rag",
    category: "RAG / Applied LLM",
    language: "Python",
    description:
      "Minimal Retrieval-Augmented Generation pipeline for grounded Q&A over college policies using SentenceTransformers, ChromaDB, and the Groq API.",
    highlights: [
      "Encodes policy documents into dense vectors with all-MiniLM-L6-v2",
      "Retrieves top-k context from an in-memory ChromaDB vector collection",
      "Generates strictly grounded answers via Groq (temperature=0) to prevent hallucination",
      "Includes both standalone Python script (main.py) and Colab notebook",
    ],
    techStack: ["Python", "SentenceTransformers", "ChromaDB", "Groq API"],
    thumbnail: "/projects/college-policy-rag.jpg",
    snippet: {
      label: "Pipeline · Index → Retrieve → Generate",
      code: `Docs -> SentenceTransformer('all-MiniLM-L6-v2')\n     -> ChromaDB Similarity (top_k=2)\n     -> Groq LLM -> Grounded Answer`,
    },
    accentColor: "#10b981",
  },
  {
    title: "Groq AI CLI",
    repoName: "HUSSAIN205/groq-ai",
    repoUrl: "https://github.com/HUSSAIN205/groq-ai",
    category: "LLM Tooling",
    language: "Python",
    description:
      "Local Python CLI client for running fast chat completions with the Groq API, supporting custom prompts, system instructions, model selection, and streaming output.",
    highlights: [
      "Fast terminal chat completions powered by the Groq Python SDK",
      "Supports custom prompts, system instructions (-s), and model switching",
      "Real-time token streaming (--stream) and configurable sampling options",
      "Adapted from Google Colab notebook into a clean local CLI workflow",
    ],
    techStack: ["Python", "Groq SDK", "python-dotenv", "CLI"],
    thumbnail: "/projects/groq-ai.jpg",
    snippet: {
      label: "CLI · Streaming Inference",
      code: `$ python main.py --prompt "Summarize REST vs GraphQL" \\\n  --model llama-3.3-70b-versatile --stream`,
    },
    accentColor: "#f97316",
  },
  {
    title: "Text-to-Speech Converter",
    repoName: "HUSSAIN205/text-to-speech",
    repoUrl: "https://github.com/HUSSAIN205/text-to-speech",
    category: "Speech & Web App",
    language: "Python",
    description:
      "Interactive multilingual Text-to-Speech web application built with Python and Streamlit with instant browser playback, MP3 export, and ngrok public sharing.",
    highlights: [
      "Supports 6 languages: English, Hindi, Kannada, Marathi, Tamil, and Telugu",
      "Adjustable speech speed (Slow Speech Mode) for accessibility & learning",
      "In-memory BytesIO audio generation with browser playback and MP3 download",
      "Built-in pyngrok tunneling for instant public web sharing",
    ],
    techStack: ["Python", "Streamlit", "gTTS", "Pyngrok"],
    thumbnail: "/projects/text-to-speech.jpg",
    snippet: {
      label: "App · Multilingual TTS",
      code: `$ python -m streamlit run streamlit-tts.py\nLanguages: EN · HI · KN · MR · TA · TE\nExport: In-memory MP3 + ngrok tunnel`,
    },
    accentColor: "#eab308",
  },
  {
    title: "Background Remover",
    repoName: "HUSSAIN205/remove-background",
    repoUrl: "https://github.com/HUSSAIN205/remove-background",
    category: "Image Processing",
    language: "Python",
    description:
      "Lightweight Python image utility powered by rembg for automatic AI foreground segmentation and transparent PNG background removal.",
    highlights: [
      "AI-powered foreground detection using the rembg library",
      "Automated binary image ingestion and transparent PNG export",
      "Built for portraits, product photography, and graphic design workflows",
    ],
    techStack: ["Python", "rembg", "PNG/JPG"],
    thumbnail: "/projects/remove-background.jpg",
    snippet: {
      label: "Script · AI Segmentation",
      code: `with open("input.jpg", "rb") as src:\n    output = rembg.remove(src.read())\n# Saves transparent PNG foreground`,
    },
    accentColor: "#ec4899",
  },
];
