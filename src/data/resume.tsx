import { Icons } from "@/components/icons";
import { HomeIcon, MessageCircle } from "lucide-react";

export const DATA = {
  name: "Chonghan Wang",
  initials: "CW",
  url: "https://chonghanwang.com",
  location: "Milpitas, CA",
  locationLink: "https://maps.app.goo.gl/8dGyBqRxSPBM1uEt5",
  description: `
    Lead Fullstack Developer at Apple, building enterprise workflow systems and
    agentic AI. I take LLM agents from prototype to production—multi-step
    LangGraph workflows, retrieval pipelines, and the latency budgets, alerting,
    and CI/CD that make them survive real traffic. I like turning ambiguous
    problems into systems a team can actually build on.
  `,
  summary: [
    "Full-stack engineer and technical lead who ships multi-step LLM agents to",
    "production and keeps them running. I currently lead full-stack development",
    "of an internal enterprise workflow platform at Apple (Node.js, Vue 3), and",
    "built a 20-node LangGraph grading pipeline serving live traffic on GCE.",
    "My work spans agent orchestration, RAG and vector retrieval, backend APIs",
    "in Python and Node, and the reliability layer most AI demos skip—request",
    "budgets, failure-mode analysis, alerting on silent model failures, and",
    "health-gated deployment.",
  ].join(" "),
  avatarUrl: "/me.jpg",
  skills: [
    "LangGraph",
    "LangChain",
    "LangSmith",
    "OpenAI API",
    "RAG",
    "Vector Stores",
    "Agent Orchestration",
    "LLM Evaluation",
    "Python",
    "TypeScript",
    "JavaScript",
    "C/C++",
    "Bash",
    "Go",
    "Rust",
    "Node.js",
    "Vue 3",
    "React",
    "Next.js",
    "Flask",
    "Express.js",
    "Docker",
    "GCP",
    "AWS",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Firebase",
    "CI/CD",
    "Linux/Unix",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/chat", icon: MessageCircle, label: "Chat" },
  ],
  contact: {
    email: "chonghanvincentwang@gmail.com",
    tel: "+1-530-723-3675",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Vincent-WangCH",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/chonghan-wang-488a61266",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Apple",
      href: "https://www.apple.com/",
      badges: [],
      location: "Sunnyvale, CA",
      title: "Lead Fullstack Developer",
      logoUrl: "/apple.png",
      start: "Jan 2026",
      end: "Present",
      description: [
        "Lead full-stack development of an internal enterprise workflow platform",
        "on Node.js services with a Vue 3 frontend, covering structured",
        "submissions, storage, editing, and process monitoring. Built responsive",
        "multi-field form flows that keep conditional fields, validation, and",
        "submission state consistent as a request moves through review. Maintain",
        "the admin configuration database and deliver Retool admin and scheduling",
        "pages so managers can make routine changes without engineering",
        "involvement.",
        "Partnered with the Tech Lead to design and roll out the engineering",
        "team's Claude Code agentic development workflow, and remediate security",
        "findings using internal tooling."
      ].join(" "),
    },
    {
      company: "Better Buy",
      href: "https://www.addbetterbuy.com/",
      badges: ["Part-time"],
      location: "Los Angeles, CA",
      title: "Software Engineer — Agentic AI Systems",
      logoUrl: "/better_buy.png",
      start: "Feb 2024",
      end: "Present",
      description: [
        "Built and own a 20-node LangGraph agent that scrapes a product page,",
        "cleans it through four preprocessing stages, fans out to six parallel",
        "LLM analysis nodes, and aggregates them into a five-dimension product",
        "grade served to a Chrome extension. Designed conditional routing with a",
        "Perplexity web-search fallback for pages blocked by captchas or",
        "Cloudflare, and a two-stage DOM compression strategy that recovers",
        "product facts buried deep in retail markup. Bounded runaway latency with",
        "tiered per-call ceilings and a wall-clock budget per grade, made silent",
        "model-provider failures alertable after an outage that failed every grade",
        "for three days, and built the GitHub Actions pipeline that deploys both",
        "environments behind a health check."
      ].join(" "),
    },
    {
      company: "HeartyByte Inc",
      href: "https://www.storioai.com/",
      badges: [],
      location: "San Mateo, CA",
      title: "Software Engineer — Applied AI / LLM Platform",
      logoUrl: "/storio_logo.png",
      start: "May 2025",
      end: "Nov 2025",
      description: [
        "Designed and shipped an AI story-branching system on LangGraph that",
        "retrieves prior storylines, builds a summary knowledge base, generates",
        "candidate branch ideas, validates them for continuity, and expands the",
        "chosen branch into full narrative. Built retrieval pipelines over SERP",
        "API, OpenAI embeddings, and a vector store to extract trending keywords",
        "and feed structured data into automated SEO page generation. Applied",
        "LangSmith evaluation chains to score narrative coherence and character",
        "consistency, and rebuilt core UI/UX with Next.js tab-switching over a",
        "Firebase NoSQL backend. Real-time creator notifications raised",
        "user-to-creator interaction rates by an estimated 35%."
      ].join(" "),
    },
    {
      company: "ENERlite Consulting, Inc",
      href: "https://www.enerlite-consulting.com/",
      badges: [],
      location: "Sacramento, CA",
      title: "Software Engineer",
      logoUrl: "/EnerliteConsulting.png",
      start: "Feb 2022",
      end: "Feb 2024",
      description: `
        Developed a multi-process AWS pipeline for energy modeling and
        optimization, focusing on reproducibility, scalability, and deterministic
        results. Built data ingestion and validation systems that enforced
        parameter correctness and ensured consistent multi-step analysis
        workflows. Automated backend processing for simulations, created modular
        visualization tools, and containerized the entire pipeline with Docker
        to guarantee reproducible environments across AWS instances. Authored
        detailed documentation covering workflows, testing procedures, and
        expected outputs to support research teams and long-term maintenance.
      `,
    },
  ],
  education: [
    {
      school: "University of Southern California",
      href: "https://viterbischool.usc.edu/",
      degree: "Master of Science in Computer Science",
      logoUrl: "/PrimShield_USC.png",
      start: "2023",
      end: "2025",
    },
    {
      school: "University of California, Davis",
      href: "https://engineering.ucdavis.edu/",
      degree: "Bachelor of Science in Computer Science and Engineering",
      logoUrl: "/UCDavis_logo_gold-blue.png",
      start: "2019",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "Storio AI",
      href: "https://www.storioai.com/",
      dates: "May 2025 - Nov 2025",
      active: true,
      description: [
        "An AI story-branching and SEO automation platform. A LangGraph agent",
        "retrieves prior storylines, generates and validates branch ideas, and",
        "expands them into full narrative, while retrieval pipelines over SERP API,",
        "embeddings, and a vector store drive trend-aligned page generation."
      ].join(" "),
      technologies: [
        "LangGraph",
        "LangSmith",
        "OpenAI",
        "Vector Store",
        "Next.js",
        "React",
        "TypeScript",
        "Firebase",
        "Python",
        "Docker",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.storioai.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Better Buy",
      href: "https://www.addbetterbuy.com/",
      dates: "Feb 2024 - Present",
      active: true,
      description: [
        "A Chrome extension that grades any product page across health,",
        "sustainability, ethics, durability, and pricing. A 20-node LangGraph",
        "agent scrapes the page, cleans it through staged preprocessing, and fans",
        "out to parallel LLM analysis nodes, with a web-search fallback for blocked",
        "pages and a wall-clock budget on every grade."
      ].join(" "),
      technologies: [
        "LangGraph",
        "Python",
        "Flask",
        "Chrome Extension",
        "React",
        "MySQL",
        "SQLAlchemy",
        "GCP",
        "GitHub Actions",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.addbetterbuy.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "ENERtune",
      href: "https://www.enerlite-consulting.com/enertune",
      dates: "Feb 2022 - Feb 2024",
      active: true,
      description: [
        "A multi-process AWS modeling pipeline with reproducible workflows,",
        "automated data validation, and Docker-based simulation environments to deliver",
        "deterministic energy-analysis results."
      ].join(" "),
      technologies: [
        "Python",
        "AWS",
        "Docker",
        "PostgreSQL",
        "React",
        "Data Visualization",
        "CI/CD",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.enerlite-consulting.com/enertune",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [],
} as const;
