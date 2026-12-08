// Every fact on the site comes from Md Adnan Khan's resume. Edit here.

export const person = {
  name: "Md Adnan Khan",
  email: "beingadnankhan678@gmail.com",
  linkedin: "https://www.linkedin.com/in/adnan-khan-901324207",
  github: "https://github.com/Beingadnan",
  place: "Gurugram, India",
} as const;

/** Ribbon cards. The first six land in the grid; the last two show only in the ribbon. */
export const work: { title: string; src: string; url: string }[] = [
  { title: "World Attraction News", src: "/work/wan.mp4", url: "https://www.worldattractionnews.com/" },
  { title: "Multi-tenant SaaS API · Postgres RLS", src: "/work/tenant.mp4", url: "https://github.com/Beingadnan/Multi-Tenant" },
  { title: "Adarsh D.A.V. school site + ERP", src: "/work/adarsh.mp4", url: "https://adarsh-dav.vercel.app/" },
  { title: "Distributed job queue · BullMQ", src: "/work/jobs.mp4", url: "https://github.com/Beingadnan/Distributed-Job-Queue-System" },
  { title: "VacayOut · AI travel for India", src: "/work/vacayout.mp4", url: "https://vacayout-india.vercel.app/" },
  { title: "URL shortener · Kafka analytics", src: "/work/short.mp4", url: "https://github.com/Beingadnan/url-shortener" },
  { title: "Ziyara · Umrah booking", src: "/work/umrah.mp4", url: "https://umrah-booking.vercel.app/" },
  { title: "RBAC API · NestJS, OTP login", src: "/work/rbac.mp4", url: "https://github.com/Beingadnan/rbac-backend" },
  { title: "Interview AI · Gemini", src: "/work/interview.mp4", url: "https://github.com/Beingadnan/Interview-ai" },
  { title: "Alhambra Tour", src: "/work/alhambra.mp4", url: "https://granadaalhambratour.com/" },
  { title: "Disneyland Paris Tickets", src: "/work/parisland.mp4", url: "https://paris-land.com/" },
];

export const stack = [
  "Node.js / NestJS / Express",
  "PostgreSQL / Redis / MongoDB",
  "Kafka / BullMQ",
  "Next.js / React / TypeScript",
  "AWS / Docker / CI/CD",
  "Go / Kubernetes / Grafana",
];

export const experience = [
  {
    company: "Raven DigiMark",
    role: "Full Stack Developer Intern",
    years: "2026-now",
    location: "India, remote",
    industry: "Aug 2026 – present",
    summary: [
      "Build and maintain web platform features with Next.js, React, Node.js, PostgreSQL and REST APIs, across responsive interfaces, backend logic and data-driven workflows.",
      "Develop CMS and admin workflows, authentication and third-party integrations, using Claude as a development assistant and reviewing generated code before it ships.",
    ],
    tags: ["Next.js", "React", "Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    company: "UNICSI",
    role: "Software Engineering Intern",
    years: "2026",
    location: "New Delhi, remote",
    industry: "Mar – Jun 2026",
    summary: [
      "Implemented backend role-based access control and JWT authentication in a monolithic application, and worked on AWS deployment with environment-specific CI/CD pipelines.",
      "Integrated the Shopify API to automate order synchronisation and inventory updates across multiple storefronts.",
    ],
    tags: ["RBAC", "JWT", "AWS", "CI/CD", "Shopify API"],
  },
  {
    company: "Study Connect",
    role: "Full Stack Engineer Intern",
    years: "2025-2026",
    location: "New York, remote",
    industry: "Feb 2025 – Feb 2026",
    summary: [
      "Developed end-to-end product features with Next.js, React, Node.js and Express; implemented JWT authentication, Redis caching and background workers for asynchronous tasks.",
      "Improved API responsiveness through Redis caching and database-query optimisation.",
    ],
    tags: ["Next.js", "Express", "Redis", "Background workers"],
  },
];
