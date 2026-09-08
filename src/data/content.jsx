export const FOLDER_CONTENT = {
  "About Me": [
    {
      heading: "Khodor El Hajj Moussa",
      meta: "Betchay, Lebanon  |  +961 70 626 913  |  khodorhajjmoussa@gmail.com  |  khodorrdev.shop",
      body: "Computer Science undergraduate at Antonine University with hands-on experience in full-stack software development and building end-to-end applications. Proficient in React, Next.js, TypeScript, FastAPI, PostgreSQL, Docker, and Python, with additional experience in computer vision, developer tooling, and compiler fundamentals. Strong problem-solving skills with the ability to design, develop, deploy, and maintain reliable software solutions.",
      links: [
        { href: "/KHODOR-EL-HAJJ-MOUSSA-CV.pdf", label: "Download CV (PDF)" },
        { href: "/KHODOR-EL-HAJJ-MOUSSA-CV.docx", label: "DOCX" },
      ],
    },
    {
      heading: "Professional Summary",
      body: "I like to learn new technologies and apply them to projects that solve real problems or bring interesting ideas to life. Focused on cleaner architecture, stronger backend systems, useful user experiences, and projects that solve real problems — from 3D interactive experiences to real-world projects.",
    },
  ],
  Projects: [
    {
      heading: "Security Agent — Autonomous 22-Phase Security Review Orchestrator",
      meta: "Python, PowerShell, Node.js, Semgrep, Trivy, Gitleaks, Nuclei, CVSS, OWASP ASVS | Security Platform",
      body: "A deterministic 22-phase security review orchestrator for web apps and APIs — runs static tools, builds an attack model, dispatches focused hunters, blind-verifies every finding, and produces one ledger-derived report where every number is computed.",
      items: [
        "Built a DAG engine where config/lifecycle.json is the source of truth — 22 phases across discovery, verification, reporting — single active phase lease, 32-transition finding state machine, atomic staging to final.",
        "Implemented inventory, reachability grounding, and app graph from one scan — maps routes, sinks, and imports to flag unreachable dead code and to query public sinks and shared sink classes.",
        "Wired fail-closed engagement, coverage to OWASP ASVS/WSTG/API Top 10, and evidence bundles with redaction and SHA-256 — report is ledger-derived, not hand-typed, private research with sanitized report on request.",
      ],
      links: [
        {
          href: "https://github.com/khodorrHajj/Security-Agent",
          label: "GitHub (Private)",
        },
      ],
    },
    {
      heading: "QA Orchestrator — Autonomous White-Box Playwright Audit Engine",
      meta: "PowerShell, Playwright, TypeScript, JSON Schema, React, Express | QA Platform",
      body: "A white-box, code-aware QA audit engine for local web apps — reads source, plans against it, drives a real browser through every page and role, and produces a ledger-derived report with permanent Playwright regression tests.",
      items: [
        "Built a 6-phase deterministic engine with DFS tree traversal — serial leaves, parallel FE/BE wiring children — wiring inventory becomes the census the gates enforce.",
        "Enforced 6 anti-glance gates on every page: census, checklist, before/after evidence, sentinels, interaction ratio, and mutation — a page that only looks tested cannot pass.",
        "Derived QA-REPORT.md and coverage directly from the ledger, generated permanent specs from passing scenarios, and made results reproducible with atomic writes and Ajv validation.",
      ],
      links: [
        {
          href: "https://github.com/khodorrHajj/QA-Orchestrator",
          label: "GitHub",
        },
      ],
    },
    {
      heading: "Multi-Tenant RAG Platform",
      meta: "React, FastAPI, PostgreSQL, Docker, Redis, JWT | Full-Stack AI/RAG",
      body: "A multi-tenant RAG platform that enables users to upload PDFs and receive cited, LLM-generated answers.",
      items: [
        "Implemented hybrid vector and keyword search, reranking, confidence thresholds, re-retrieval, section detection, and multi-part query processing.",
        "Built Redis-based asynchronous processing, JWT authentication, tenant isolation, rate limiting, prompt-injection defenses, and Dockerized deployment and integrated React frontend with FastAPI backend.",
        "Architecture: React → FastAPI → pgvector + Redis workers, Docker. Role: full-stack ownership.",
      ],
      links: [
        {
          href: "https://github.com/khodorrHajj/Rag-System",
          label: "GitHub",
        },
      ],
    },
    {
      heading: "Khadamati — E-Government Services Platform",
      meta: "Laravel, PHP, Blade, JavaScript, Stripe, Google Cloud Vision | Laravel App",
      body: "An e-government platform connecting citizens, municipalities, and administrators through digital service workflows using Laravel PHP, Blade and JavaScript.",
      items: [
        "Implemented Lebanese ID OCR verification, Stripe payments, real-time chat, appointment booking, QR tracking, and role-based dashboards.",
        "Designed secure workflows for requests, approvals, payments, and administrative operations.",
        "Stack: Laravel PHP 8.2, Blade, Vite, Stripe, Google Cloud Vision. Focus: Lebanese ID OCR + secure workflows.",
      ],
      links: [
        {
          href: "https://github.com/khodorrHajj/Khadamati",
          label: "GitHub",
        },
      ],
    },
    {
      heading: "LiraTrack — Personal Finance Application",
      meta: "TypeScript, Next.js, React, FastAPI, PostgreSQL, Docker",
      body: "A personal finance application tailored to Lebanon's mixed LBP/USD environment.",
      items: [
        "Implemented OCR receipt scanning, SMS transaction drafts, bilingual support, PDF exports, Google OAuth, JWT authentication, and optional TOTP-based 2FA using TypeScript, Next.js and React.",
        "Containerized and integrated the frontend, FastAPI backend, and PostgreSQL database using Docker.",
        "Challenge: mixed LBP/USD wallets in Lebanon; solution bilingual + OCR + SMS drafts.",
      ],
      links: [
        {
          href: "https://github.com/khodorrHajj/Lebanese_Finance_Tracker",
          label: "GitHub",
        },
      ],
    },
    {
      heading: "ASL Real-Time Sign Language Translator",
      meta: "Python, FastAPI, MediaPipe, PyTorch, WebSockets | Computer Vision / ML",
      body: "A real-time ASL translation system using webcam streaming, WebSockets, and hand-landmark extraction that supports dynamic and static gesture recognition using MediaPipe, PyTorch and FastAPI.",
      items: [
        "Added GPT-2-based word suggestions and multi-frame stabilization to improve prediction consistency.",
        "Pipeline: MediaPipe landmarks → PyTorch ONNX + LSTM → GPT-2 suggestions.",
      ],
      links: [
        {
          href: "https://github.com/khodorrHajj/ASL-Real-Time-Sign-Language-Translator",
          label: "GitHub",
        },
      ],
    },
    {
      heading: "Compiler Workbench",
      meta: "C++, Qt | Desktop / Compiler Tooling",
      body: "A desktop Qt application for exploring compiler construction concepts through an integrated visual workbench.",
      items: [
        "Implemented automata design, lexical analysis, parsing, semantic analysis, symbol tables, AST inspection, and basic code generation using C++ and Qt for visual interface.",
        "Concepts: automata, parsing, AST, code gen; UI via Qt6.",
      ],
      links: [
        {
          href: "https://github.com/khodorrHajj/CompilerDesign",
          label: "GitHub",
        },
      ],
    },
  ],
  Skills: [
    {
      heading: "Languages & Frameworks",
      tags: [
        "JavaScript",
        "TypeScript",
        "Python",
        "PHP",
        "C++",
        "C#",
        "SQL",
        "CSS",
      ],
    },
    {
      heading: "Frontend",
      tags: [
        "React",
        "Next.js",
        "React Three Fiber",
        "Three.js",
        "Tailwind CSS",
      ],
    },
    {
      heading: "Backend & APIs",
      tags: ["FastAPI", "REST API", "JWT Authentication", "OAuth", "Bcrypt"],
    },
    {
      heading: "Databases",
      tags: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      heading: "ML / Computer Vision",
      tags: ["PyTorch", "MediaPipe", "OpenCV", "scikit-learn"],
    },
    {
      heading: "Tools & DevOps",
      tags: ["Docker", "Git", "pytest"],
    },
    {
      heading: "Soft Skills",
      tags: [
        "Leadership",
        "Communication",
        "Teamwork",
        "Organizational Skills",
        "Time Management",
        "Problem-Solving",
      ],
    },
    {
      heading: "Languages",
      tags: [
        "Arabic — Native",
        "English — Fluent",
        "French — Intermediate",
      ],
    },
  ],
  Experience: [
    {
      heading: "Coderaas — Full Stack Developer Intern",
      meta: "June 2026 – September 2026",
      items: [
        "Developed and maintained full-stack web applications utilizing React, Express.js, and Prisma.",
        "Designed and implemented new user-facing features while resolving critical bugs to improve application stability and user experience.",
        "Identified and patched backend security vulnerabilities to ensure robust system protection and data integrity.",
      ],
    },
    {
      heading: "Sync — Full Stack Developer Intern",
      meta: "June 2026 – September 2026",
      body: 'Develop "Jewebni," an AI-powered full-stack platform for automated order processing and inventory management.',
      items: [
        "Engineered a multi-tiered AI architecture (general, business-specific, and internal worker agents) backed by dynamic knowledge graphs built from scraped PDFs, DOCX files, and web menus.",
        "Integrated geolocation services to compute dynamic delivery charges and guide users to nearby business locations.",
        "Implemented comprehensive order workflows featuring automated pricing, returns processing, and voice assistant integration.",
      ],
    },
    {
      heading: "Jtech — Programming Instructor",
      meta: "September 2025 – May 2026",
      items: [
        "Taught robotics, circuit mechanics, and spatial logic through hands-on projects using Arduino and Minecraft Education.",
        "Guided students through building and programming physical electronics and interactive 3D environments to develop practical engineering skills.",
      ],
    },
    {
      heading: "Istay — Programming Instructor",
      meta: "September 2024 – May 2026",
      items: [
        "Instructed students in foundational programming and logic using Python Turtle, Micro:bit, and Microsoft MakeCode Arcade.",
        "Facilitated interactive coding sessions centered around 2D game development and hardware-software integration to build computational thinking.",
      ],
    },
  ],
  Education: [
    {
      heading: "Antonine University — Hadath, Lebanon",
      meta: "Bachelor of Science, Computer Science  |  September 2023 – January 2027",
      body: "Computer Science undergraduate. Expected graduation January 2027.",
    },
    {
      heading: "Notre Dame de Delivrance — Hadath, Lebanon",
      meta: "Graduated 2023",
      body: "",
    },
    {
      heading: "Languages",
      tags: [
        "Arabic — Native",
        "English — Fluent",
        "French — Intermediate",
      ],
    },
  ],
  Contact: [
    {
      heading: "Email",
      body: "khodorhajjmoussa@gmail.com",
      links: [
        {
          href: "mailto:khodorhajjmoussa@gmail.com",
          label: "Send email",
        },
      ],
    },
    {
      heading: "Phone",
      body: "+961 70 626 913",
      links: [
        {
          href: "tel:+96170626913",
          label: "Call",
        },
      ],
    },
    {
      heading: "Location",
      body: "Betchay, Lebanon",
    },
    {
      heading: "Website",
      body: "khodorrdev.shop",
      links: [
        {
          href: "https://khodorrdev.shop",
          label: "Open website",
        },
      ],
    },
    {
      heading: "GitHub",
      body: "github.com/khodorrHajj",
      links: [
        {
          href: "https://github.com/khodorrHajj",
          label: "Open GitHub",
        },
      ],
    },
    {
      heading: "Send a Message",
      body: "Prefer a form? Your message opens in your email client — no spam, no tracking.",
    },
  ],
};
