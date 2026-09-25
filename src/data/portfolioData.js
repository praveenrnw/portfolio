export const portfolioData = {
  hero: {
    name: "Praveen Ramesh",
    title: "Flutter Engineer · Mobile, Web & Desktop",
    headline: "Flutter engineer turning product ideas into polished cross-platform apps.",
    tagline:
      "5+ years building for mobile, web and desktop — owning the work from requirements and specs through to delivery.",
    variant: 'skeuo'
  },
  about: {
    description:
      "Flutter engineer with 5+ years building software across mobile, web and desktop — and before that, Unity games and VR training simulations. I own products from requirement gathering and specs through development, with a focus on performance and user-friendly UI/UX."
  },
  impact: [
    { value: "5+", label: "years building software" },
    { value: "3", label: "production apps built and delivered" },
    { value: "5", label: "domains — media, data, workspace, games, VR simulation" },
    { value: "4", label: "platforms — Android, iOS, Web, Desktop" }
  ],
  story: {
    title: "Games taught me craft. Products taught me impact.",
    beats: [
      {
        period: "2021 · Games",
        heading: "Learned to make things feel good",
        text: "Started as an intern at a game studio and went on to build 10+ escape-room games for mobile and desktop — puzzle logic, gameplay systems and reusable modules."
      },
      {
        period: "2022 · VR learning",
        heading: "Turned hard topics into interactions",
        text: "Built VR simulations that teach manufacturing and healthcare topics step by step, designing interaction systems students could learn from by doing."
      },
      {
        period: "2023 → now · Products",
        heading: "Ship cross-platform apps",
        text: "Build production Flutter apps for mobile, web and desktop — performant, optimised, and designed with user-friendly UI/UX that people rely on every day."
      }
    ]
  },
  // Client work is described by domain only — no client or product names.
  caseStudies: [
    {
      domain: "Media · AI",
      title: "AI-powered video drafting for non-editors",
      problem: "CEOs and product managers record raw footage but don't edit. Explaining the cut they want to their video editor takes long back-and-forth.",
      product: "Uploads large video files, then transcodes and transcribes every clip. The transcripts become an editable timeline, so users add or remove clips across all their footage just by editing text. AI then picks the strongest takes and B-roll, and the cut exports as a video or as an editable project file to share with an editor.",
      role: "Owned it end to end — requirement gathering, PRD and specs through development — and managed the client with daily stand-ups through delivery.",
      outcome: "Non-editors can now draft a video cut themselves and hand their editor a clear starting point, so the team aligns on the goal before editing begins.",
      tech: ["Flutter", "Large-file upload", "Transcription", "Transcoding", "AI"]
    },
    {
      domain: "Productivity · Collaboration",
      title: "Shared collections instead of scattered group chats",
      problem: "Contacts, files and updates get lost in WhatsApp groups — for event organisers juggling staff and invitees, and for friends and family planning trips or groceries.",
      product: "Users create a collection, add people, and control who can see which data, with chat alongside it. Collections are easy to organise, follow and reuse across events.",
      role: "Requirement gathering, PRD and specs through development.",
      outcome: "People used it to organise shared data from start to finish — creating collections, adding to them, and sharing them.",
      tech: ["Flutter", "Access control", "Chat"]
    },
    {
      domain: "Marketplace · Workspace",
      title: "Coworking space and membership platform",
      problem: "Coworking spaces and their members juggle memberships, plans and resources across separate tools.",
      product: "Connects coworking spaces with their members in one place — memberships, plans and resources — so teams can manage their people and their access to resources.",
      role: "Requirement gathering, PRD and specs through development.",
      tech: ["Flutter", "Memberships", "Resource access"]
    }
  ],
  experience: [
    {
      role: "Flutter Developer",
      company: "Nativewit Technologies Pvt Ltd",
      duration: "June 2023 – Present",
      points: [
        "Built 3 production Flutter apps for mobile, web and desktop, focused on performance and optimisation",
        "Owned the product lifecycle — requirement gathering, PRD and specs through sprint planning and delivery",
        "Led and supported the team as scrum master: ran daily stand-ups and kept work aligned to agreed processes and guidelines",
        "Shared detailed progress reports with stakeholders and handled client communication",
        "Designed modular, feature-first app architecture that keeps large codebases maintainable",
        "Used AI-assisted development to speed up delivery and refactoring"
      ]
    },
    {
      role: "Unity Developer – VR Simulation",
      company: "Siminsights Inc",
      duration: "Jan 2022 – June 2023",
      points: [
        "Developed VR learning simulations for manufacturing and healthcare education",
        "Built interactive, step-based learning modules with Unity and the in-house HyperSkill platform",
        "Designed reusable interaction systems shared across simulations"
      ]
    },
    {
      role: "Unity Developer – Casual & Mini Games",
      company: "Foxzoid Game Studios",
      duration: "Jan 2021 – Dec 2021",
      points: [
        "Built 10+ escape-room games for mobile and desktop, starting as an intern",
        "Implemented puzzle and gameplay logic systems",
        "Structured reusable components across game projects"
      ]
    }
  ],
  projects: [
    {
      name: "AI Video Editing Platform",
      description: "Cross-platform Flutter client for AI-assisted video editing.",
      tech: ["Flutter", "Dart"]
    },
    {
      name: "VR Simulation Modules",
      description: "Interactive educational VR systems using Unity.",
      tech: ["Unity", "C#"]
    },
    {
      name: "Web Game Prototypes",
      description: "Browser-based experimental games and game jam entries.",
      tech: ["JavaScript", "HTML", "Canvas"]
    },
    {
      name: "Auto Sprint",
      description: "A fast-paced auto-runner game — dodge, dash, and survive the sprint!",
      tech: ["Unity", "C#"],
      links: {
        demo: "https://praveenramesh.itch.io/auto-sprint"
      }
    },
    {
      name: "The Lone Ranger JD",
      description: "An action-adventure game — ride solo through danger as the lone ranger.",
      tech: ["Unity", "C#"],
      links: {
        demo: "https://praveenramesh.itch.io/the-lone-ranger-jd"
      }
    }
  ],
  skills: [
    "Flutter",
    "Dart",
    "Unity",
    "C#",
    "JavaScript",
    "HTML",
    "CSS",
    "Python"
  ],
  skillGroups: [
    { name: "Mobile, Web & Desktop", items: ["Flutter", "Dart", "JavaScript", "HTML", "CSS"] },
    { name: "Architecture", items: ["Clean Architecture", "Modular design", "REST APIs", "Async workflows"] },
    { name: "Delivery", items: ["Requirement gathering", "PRDs & specs", "Scrum", "Stakeholder reporting"] },
    { name: "Game & 3D", items: ["Unity", "C#", "VR", "HTML5 Canvas"] },
    { name: "Practice", items: ["Performance tuning", "Security", "AI-assisted development", "Python"] }
  ],
  playground: [
    { name: "Tactiko", note: "itch.io", url: "https://praveenramesh.itch.io/tactiko" },
    { name: "Auto Sprint", note: "Unity · itch.io", url: "https://praveenramesh.itch.io/auto-sprint" },
    { name: "The Lone Ranger JD", note: "Unity · itch.io", url: "https://praveenramesh.itch.io/the-lone-ranger-jd" },
    { name: "Pac-Man", note: "Play in browser", game: "./games/retroPacman.js" },
    { name: "Snake", note: "Play in browser", game: "./games/retroSnake.js" },
    { name: "Space Shooter", note: "Play in browser", game: "./games/retroSpaceShooter.js" }
  ],
  links: {
    // Fill these in to show them in the nav and contact section.
    resume: "",
    linkedin: "",
    github: "",
    itch: "https://praveenramesh.itch.io"
  },
  contact: {
    email: "praveen0402199@gmail.com",
    location: "Chennai, India"
  }
};
