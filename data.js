// Portfolio data — easy to edit or extend (including Certificates later)

window.PORTFOLIO_DATA = {
  typingRoles: [
    "CS Student @ Illinois Tech '30",
    "Software & Web Developer",
    "Game & WebGL Builder",
    "Cybersecurity Enthusiast"
  ],

  projects: [
    {
      slug: "study-jungle",
      number: "01",
      category: "WEB APP",
      status: "Featured",
      title: "Study Jungle (Canvas Dashboard)",
      summary:
        "Local full-stack Canvas LMS dashboard combining assignments, modules, calendar views, What-If grade projections, and offline caching.",
      description:
        "Built to streamline daily coursework tracking with a local-first Canvas LMS interface. Study Jungle unifies assignments, course modules, interactive calendar scheduling, What-If grade projections, and offline caching into one fast dashboard.",
      tech: ["Python", "JavaScript", "HTML5", "CSS3", "Canvas API"],
      repoUrl: "https://github.com/devcrogers14/Canvas-Web-App",
      liveUrl: null
    },
    {
      slug: "forgefall-webgl",
      number: "02",
      category: "WEBGL GAME",
      status: "Featured",
      title: "Forgefall — The Cinder Vault",
      summary:
        "Single-file WebGL browser dungeon crawler with destructible props, weapon and relic pickups, a minimap, and a multi-phase boss fight.",
      description:
        "A custom WebGL dungeon crawler engineered inside a single self-contained HTML file. Features real-time lighting, destructible environment props, weapon and relic pickups, an interactive minimap, and a multi-phase boss encounter.",
      tech: ["WebGL", "JavaScript", "HTML5 Canvas"],
      repoUrl: "https://github.com/devcrogers14/Forgefall-WebGL",
      liveUrl: null
    },
    {
      slug: "skelebob-vs-goblins",
      number: "03",
      category: "GODOT GAME",
      status: "Featured",
      title: "Skelebob vs Goblins",
      summary:
        "2D pixel-art Godot 4.7 platformer featuring custom animations, goblin patrols, and multiple handcrafted levels.",
      description:
        "A 2D pixel-art action platformer built in Godot 4.7 with custom sprite animations, goblin patrol AI, combat mechanics, and multi-level progression.",
      tech: ["Godot 4.7", "GDScript"],
      repoUrl: "https://github.com/devcrogers14/Skelebob-Vs-Goblins",
      liveUrl: null
    },
    {
      slug: "canvas-readability-mcp",
      number: "04",
      category: "AI / TOOLING",
      status: "Complete",
      title: "Canvas Readability MCP",
      summary:
        "Python MCP server that fetches Canvas REST API courses, assignments, and modules and formats them for users and AI assistants.",
      description:
        "A Python program and Model Context Protocol (MCP) server that takes a user's Canvas REST API key to access assignments and modules, formatting them cleanly for both local reading and AI chatbot integrations.",
      tech: ["Python", "MCP", "REST API"],
      repoUrl: "https://github.com/devcrogers14/Canvas_MCP",
      liveUrl: null
    },
    {
      slug: "budgetron-3000",
      number: "05",
      category: "WEB APP",
      status: "Complete",
      title: "Budgetron 3000",
      summary:
        "Classroom budgeting app with savings goals, spending charts, a payment calendar, login system, and optional Gemini AI chat.",
      description:
        "A collaborative budgeting web application where I led backend development, built the authentication and login system, and integrated optional Gemini AI chat alongside savings goals, spending charts, and a payment calendar.",
      tech: ["JavaScript", "HTML5", "CSS3", "Node.js", "Gemini API"],
      repoUrl: "https://github.com/devcrogers14/Budgeteer-3000",
      liveUrl: null
    },
    {
      slug: "untitled-2d-game-release",
      number: "06",
      category: "GAME RELEASE",
      status: "Release",
      title: "Untitled 2D Game Release",
      summary:
        "Packaged Windows desktop release build of my 2D Godot platformer for direct playtesting.",
      description:
        "Compiled Windows release distribution of my 2D Godot platformer, packaged for quick download and playtesting without needing the Godot editor.",
      tech: ["Godot", "Windows"],
      repoUrl: "https://github.com/devcrogers14/Untitled-2D-Game-Release",
      liveUrl: null
    }
  ],

  techStack: [
    { name: "TypeScript", color: "#3178C6", icon: "ts" },
    { name: "JavaScript", color: "#F7DF1E", icon: "js" },
    { name: "Python", color: "#3776AB", icon: "python" },
    { name: "Java", color: "#ED8B00", icon: "java" },
    { name: "Node.js", color: "#339933", icon: "node" },
    { name: "React", color: "#61DAFB", icon: "react" },
    { name: "HTML5", color: "#E34F26", icon: "html" },
    { name: "CSS3", color: "#1572B6", icon: "css" },
    { name: "Godot", color: "#478CBF", icon: "godot" },
    { name: "WebGL", color: "#990000", icon: "webgl" },
    { name: "SQL", color: "#79C0FF", icon: "sql" },
    { name: "Git", color: "#F05032", icon: "git" },
    { name: "GitHub", color: "#E6EDF3", icon: "github" },
    { name: "REST APIs", color: "#38BDF8", icon: "api" },
    { name: "Linux / CLI", color: "#A78BFA", icon: "terminal" }
  ]

  // Ready for when you want to add Certificates later:
  // certificates: []
};
