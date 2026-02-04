import { FiCode, FiLayers, FiTrendingUp, FiShield, FiGithub, FiGlobe } from "react-icons/fi";

export const site = {
  name: "Srikanth",
  role: "Frontend Developer • UI Engineer",
  location: "Hyderabad / Remote",
  email: "yourmail@gmail.com",
  whatsapp: "+91XXXXXXXXXX",
  hero: {
    headline1: "I Build Fast, Premium Web Experiences.",
    headline2: "React / Next.js / UI Engineering.",
    subline:
      "I design and build responsive, high-converting websites & dashboards with clean UI, smooth motion, and scalable code.",
    ctas: {
      primary: { label: "View Projects", href: "#projects" },
      secondary: { label: "Download CV", href: "#contact" },
      tiny: { label: "Let’s talk →", href: "#contact" },
    },
    badges: ["React", "Next.js", "Tailwind", "Framer Motion", "API Integrations"],
    stats: [
      { label: "Years", value: "3+" },
      { label: "Projects", value: "10+" },
      { label: "Clients", value: "10+" },
    ],
  },
  about: {
    title: "About",
    story:
      "I’m a frontend developer focused on clean UI engineering. I love building dashboards, landing pages, and admin panels that feel premium and perform fast.",
   bullets: [
  "UI Engineering (React, Tailwind)",
  "Component-driven architecture",
  "API integration & dashboards",
  "State & data flow management",
  "Performance + responsive ",

  "RESTful API consumption",
  "Auth & role-based access flows",
  "Node.js & Express services",
  // "SQL database fundamentals",
  "Error handling & validations",

  "Clean code & on-time delivery",
],

    nowNextAlways: [
      { k: "Now", v: "Building modern React apps with motion and clean UX." },
      { k: "Next", v: "More case-study driven work + better design systems." },
      { k: "Always", v: "Speed, clarity, accessibility, and maintainability." },
    ],
  },
  services: [
    {
      title: "Web Apps",
      icon: FiCode,
      oneLiner: "Scalable React apps that stay fast and maintainable.",
      chips: ["Dashboards", "Admin Panels", "API Integration"],
    },
    {
      title: "UI/UX to React",
      icon: FiLayers,
      oneLiner: "Pixel-perfect implementation with modern components.",
      chips: ["Responsive UI", "Design Systems", "Reusable Components"],
    },
    {
      title: "Performance",
      icon: FiTrendingUp,
      oneLiner: "Optimize loading, rendering, and user experience.",
      chips: ["Core Web Vitals", "Code Split", "Best Practices"],
    },
    {
      title: "Maintenance",
      icon: FiShield,
      oneLiner: "Reliable support, fixes, and incremental improvements.",
      chips: ["Bug Fixes", "Enhancements", "Deploy Support"],
    },
  ],
  skills: {
    tabs: [
      {
        id: "frontend",
        label: "Frontend",
        items: [
          { name: "React", level: 90 },
          { name: "Next.js", level: 75 },
          { name: "Tailwind CSS", level: 90 },
          { name: "TypeScript", level: 70 },
        ],
      },
      {
        id: "motion",
        label: "UI Motion",
        items: [
          { name: "Framer Motion", level: 80 },
          { name: "Micro-interactions", level: 85 },
          { name: "Scroll reveals", level: 80 },
          { name: "3D tilt / parallax", level: 70 },
        ],
      },
      {
        id: "backend",
        label: "Backend",
        items: [
          { name: "REST APIs", level: 85 },
          { name: "Auth flows", level: 75 },
          { name: "Node basics", level: 55 },
          { name: "SQL basics", level: 55 },
        ],
      },
      {
        id: "tools",
        label: "Tools",
        items: [
          { name: "Git/GitHub", level: 80 },
          { name: "Postman", level: 80 },
          { name: "Vite", level: 85 },
          { name: "VS Code", level: 90 },
        ],
      },
    ],
  },
  projects: [
    {
      id: "finsight",
      title: "FinSightAI Dashboard",
      desc: "A financial dashboard with filters, charts, and responsive tables.",
      tags: ["React", "Tailwind", "Charts", "API"],
      links: [
        { label: "Live", icon: FiGlobe, href: "#" },
        { label: "GitHub", icon: FiGithub, href: "#" },
      ],
      outcome: "Built a clean dashboard UI with reusable components + fast UX.",
      featured: true,
    },
    {
      id: "careemitra",
      title: "Careemitra Portal",
      desc: "Profile + media + pricing flows with API integration.",
      tags: ["React", "APIs", "UI"],
      links: [{ label: "GitHub", icon: FiGithub, href: "#" }],
      outcome: "Delivered responsive pages with stable API-driven state.",
      featured: true,
    },
    {
      id: "landing",
      title: "Animated Landing Pages",
      desc: "A set of modern landing pages with motion and glass UI.",
      tags: ["Framer Motion", "Tailwind", "UX"],
      links: [{ label: "Live", icon: FiGlobe, href: "#" }],
      outcome: "Created premium visuals with subtle, consistent motion rules.",
      featured: false,
    },
  ],
};
