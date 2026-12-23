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
  status: "Live" | "In Progress" | "Open source";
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
    users?: number;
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
    city: "Kota",
    country: "India",
    timezone: "Asia/Kolkata",
    email: "manasdotio@gmail.com",
    availableForWork: true,
    resumeUrl: "/resume.pdf",
    bioShort:
      "I’m a full-stack developer who loves building things in the browser. I’ve built a desktop you can run in a tab and a YouTube extension that helps you stay focused.",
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

  timeline: [
    {
      year: "2026",
      title: "Taking Intentional YT to three browsers",
      description:
        "I launched intentionalyt.me and released version 3.0 in 26 languages for Chrome, Firefox, and Edge.",
      enabled: true,
    },
    {
      year: "2025",
      title: "Building my first browser desktop",
      description:
        "I built a desktop with its own file system and terminal. I also started work on Intentional YT and VividStream.",
      enabled: true,
    },
    {
      year: "2024",
      title: "Learning to build APIs",
      description:
        "Learned Node.js, Express, and MongoDB. Built REST APIs with authentication, token rotation, and database queries.",
      enabled: true,
    },
    {
      year: "2023",
      title: "Getting into React",
      description:
        "Built interactive web applications using React, TypeScript, and Tailwind CSS. Focused on clean UI and component reusability.",
      enabled: true,
    },
    {
      year: "2022",
      title: "My first lines of code",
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
      label: "Learning",
      text: "Next.js App Router, TypeScript architecture, and MongoDB aggregation pipelines",
    },
    {
      label: "Status",
      text: "Open to full-stack and frontend roles, remote or with relocation",
    },
  ] as FocusItem[],

  projects: [
    {
      slug: "operating-system",
      name: "Browser OS",
      year: 2025,
      status: "Open source",
      enabled: true,
      description:
        "What if a browser tab worked like a desktop? Open multiple windows, drag in your own files, and try a few commands in the terminal.",
      tags: ["React", "JavaScript", "Redux", "Tailwind", "Vite", "Vitest"],
      githubUrl: "https://github.com/manasdotio/operating-system",
      image: "/assets/os.webp",
      caseStudy: {
        tagline: "A desktop in a browser tab. Open a terminal, create a file, and see it appear in File Explorer.",
        overview:
          "I built a desktop where several apps can work on the same files. A good test is to open two File Explorer windows and create a note from the terminal. Both windows should update without a refresh.",
        problem:
          "Each window has its own position and focus, but each needs the same view of the files. Keeping a copy of the folder in every window made it easy for those views to drift apart.",
        solution:
          "I gave each window a process ID and moved file operations into a shared virtual file system. When the terminal writes a file, the store notifies every app watching for changes.",
        features: [
          "Multi-instance PID window manager with Alt+Tab & Ctrl+K Spotlight",
          "POSIX-style Virtual File System with localStorage & JSON backup",
          "Interactive Bash-like Terminal CLI (`neofetch`, `ps`, `kill`, Tab autocomplete)",
          "Task Manager for inspecting and closing running apps",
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
        "Keep YouTube focused on what you came to watch. Hide distractions, filter channels, and set a daily limit. Your settings stay on your device.",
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
          users: 246,
          href: "https://chromewebstore.google.com/detail/intentional-yt/plhapakjiekkfhpjmhmjaplnbckpndbg",
        },
        {
          label: "Firefox Add-ons",
          users: 18,
          href: "https://addons.mozilla.org/en-US/firefox/addon/intentional-yt/",
        },
        {
          label: "Edge Add-ons",
          href: "https://microsoftedge.microsoft.com/addons/detail/intentional-yt-youtube-/jjgijacfockomgkhljkhalhapnloonbb",
        },
      ],
      caseStudy: {
        tagline: "A browser extension that lets you decide which parts of YouTube to see and how long to watch.",
        overview:
          "I wanted to look up a tutorial without getting pulled into the home feed. I built Intentional YT so people can keep search and playback while hiding recommendations, Shorts or comments.",
        problem:
          "YouTube can show thumbnails before a script finishes loading. It also switches videos without reloading the page, so a filter that runs only once can miss the next video.",
        solution:
          "I load CSS as the document starts, then check the filters again when YouTube changes routes. Playback time and preferences stay on the device.",
        features: [
          "Hide Shorts, feeds and sidebars as the page loads",
          "15-Video Newspaper Cap to end infinite homepage scrolling",
          "Hard daily watch limits that pause active playback when reached",
          "Channel & keyword blocklists plus study-only Allowlist mode",
          "Focus Lock (PIN + cooldown timer), schedules & Mindful Intent Gate",
          "Available in 26 languages on Chrome, Firefox and Edge",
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
          "I split visual filtering from playback controls so changing routes would not reset the daily watch limit.",
          "I added a 15-video feed option for people who still want to browse with a stopping point.",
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
        "I’m building a place to upload videos, follow creators, and pick up where you left off. I’m working on the APIs behind playback history and recommendations.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      liveUrl: "https://vividstream.vercel.app/",
      githubUrl: "https://github.com/manasdotio/vivid-stream",
      image: "/assets/vividstream.svg",
      caseStudy: {
        tagline: "A video platform for uploading videos, following creators, and picking up where you left off.",
        overview:
          "I’m building VividStream around two actions. A creator uploads a video and a viewer comes back later to find it in their history.",
        problem:
          "A single history entry needs video details, creator information and the viewer’s subscription status. Fetching those separately for each video would multiply requests as the list grows.",
        solution:
          "I use MongoDB aggregation to join related records and select the fields the player needs. Express handles the upload request and sends the media to Cloudinary.",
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
            description: "Short-lived access tokens and a refresh cookie let viewers stay signed in across requests.",
          },
          {
            title: "RESTful API Separation",
            description: "Decoupled Express routers for auth, videos, comments, playlists, and user profiles with centralized error handling.",
          },
        ],
        learnings: [
          "I learned to shape a watch history response with MongoDB lookups and projections.",
          "I separated token refresh from the routes that serve video data.",
          "I grouped routes by resource so comments and playlists can change independently of playback.",
        ],
      },
    },
  ] as Project[],
};
