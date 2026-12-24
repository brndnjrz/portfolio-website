// All site copy lives in this file. Edit freely.
import { aether, portfolioWebsite, vsCodeExt } from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

export const socials = {
  github: "https://github.com/brndnjrz",
  linkedin: "https://www.linkedin.com/in/brandon-fabian-juarez-61a813185",
};

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
export const hero = {
  firstName: "Brandon",
  lastName: "Fabian-Juarez",
  tagline:
    "Software developer building internal tools, test automation, and AI-assisted workflows.",
  // Statement revealed mid-scroll while the car turns
  statement: {
    eyebrow: "What I do",
    title: "I build the tools I used to wish I had.",
    body:
      "Four years in technical support taught me what people need when a problem lands: fast tools, clear information, no friction. Now I build them, and I verify every one end to end.",
  },
  // Index into `projects` for the floating card in the hero
  featuredProjectIndex: 0,
};

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
export const about = {
  title: "From the support desk to the codebase.",
  paragraphs: [
    "I started at Apple answering the phone. Four years of technical support across iPhone, Mac, and media services made me fast at root-causing problems and good at explaining them to people who just want things to work.",
    "Along the way I did two engineering rotations: building an internal documentation platform, then automating GPU and machine-learning quality testing across Apple silicon. In 2026 I turned down a promotion to senior advisor to take a software developer role, where I now build React and FastAPI features, data tooling, and automation.",
    "I lean heavily on AI coding agents, and I treat their output like any other code: specified clearly, reviewed, and verified before it ships.",
  ],
  facts: [
    { label: "Now", value: "Software Developer, Apple" },
    { label: "Before", value: "GPU and ML quality automation, internal tools, technical support" },
    { label: "Based in", value: "North Carolina" },
    { label: "Studied", value: "Engineering Physics, Embry-Riddle Aeronautical University" },
    { label: "Outside work", value: "Teaching beginners to code in Swift, trading research, cars" },
  ],
  stats: [
    { value: "4 yrs", label: "in technical support before engineering" },
    { value: "10+", label: "chip variants covered by my test automation" },
    { value: "480+", label: "ground-truth outputs generated for model evaluation" },
    { value: "600+", label: "automated tests in my trading-research app" },
  ],
  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Swift", "Bash", "SQL"] },
    { group: "Frameworks", items: ["React", "FastAPI", "Material UI", "Node.js", "Express", "Streamlit", "Plotly Dash", "Three.js"] },
    { group: "Data & ML", items: ["Snowflake", "Pandas", "scikit-learn", "XGBoost", "SQLite"] },
    { group: "AI & Tooling", items: ["Claude Code", "Agentic workflows", "Ollama", "Docker", "Git", "Xcode"] },
  ],
};

// ---------------------------------------------------------------------------
// Experience (most recent first)
// ---------------------------------------------------------------------------
export const experiences = [
  {
    title: "Software Developer",
    company: "Apple",
    team: "AppleCare data and tooling",
    location: "North Carolina",
    date: "June 2026 - Present",
    current: true,
    points: [
      "Root-caused a silent failure in an internal Python workflow tool where scheduled jobs reported success while failing every run; traced a swallowed validation error through code and production logs, then shipped the fix, a data backfill, and a regression-test plan.",
      "Building React and FastAPI features for a third-party API integration secured with mTLS and API keys, including upload validation and config-driven form fields.",
      "Directed an AI coding agent through a browser rewrite of a desktop Python tool, preserving its matching algorithm byte for byte, and verified the result end to end before sign-off.",
      "Named project lead (DRI) for a new internal tooling investigation; completed a six-module Snowflake certification series.",
    ],
    tags: ["React", "FastAPI", "Python", "Snowflake"],
  },
  {
    title: "Swift Automation Engineer",
    company: "Apple",
    team: "GPU, Graphics and ML Quality Assurance (rotation)",
    location: "Cupertino, CA",
    date: "June 2025 - November 2025",
    points: [
      "Built Python and Swift automation for provisioning test devices, installing operating systems, and configuring test environments.",
      "Automated on-device foundation model compilation and inference across 10+ Apple silicon variants, producing 480+ ground-truth outputs for model evaluation.",
      "Ran GPU, Neural Engine, and virtualization testing; root-caused panics and build failures and filed 20+ bug reports that drove fixes with partner teams.",
    ],
    tags: ["Python", "Swift", "Test automation", "Apple silicon"],
  },
  {
    title: "Tools Software Engineer",
    company: "Apple",
    team: "Wireless Technologies and Ecosystems (rotation)",
    location: "Sunnyvale, CA",
    date: "January 2024 - June 2024",
    points: [
      "Migrated internal documentation to a self-hosted, secure platform, making developer onboarding faster.",
      "Built a full-stack video integration so training content could be viewed securely in the new platform.",
      "Containerized the application with Docker for reliable, portable deployment.",
    ],
    tags: ["Node.js", "Express", "Docker"],
  },
  {
    title: "Technical Support Advisor, Level 1 to Level 2",
    company: "Apple",
    team: "AppleCare",
    location: "North Carolina",
    date: "June 2022 - June 2026",
    points: [
      "Resolved hardware, software, and service issues across iPhone, iPad, Mac, and Apple media services, isolating problems layer by layer and escalating with clear write-ups.",
      "Helped build an internal tool that turned advisor call data into visual reports, making coaching more consistent and evaluations more data-driven.",
      "Offered a promotion to senior advisor in 2026; declined it to move into software development.",
    ],
    tags: ["Debugging", "Root-cause analysis", "macOS", "iOS"],
  },
  {
    title: "Computer Configuration Technician",
    company: "Arey-Jones Educational Solutions",
    location: "Durham, NC",
    date: "February 2022 - June 2022",
    points: [
      "Configured and deployed PCs for school districts, installing operating systems, software, and drivers to spec.",
      "Led a small team that streamlined the laser-etching workflow and kept deliveries on schedule.",
    ],
    tags: ["Hardware", "Deployment"],
  },
];

// ---------------------------------------------------------------------------
// Projects (first one is featured). `image` and `link` are optional.
// ---------------------------------------------------------------------------
export const projects = [
  {
    name: "Aether",
    kicker: "Trading research",
    description:
      "A trading-research workstation that grew out of my earlier technical-analysis dashboard. It pulls live market data, runs XGBoost and random-forest direction models that only ship when they pass walk-forward validation, checks whether an options trade can cover its spread and decay, and grades every prediction against what actually happened. Claude or a local Ollama model turns the numbers into a plain-English brief.",
    tags: ["Python", "Streamlit", "XGBoost", "scikit-learn", "Plotly", "Ollama"],
    highlights: ["600+ automated tests", "Six-page app", "Honest out-of-sample scoring"],
    image: aether,
    imageAlt:
      "Aether's Command Center: a market tape, a watchlist, and side-by-side 15-minute and daily candlestick charts.",
    link: "https://github.com/brndnjrz/aether",
  },
  {
    name: "Aura",
    kicker: "Mobile and web app",
    description:
      "A social app for discovering local venues. Venues post events and drop last-minute deals to their followers. Attendees RSVP, check in with a signed QR ticket, and earn loyalty stamps. An Expo app for attendees and a Next.js dashboard for venues share one Supabase backend.",
    tags: ["React Native", "Expo", "Next.js", "Supabase", "TypeScript"],
    highlights: ["iOS + web", "Signed QR check-in", "In progress"],
  },
  {
    name: "DeepSeek for VS Code",
    kicker: "Editor extension",
    description:
      "A chat extension for Visual Studio Code that runs a DeepSeek model locally through Ollama, so code questions never leave your machine.",
    tags: ["TypeScript", "VS Code API", "Ollama"],
    image: vsCodeExt,
    link: "https://github.com/brndnjrz/DeepSeek-VS-Extension",
  },
  {
    name: "Chief of Staff",
    kicker: "AI workflow system",
    description:
      "A 12-skill Claude Code system I designed for my own workday: morning setup, meeting capture, end-of-day notes, daily briefings, knowledge retrieval from a Markdown vault, and weekly dashboards. In daily use since mid-2026.",
    tags: ["Claude Code", "Agentic workflows", "Obsidian", "Markdown"],
    highlights: ["12 skills", "Daily use"],
  },
  {
    name: "This portfolio",
    kicker: "3D web",
    description:
      "A scroll-driven 3D portfolio. The car is a compressed glTF model rendered with React Three Fiber on a reflective floor, and the page is built with React, Tailwind, and Framer Motion.",
    tags: ["React", "Three.js", "Tailwind", "Framer Motion"],
    image: portfolioWebsite,
    link: "https://github.com/brndnjrz/portfolio-website",
  },
];

// ---------------------------------------------------------------------------
// Closing call to action and contact
// ---------------------------------------------------------------------------
export const closing = {
  title: "Let's build something.",
  body: "A project, a role, or just want to talk code and cars? I'd like to hear from you.",
};

export const contact = {
  eyebrow: "Get in touch",
  title: "Contact",
  body: "Send a note and I'll get back to you.",
};

// Required by the CC-BY-4.0 license on the 3D model
export const credits = [
  {
    work: "2021 Czinger 21C",
    workUrl: "https://sketchfab.com/3d-models/2021-czinger-21c-ae818ca6c7244a8db4bfe5465f24bbd6",
    author: "Ddiaz Design",
    authorUrl: "https://sketchfab.com/ddiaz-design",
  },
];
