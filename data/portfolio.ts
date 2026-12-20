export type SkillCategory = "frontend" | "backend" | "database" | "infra";

export type SkillItem = {
  name: string;
  category: SkillCategory;
  enabled: boolean;
};

export type CaseStudy = {
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: Array<{
    title: string;
    description: string;
  }>;
  learnings: string[];
};

export type Project = {
  slug: string;
  name: string;
  year: number;
  status: "Live" | "In Progress";
  enabled: boolean;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
  image: string;
  altImage?: string;
  extraImage?: string;
  extraImageCaption?: string;
  storeLinks?: Array<{
    label: string;
    href: string;
  }>;
  caseStudy: CaseStudy;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
  enabled: boolean;
};

export type MetricItem = {
  value: string;
  label: string;
  enabled: boolean;
};

export type FocusItem = {
  label: string;
  text: string;
};

export type SocialLink = {
  platform: "LinkedIn" | "GitHub" | "X" | "Email";
  handle: string;
  href: string;
};

export const PORTFOLIO_DATA = {
  personal: {
    name: "Manas Singh",
    role: "Fullstack Developer",
    city: "Jaipur",
    country: "India",
    timezone: "Asia/Kolkata",
    email: "manasdotio@gmail.com",
    availableForWork: true,
    resumeUrl: "/resume.pdf",
    bioShort:
      "I build things for the open web — a zero-telemetry YouTube focus extension across Chrome, Firefox, and Edge (26 languages), a browser-based desktop OS with a POSIX virtual file system, and a full-stack video backend. Based in Jaipur, open to remote.",
  },

  socialLinks: [
    {
      platform: "GitHub",
      handle: "manasdotio",
      href: "https://github.com/manasdotio",
    },
    {
      platform: "LinkedIn",
      handle: "manasdotio",
      href: "https://www.linkedin.com/in/manasdotio",
    },
    {
      platform: "X",
      handle: "@manasdotio",
      href: "https://x.com/manasdotio",
    },
    {
      platform: "Email",
      handle: "manasdotio@gmail.com",
      href: "mailto:manasdotio@gmail.com",
    },
  ] as SocialLink[],

  // Set enabled: false to quickly hide any tech from the stack section
  skills: [
    // Frontend
    { name: "React", category: "frontend", enabled: true },
    { name: "Next.js", category: "frontend", enabled: true },
    { name: "TypeScript", category: "frontend", enabled: true },
    { name: "Tailwind CSS", category: "frontend", enabled: true },
    { name: "Framer Motion", category: "frontend", enabled: false },
    { name: "Vite", category: "frontend", enabled: true },

    // Backend
    { name: "Node.js", category: "backend", enabled: true },
    { name: "Express", category: "backend", enabled: true },
    { name: "REST APIs", category: "backend", enabled: true },
    { name: "GraphQL", category: "backend", enabled: false }, // Set to true when needed
    { name: "tRPC", category: "backend", enabled: false },    // Set to true when needed

    // Database
    { name: "MongoDB", category: "database", enabled: true },
    { name: "PostgreSQL", category: "database", enabled: true },
    { name: "Prisma", category: "database", enabled: true },
    { name: "Redis", category: "database", enabled: false },  // Set to true when needed

    // Infra & Tools
    { name: "Browser Extension", category: "infra", enabled: true },
    { name: "Git", category: "infra", enabled: true },
    { name: "Linux", category: "infra", enabled: true },
    { name: "Vercel", category: "infra", enabled: true },
    { name: "Docker", category: "infra", enabled: false },    // Set to true when needed
  ] as SkillItem[],

  metrics: [
    { value: "60 FPS", label: "Browser OS window manager", enabled: true },
    { value: "0 ms", label: "Zero-flash content blocking", enabled: true },
    { value: "3 Stores", label: "Chrome, Firefox & Edge live", enabled: true },
    { value: "26 Langs", label: "Localized on Intentional YT", enabled: true },
  ] as MetricItem[],

  timeline: [
    {
      year: "2026",
      title: "Intentional YT v3.0 & Fullstack Systems",
      description:
        "Launched intentionalyt.me and shipped Intentional YT v3.0 across Chrome, Firefox, and Edge in 26 languages alongside Next.js and TypeScript web systems.",
      enabled: true,
    },
    {
      year: "2025",
      title: "Shipping Core Projects",
      description:
        "Built WebOS (browser desktop simulator with POSIX VFS & terminal CLI), Intentional YT, and the VividStream video backend.",
      enabled: true,
    },
    {
      year: "2024",
      title: "Fullstack & Backend APIs",
      description:
        "Learned Node.js, Express, and MongoDB. Built REST APIs with authentication, token rotation, and database queries.",
      enabled: true,
    },
    {
      year: "2023",
      title: "React & Modern Frontend",
      description:
        "Built interactive web applications using React, TypeScript, and Tailwind CSS. Focused on clean UI and component reusability.",
      enabled: true,
    },
    {
      year: "2022",
      title: "First Steps into Coding",
      description:
        "Started learning programming fundamentals, semantic HTML, modern CSS layouts, and vanilla JavaScript.",
      enabled: true,
    },
  ] as TimelineItem[],

  currentFocus: [
    {
      label: "Building",
      text: "Full-stack video streaming APIs and privacy-first browser tools",
    },
    {
      label: "Deep Dive",
      text: "Next.js App Router, TypeScript architecture, and MongoDB aggregation pipelines",
    },
    {
      label: "Status",
      text: "Open to fullstack / frontend engineering roles (remote or relocation)",
    },
  ] as FocusItem[],

  projects: [
    {
      slug: "operating-system",
      name: "Operating System",
      year: 2025,
      status: "Live",
      enabled: true,
      description:
        "Browser-based desktop environment built with React 19, Vite, and Redux Toolkit. Features a multi-instance PID window manager (react-rnd, Alt+Tab, Ctrl+K Spotlight), POSIX virtual file system with drag-and-drop ingestion, interactive Terminal CLI, Task Manager, and File Explorer.",
      tags: ["React", "JavaScript", "Redux", "Tailwind", "Vite", "Vitest"],
      liveUrl: "https://operating-system-nine.vercel.app",
      githubUrl: "https://github.com/manasdotio/operating-system",
      image: "/assets/os.webp",
      caseStudy: {
        tagline: "A multi-instance desktop environment with a POSIX virtual file system and CLI shell running in the browser.",
        overview:
          "Operating System (WebOS) recreates desktop ergonomics inside a browser tab. It coordinates multi-instance application lifecycles by PID, dynamic z-index window stacking, Alt+Tab switching, a Ctrl+K Spotlight palette, a reactive POSIX-style Virtual File System backed by localStorage, and built-in utilities including Terminal, File Explorer, Task Manager, Notepad, Settings, and Camera.",
        problem:
          "Coordinating overlapping, resizable multi-instance windows alongside live inter-app state (like closing a GUI window from a Terminal `kill <pid>` command or syncing host drag-and-drop files across open Explorer windows) quickly causes state desync and laggy dragging.",
        solution:
          "Combined react-rnd hardware-accelerated window transforms with a centralized PID Process & Window Manager and an event-driven POSIX VFS pub/sub store, keeping drag/resize fluid at 60 FPS while syncing GUI apps and CLI commands in real time.",
        features: [
          "Multi-instance PID window manager with Alt+Tab & Ctrl+K Spotlight",
          "POSIX-style Virtual File System with localStorage & JSON backup",
          "Interactive Bash-like Terminal CLI (`neofetch`, `ps`, `kill`, Tab autocomplete)",
          "Task Manager with live process control & 60 FPS CPU telemetry",
          "Windows 11-inspired File Explorer with host drag-and-drop ingestion",
        ],
        architecture: [
          {
            title: "Process & Z-Index Manager",
            description: "Assigns unique PIDs per window instance and manages focus stacking, minimize/maximize lifecycles, and live telemetry footers.",
          },
          {
            title: "Reactive POSIX VFS",
            description: "Hierarchical tree store (`readFile`, `writeFile`, `mkdir`, `unlink`) with pub/sub notifications across Explorer, Notepad, and Terminal.",
          },
          {
            title: "Vitest & CI Quality Gates",
            description: "Core VFS path resolution and CRUD operations verified with automated Vitest suites and ESLint in CI.",
          },
        ],
        learnings: [
          "Designed a shared pub/sub VFS layer so CLI redirects and GUI file operations stay instantaneously synchronized.",
          "Handled multi-instance coordinate bounds, z-index focus promotion, and keyboard shortcuts cleanly in React 19.",
          "Built a bi-directional window status telemetry bar without forcing unnecessary desktop re-renders.",
        ],
      },
    },
    {
      slug: "intentional-yt",
      name: "Intentional YT",
      year: 2026,
      status: "Live",
      enabled: true,
      description:
        "Privacy-first YouTube focus extension (v3.0) for Chrome, Firefox, and Edge in 26 languages. Zero-flash document_start blocking, 15-video Newspaper Cap, hard daily watch limits that pause playback, channel/keyword filters, and Focus Lock — 100% local with zero telemetry.",
      tags: ["JavaScript", "Browser Extension", "Chrome", "Firefox", "Edge", "CSS"],
      liveUrl: "https://www.intentionalyt.me",
      githubUrl: "https://github.com/manasdotio/intentional-yt",
      image: "/assets/intentional-yt.webp",
      altImage: "/assets/intentional-yt-cluttered.webp",
      extraImage: "/assets/intentional-yt-panels.webp",
      extraImageCaption: "Intentional YT v3.0 — Channel/Keyword Blocklists, Focus Lock Shield, and Mindful Intent Gate",
      storeLinks: [
        {
          label: "Chrome Web Store",
          href: "https://chromewebstore.google.com/detail/intentional-yt/plhapakjiekkfhpjmhmjaplnbckpndbg",
        },
        {
          label: "Firefox Add-ons",
          href: "https://addons.mozilla.org/en-US/firefox/addon/intentional-yt/",
        },
        {
          label: "Edge Add-ons",
          href: "https://microsoftedge.microsoft.com/addons/detail/intentional-yt-youtube-/jjgijacfockomgkhljkhalhapnloonbb",
        },
      ],
      caseStudy: {
        tagline: "Keep the videos. Lose the rabbit holes — a zero-telemetry YouTube focus extension for Chrome, Firefox, and Edge.",
        overview:
          "Intentional YT (v3.0) is a source-available browser extension published on Chrome Web Store, Firefox Add-ons, and Microsoft Edge Add-ons across 26 languages. It transforms YouTube into a deliberate study and watch tool with zero account sign-up and zero external network calls.",
        problem:
          "Most distraction blockers run after DOMContentLoaded—causing a jarring flash of clickbait thumbnails before hiding them—rely on soft dismissible timers, and miss YouTube's single-page-app route transitions while collecting telemetry.",
        solution:
          "Engineered zero-flash declarative CSS injection at `run_at: document_start`, paired with YouTube SPA route lifecycle listeners, a finite 15-Video Newspaper Cap, hard daily playback-pausing watch budgets, channel/keyword allowlists, and a PIN-protected Focus Lock stored purely in `browser.storage.local`.",
        features: [
          "Zero-flash document_start blocking of Shorts, feeds, and sidebars",
          "15-Video Newspaper Cap to end infinite homepage scrolling",
          "Hard daily watch limits that pause active playback when reached",
          "Channel & keyword blocklists plus study-only Allowlist mode",
          "Focus Lock (PIN + cooldown timer), schedules & Mindful Intent Gate",
          "Shipped across Chrome, Firefox, and Edge in 26 languages with 0% telemetry",
        ],
        architecture: [
          {
            title: "Pre-Paint DOM Blocking",
            description: "Injects scoped CSS rules at `document_start` so algorithmic surfaces never render before first paint.",
          },
          {
            title: "SPA Lifecycle & Playback Enforcement",
            description: "Tracks YouTube client-side route transitions (`yt-navigate-finish`) and active video time to enforce hard budgets.",
          },
          {
            title: "Local-First Storage & Focus Lock",
            description: "Synchronizes filters, cooldown timers, and localization (26 locales) locally with zero external API requests.",
          },
        ],
        learnings: [
          "Built a cross-browser WebExtensions codebase passing review across Chrome Web Store, Firefox AMO, and Edge Add-ons.",
          "Handled YouTube's dynamic SPA DOM mutations without layout thrashing or breaking normal video playback.",
          "Designed intentional friction (Focus Lock cooldowns, Newspaper Cap, Intent Gate) rather than all-or-nothing blocking.",
        ],
      },
    },
    {
      slug: "vividstream",
      name: "VividStream",
      year: 2025,
      status: "In Progress",
      enabled: true,
      description:
        "Full-stack MERN video streaming platform with JWT access/refresh token rotation via HttpOnly cookies, Cloudinary-backed media pipeline, and MongoDB aggregation pipelines for feed rankings, watch history, and analytics.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      liveUrl: "#",
      githubUrl: "https://github.com/manasdotio/vividstream",
      image: "/assets/vividstream.svg",
      caseStudy: {
        tagline: "Full-stack video streaming and community platform with production-grade authentication.",
        overview:
          "VividStream is an end-to-end fullstack platform built with the MERN stack (MongoDB, Express, React, Node.js). It supports video uploads with cloud transcode pipelines, channel subscriptions, like/dislike interactions, and personalized watch histories.",
        problem:
          "Video platforms require robust backend handling: handling multi-megabyte media uploads reliably, securely managing sessions without storing tokens in vulnerable localStorage, and running complex multi-table queries without MongoDB slowdowns.",
        solution:
          "Architected an Express backend utilizing Multer for temporary disk staging and direct streaming to Cloudinary. Implemented dual JWT authentication (short-lived access token + long-lived refresh token in HttpOnly cookies) and optimized feed queries using MongoDB Aggregation Pipelines ($lookup, $project, $facet).",
        features: [
          "Secure dual JWT authentication with HttpOnly cookie rotation",
          "Cloudinary media integration with video upload streaming",
          "MongoDB aggregation pipelines for watch history and subscriber counts",
          "Interactive commenting system with nested replies",
          "Responsive video player with full controls and related recommendations",
        ],
        architecture: [
          {
            title: "Aggregation Pipeline Optimization",
            description: "Custom multi-stage MongoDB pipelines to calculate view counts, likes, and subscription states in a single database roundtrip.",
          },
          {
            title: "Secure Session Lifecycle",
            description: "Silent token refreshes prevent logout while protecting against cross-site scripting (XSS) attacks.",
          },
          {
            title: "RESTful API Separation",
            description: "Decoupled Express routers for auth, videos, comments, playlists, and user profiles with centralized error handling.",
          },
        ],
        learnings: [
          "Mastered MongoDB aggregation frameworks, unravelling arrays, and foreign key projections.",
          "Deepened understanding of web security best practices (CORS, HttpOnly cookies, token revocation).",
          "Learned how to design clean RESTful routes that make frontend consumption intuitive.",
        ],
      },
    },
  ] as Project[],
};
