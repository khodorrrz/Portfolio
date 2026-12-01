export const FOLDER_CONTENT = {
  "About Me": [
    {
      heading: "Khodor El Hajj Moussa",
      meta: "Beirut, Lebanon  |  +961 70 626 913  |  khodorhajjmoussa@gmail.com  |  khodorrdev.shop",
      body: "Full Stack Developer with nearly two years of experience building React, Node.js/Express, and Python/FastAPI applications, with hands-on DevOps and security work across AWS and Azure. At Coderaas, modernizes a legacy VB6 POS platform while working across Docker, AWS Elastic Beanstalk, CI/CD, Redis/PostgreSQL reliability, and application security.",
      links: [
        { href: "/KHODOR-EL-HAJJ-MOUSSA-CV.pdf", label: "Download CV (PDF)" },
        { href: "/KHODOR-EL-HAJJ-MOUSSA-CV.docx", label: "DOCX" },
      ],
    },
    {
      heading: "Focus",
      body: "DevOps and security-focused full-stack developer. I build and operate containerized applications on AWS and Azure, wire CI/CD and security checks into the pipeline, and fix the reliability and authorization problems that show up in production. BSc Computer Science, Antonine University (Graduated Nov 2026).",
    },
  ],
  Projects: [
    {
      heading: "LiraTrack on Azure — Dockerized Full-Stack App with CI/CD",
      meta: "Azure DevOps, Docker, ACR, App Service, Azure Functions, Azure SQL, Key Vault, Application Insights",
      body: "Containerized a FastAPI/Next.js personal finance app and deployed it to Azure through a self-hosted build agent, Key Vault-backed secrets, and managed identities.",
      items: [
        "Built a two-stage Azure DevOps YAML pipeline: pytest, Docker image builds, ACR push, and deployment to App Service and a Python Function App (build 1m18s, deploy 3m37s).",
        "Secured Azure SQL with Key Vault and system-assigned managed identities; moved secrets out of config and enforced TLS.",
        "Added Application Insights, Log Analytics, budget alerts, and a timer function that deallocates the build VM outside working hours.",
      ],
      links: [
        {
          href: "https://github.com/khodorrHajj/Lebanese_Finance_Tracker",
          label: "GitHub (base app)",
        },
      ],
    },
    {
      heading: "Security Agent — Autonomous 22-Phase Security Review Orchestrator",
      meta: "Python, PowerShell, Node.js, Semgrep, Trivy, Gitleaks, Nuclei, CVSS, OWASP ASVS | Security Platform",
      body: "A deterministic 22-phase security review orchestrator for web apps and APIs — runs static tools, builds an attack model, dispatches focused hunters, blind-verifies every finding, and produces one ledger-derived report where every number is computed.",
      items: [
        "Built a DAG engine where config/lifecycle.json is the source of truth — 22 phases across discovery, verification and reporting — with a single active phase lease, a 32-transition finding state machine, and atomic staging to final.",
        "Implemented inventory, reachability grounding, and app graph from one scan — maps routes, sinks and imports to flag unreachable dead code and to query public sinks and shared sink classes.",
        "Wired fail-closed engagement, coverage to OWASP ASVS/WSTG/API Top 10, and evidence bundles with redaction and SHA-256; the report is ledger-derived, not hand-typed. Runs as a CI security gate.",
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
        "Enforced 6 anti-glance gates on every page: census, checklist, before/after evidence, sentinels, interaction ratio and mutation — a page that only looks tested cannot pass.",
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
        "Implemented hybrid vector and keyword search, reranking, confidence thresholds, re-retrieval, section detection and multi-part query processing.",
        "Built Redis-based asynchronous processing, JWT authentication, tenant isolation, rate limiting, prompt-injection defenses, and Dockerized deployment; integrated the React frontend with the FastAPI backend.",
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
      body: "An e-government platform connecting citizens, municipalities and administrators through digital service workflows using Laravel PHP, Blade and JavaScript.",
      items: [
        "Implemented Lebanese ID OCR verification, Stripe payments, real-time chat, appointment booking, QR tracking and role-based dashboards.",
        "Designed secure workflows for requests, approvals, payments and administrative operations.",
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
      heading: "ASL Real-Time Sign Language Translator",
      meta: "Python, FastAPI, MediaPipe, PyTorch, WebSockets | Computer Vision / ML",
      body: "A real-time ASL translation system using webcam streaming, WebSockets and hand-landmark extraction that supports dynamic and static gesture recognition using MediaPipe, PyTorch and FastAPI.",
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
        "Implemented automata design, lexical analysis, parsing, semantic analysis, symbol tables, AST inspection and basic code generation using C++ and Qt.",
        "Concepts: automata, parsing, AST, code generation; UI via Qt6.",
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
      heading: "Cloud",
      tags: [
        "AWS Elastic Beanstalk",
        "Azure App Service",
        "Azure Functions",
        "Azure Container Registry (ACR)",
        "Azure Key Vault",
        "Azure SQL",
        "Application Insights",
      ],
    },
    {
      heading: "DevOps",
      tags: [
        "Docker",
        "Docker Compose",
        "Azure DevOps",
        "GitHub Actions",
        "Promtail/Loki",
        "Linux",
        "Secrets management",
        "TLS",
      ],
    },
    {
      heading: "Backend & Data",
      tags: [
        "Node.js",
        "Express",
        "Python",
        "FastAPI",
        "REST APIs",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "pgvector",
      ],
    },
    {
      heading: "Frontend",
      tags: ["React", "Next.js", "TypeScript", "JavaScript"],
    },
    {
      heading: "Security & Testing",
      tags: ["JWT", "OAuth", "RBAC", "OWASP ASVS", "Vitest", "pytest"],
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
      heading: "Coderaas — Full Stack Developer",
      meta: "May 2025 – Present  |  Beirut, Lebanon (Hybrid)",
      items: [
        "Built a security-analysis agent into the CI pipeline as a security gate; hardened the Docker image and added 76 test files.",
        "Deployed to staging on AWS Elastic Beanstalk, managed PostgreSQL backups/restores and environment config, removed committed credentials, and enforced RDS TLS.",
        "Found and fixed cross-tenant login, token forgery, RBAC, password reset, exposed routes, missing security headers and mass-assignment issues across BimCloud, IFPC TaskLogger and client projects.",
        "Cut API-heavy page load from ~10s to 2–3s by caching GET responses per tenant, deduplicating in-flight calls and batching boot fetches; fixed Redis crash/hang paths and bounded caches.",
        "Built React/Express features, REST APIs and database integrations for a multi-tenant POS platform replacing a legacy VB6 system.",
        "Fixed unbounded queries, sequential API calls, over-fetching, localStorage growth and permission races; maintained a .NET sync agent for two databases with secure credentials and retry/idempotency.",
      ],
    },
    {
      heading: "Sync — Full Stack Developer (Project-Based)",
      meta: "Nov 2024 – Jan 2025",
      body: "Built Jewebni, an AI-powered ordering and inventory platform using multi-LLM workflows and RAG over PDFs, DOCX and web menus.",
      items: [
        "Added Redis caching and guardrails to cut redundant model calls and keep AI responses reliable.",
        "Implemented orders, pricing, returns, delivery calculations, voice-assistant integration, security controls and automated tests.",
      ],
    },
    {
      heading: "Freelance — Web Developer (Barberous)",
      meta: "Oct 2026 – Nov 2026",
      items: [
        "Built and launched barberous.app; set up Google Business Profile, local SEO and crawlability for search and AI crawlers.",
      ],
    },
    {
      heading: "Jtech — Programming Instructor (Part-Time)",
      meta: "Sep 2025 – May 2026",
      items: [
        "Taught programming and robotics through Arduino and Minecraft Education projects.",
      ],
    },
    {
      heading: "Istay — Programming Instructor (Part-Time)",
      meta: "Sep 2024 – May 2026",
      items: [
        "Taught introductory programming using Python Turtle, micro:bit and MakeCode Arcade.",
      ],
    },
  ],
  Education: [
    {
      heading: "Antonine University — Hadath, Lebanon",
      meta: "Bachelor of Science, Computer Science  |  Graduated Nov 2026",
      body: "BSc Computer Science. Graduated November 2026.",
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
      body: "Beirut, Lebanon",
    },
    {
      heading: "Website",
      body: "khodorrdev.shop",
      links: [
        {
          href: "https://www.khodorrdev.shop/",
          label: "Open website",
        },
      ],
    },
    {
      heading: "LinkedIn",
      body: "linkedin.com/in/khodor-moussa",
      links: [
        {
          href: "https://www.linkedin.com/in/khodor-moussa/",
          label: "Open LinkedIn",
        },
      ],
    },
    {
      heading: "GitHub",
      body: "github.com/khodorrrz",
      links: [
        {
          href: "https://github.com/khodorrrz",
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
