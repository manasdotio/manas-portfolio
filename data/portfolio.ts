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
  previewCaption: string;
  altImage?: string;
  personalNote?: string;
  caseStudy: CaseStudy;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
  enabled: boolean;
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
      "I build browser tools and web apps, from a cross-browser extension that clears YouTube's feed to an interactive desktop in the browser. Self-taught since 2022 and based in Jaipur.",
    workingRule: "Make the quiet parts work before polishing the loud ones.",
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
      title: "Building in public",
      description:
        "Refining the projects I use every day and looking for a frontend or fullstack role.",
      enabled: true,
    },
    {
      year: "2025",
      title: "First projects in the wild",
      description:
        "Published Intentional YT for Firefox and built a browser desktop and a video platform.",
      enabled: true,
    },
    {
      year: "2024",
      title: "Fullstack & Backend APIs",
      description:
        "Learned Node.js, Express, and MongoDB. Built REST APIs with authentication, token rotation, and database queries.",
      enabled: false,
    },
    {
      year: "2023",
      title: "React & Modern Frontend",
      description:
        "Built interactive web applications using React, TypeScript, and Tailwind CSS. Focused on clean UI and component reusability.",
      enabled: false,
    },
    {
      year: "2022",
      title: "Started teaching myself",
      description:
        "Began with HTML, CSS, and JavaScript, then kept building to learn the rest.",
      enabled: true,
    },
  ] as TimelineItem[],

  projects: [
    {
      slug: "operating-system",
      name: "Operating System",
      year: 2025,
      status: "Live",
      enabled: true,
      description:
        "An interactive browser desktop with draggable windows, a taskbar, and small utility apps. Built to explore the details of window state and interaction.",
      tags: ["React", "TypeScript", "Tailwind", "Vite"],
      liveUrl: "https://operating-system-nine.vercel.app",
      githubUrl: "https://github.com/manasdotio/operating-system",
      image: "/assets/os.webp",
      previewCaption: "Browser desktop with its taskbar and app launcher.",
      caseStudy: {
        tagline: "A fully draggable, interactive desktop environment running purely in the browser.",
        overview:
          "Operating System is a personal engineering challenge to recreate the familiar feel and ergonomics of a desktop GUI inside a browser tab. It handles multi-window z-index layering, window minimization/maximization, a centralized taskbar, and pre-installed utility apps.",
        problem:
          "Managing overlapping, resizable, and draggable windows in React can lead to state collisions and complex z-index rules. The challenge was keeping interactions fluid while the component tree stayed understandable.",
        solution:
          "Leveraged react-rnd for hardware-accelerated transforms, coupled with a centralized WindowManager state. Storing window state in an in-memory virtual tree allows instantaneous search across simulated files and seamless window focus switching on click.",
        features: [
          "Draggable & resizable windows with snap bounds",
          "Active taskbar with open application indicators",
          "Virtual in-memory file system with instant search",
          "Functional Notepad, Photos gallery, and interactive Camera utility",
          "Persistent desktop settings and theme adjustments",
        ],
        architecture: [
          {
            title: "Centralized Window Manager",
            description: "Tracks active window IDs, stacking order, minimized flags, and coordinates in a single state slice.",
          },
          {
            title: "Virtual File System",
            description: "Simulates nested directory hierarchies in memory, allowing users to create, delete, and inspect files.",
          },
          {
            title: "Sub-pixel Transform Rendering",
            description: "Utilizes CSS GPU-accelerated translate3d to avoid expensive layout recalculations during rapid resizing.",
          },
        ],
        learnings: [
          "Mastered coordinate math and boundary detection for draggable DOM elements.",
          "Learned how to design modular window app wrappers so new mini-apps can be plugged in with minimal code.",
          "Understood real-world state management challenges when handling multiple active focus layers.",
        ],
      },
    },
    {
      slug: "intentional-yt",
      name: "Intentional YT",
      year: 2025,
      status: "Live",
      enabled: true,
      description:
        "A free, open-source extension for Chrome, Edge, and Firefox. Hide YouTube feeds, Shorts, and recommendations, set a daily watch limit, and keep your data in the browser.",
      tags: ["Browser Extension", "Chrome / Edge / Firefox", "JavaScript", "CSS"],
      liveUrl: "https://www.intentionalyt.me/",
      githubUrl: "https://github.com/manasdotio/intentional-yt",
      image: "/assets/intentional-yt-card.webp",
      previewCaption: "The extension controls alongside a video, with distracting YouTube surfaces hidden.",
      altImage: "/assets/intentional-yt-cluttered.webp",
      personalNote: "Built for the days I want the video, not the feed.",
      caseStudy: {
        tagline: "A free, open-source way to watch YouTube with fewer distractions and a daily watch budget.",
        overview:
          "Intentional YT is a free, MIT-licensed extension available for Chrome, Edge, and Firefox. It gives people separate controls for YouTube's home feed, Shorts, recommendations, comments, and thumbnails, plus daily playback limits, break reminders, and Focus Lock. Settings and watch-time counters stay in the browser.",
        problem:
          "YouTube's feeds, Shorts, and recommendations can pull someone away from the video they meant to watch. Hiding those surfaces after they render still lets distractions flash on screen, while a simple hide switch does not help people manage how long they watch.",
        solution:
          "Load blocking styles at document_start so selected distractions are hidden early. Keep the controls separate so users can preserve search or subscriptions, track active playback against a daily budget, and add scheduled blocking or a Focus Lock cooldown. Store preferences and counters locally without an account or extension telemetry.",
        features: [
          "Separate controls for the home feed, sidebar recommendations, Shorts, comments, and thumbnails",
          "Early hiding of distracting elements with a document_start stylesheet",
          "Daily limit that counts active playback and pauses videos at the threshold",
          "Break reminders, scheduled blocking, and Focus Lock with a PIN and cooldown",
          "Browser-local settings and watch-time counters with no account or telemetry",
          "Free, MIT-licensed releases for Chrome, Edge, and Firefox",
        ],
        architecture: [
          {
            title: "Early Distraction Blocking",
            description: "A blocking stylesheet loads at document_start so selected YouTube surfaces are hidden early in page loading.",
          },
          {
            title: "Local Preferences and Counters",
            description: "The extension keeps control settings, blocklists, and watch-time counters in local browser storage instead of requiring an account.",
          },
          {
            title: "Playback-Aware Limits",
            description: "A daily budget counts active video playback, pauses videos at the limit, and resets the local counter at midnight.",
          },
        ],
        learnings: [
          "Learned the browser WebExtensions API lifecycle (background workers, content scripts, popup context).",
          "Gained deep appreciation for browser rendering pipelines and avoiding layout thrashing.",
          "Navigated the Firefox Add-on review and publishing workflow successfully.",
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
        "An in-progress video platform focused on sessions, media uploads, and feed queries. Built with React, Express, MongoDB, and Cloudinary.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      liveUrl: "#",
      githubUrl: "https://github.com/manasdotio/vividstream",
      image: "/assets/vividstream.svg",
      previewCaption: "Player interface from an in-progress video platform.",
      caseStudy: {
        tagline: "An in-progress video platform with session handling, media uploads, and community features.",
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

const PROJECT_ORDER = ["intentional-yt", "operating-system", "vividstream"];

export function getEnabledProjects(): Project[] {
  const rank = (slug: string) => {
    const index = PROJECT_ORDER.indexOf(slug);
    return index === -1 ? PROJECT_ORDER.length : index;
  };
  return PORTFOLIO_DATA.projects
    .filter((project) => project.enabled)
    .sort((a, b) => rank(a.slug) - rank(b.slug));
}
