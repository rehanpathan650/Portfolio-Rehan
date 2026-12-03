export const EMAIL = "pathanrehan650@gmail.com";
export const PHONE = { label: "+91 88578 07173", href: "tel:+918857807173" };

export const PROFILES = {
  github: { label: "GitHub", href: "https://github.com/rehanpathan650" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/rehan-pathan-ab059a227/" },
  leetcode: { label: "LeetCode", href: "https://leetcode.com/rehan491" },
  codeforces: { label: "Codeforces", href: "https://codeforces.com/profile/Rehan491" },
};

// Each entry is one camera stop (see scene/shots.js).
export const RESUME = [
  {
    shot: "books",
    period: "2021 – 2025",
    title: "N.K. Orchid College of Engineering",
    role: "B.Tech · Computer Science & Engineering",
    points: [
      "Solapur, Maharashtra · CGPA 7.31 / 10",
      "The Complete Web Development Bootcamp — Udemy (Dr. Angela Yu)",
      "Mastering React — Proper Dot Institute",
    ],
  },
  {
    shot: "monitor",
    period: "Sep 2025 – Feb 2026",
    title: "Vithi IT · Hyderabad",
    role: "Trainee Programmer",
    points: [
      "Built 5+ full-stack apps with React, Node.js, Express and MongoDB — API performance up 30% through optimized middleware and queries",
      "JWT authentication with role-based access control across every project",
      "Agile / Scrum: sprint planning, daily stand-ups, code reviews",
    ],
  },
  {
    shot: "trophy",
    period: "2023 – 2025",
    title: "Competitive Programming",
    role: "Meta Hacker Cup · 3 editions",
    points: [
      "Rank 2699 in the 2024 Qualification Round",
      "1200+ problems solved on LeetCode, Codeforces, GeeksForGeeks and CodeChef",
    ],
    links: ["leetcode", "codeforces"],
  },
  {
    shot: "laptop",
    period: "Oct 2024",
    title: "Open Source",
    role: "Hacktoberfest 2024",
    points: ["6 merged pull requests on GitHub", "Active contributor to the developer community"],
    links: ["github"],
  },
  {
    shot: "duck",
    period: "2026 – Now",
    title: "Building with AI",
    role: "Open to full-time roles & freelance",
    points: [
      "Shipping AI-native products — Claude tool calling, MCP servers, GPT-4o Vision",
      "Looking for a team that cares about clean code and great products",
    ],
  },
];

export const SKILLS = [
  ["Languages", "JavaScript · TypeScript · Python · Java · C++ · SQL"],
  ["Frontend", "React.js · Next.js · React Native · Redux · Tailwind CSS · Figma"],
  ["Backend", "Node.js · Express.js · Flask · REST APIs · JWT Auth · WebSockets"],
  ["Databases", "PostgreSQL · MongoDB · Neon"],
  ["Cloud & DevOps", "AWS (S3 / EC2) · Docker · CI/CD · GitHub Actions · Vercel"],
  ["AI / ML", "Claude & MCP · OpenAI GPT-4o · Scikit-learn · Pandas · Computer Vision"],
];

export const PROJECTS = [
  {
    name: "ShopMind",
    tagline: "AI-powered business operations agent",
    cover: ["#7da176", "#3f5e45"],
    desc: "An assistant that lets small businesses manage inventory, customer dues and credit sales through natural-language commands.",
    points: [
      "Claude tool calling with a custom MCP server",
      "6 tools for inventory, stock and customer management",
      "Zod validation, business rules, confirmations and audit logging",
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Claude", "MCP", "Zod"],
    live: "https://shopmind-frontend.vercel.app/",
    code: "https://github.com/rehanpathan650/ShopMind",
  },
  {
    name: "Convertix Labs",
    tagline: "Full-stack client management platform",
    cover: ["#d09a6c", "#7a4a33"],
    desc: "Client onboarding with lead qualification, admin approvals and an invite-only client portal.",
    points: [
      "Interactive lead qualification workflow",
      "Admin dashboard for client management",
      "Invite-based auth and private workspaces on Neon PostgreSQL + Docker",
    ],
    tags: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Neon", "Docker"],
    live: "https://convertix-labs.vercel.app/",
    code: "https://github.com/rehanpathan650/Convertix-Labs",
  },
  {
    name: "AgriMart",
    tagline: "Smart agriculture marketplace",
    cover: ["#c9bb62", "#7b7334"],
    desc: "A MERN marketplace where farmers sell directly to consumers — no middlemen, faster and smarter shopping.",
    points: [
      "Direct-to-consumer model cut middleman dependency by 40%",
      "Advanced filtering improved search efficiency by 35%",
      "Redux global state + JWT auth, 25% more responsive",
    ],
    tags: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    name: "NutriVision AI",
    tagline: "Computer-vision nutrition tracker",
    cover: ["#d98b7a", "#7c4038"],
    desc: "A mobile app that recognises food from a photo with GPT-4o Vision and logs calories automatically.",
    points: [
      "80% faster calorie logging with GPT-4o Vision",
      "60% less friction than manual logging",
      "Cross-session dietary data sync on a Node.js backend",
    ],
    tags: ["React Native", "Expo", "OpenAI GPT-4o", "Node.js", "Express.js"],
  },
];
