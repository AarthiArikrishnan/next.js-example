// All products data — matches schema.ts structure
export const allProducts = [
  {
    id: 1,
    name: "Modern Full Stack Next.js Course",
    slug: "modern-full-stack-nextjs-course",
    tagline: "Learn to build modern full stack applications with Next.js",
    description:
      "Learn to build modern full stack applications using Next.js 16, Drizzle ORM, Clerk, and Tailwind CSS.",
    websiteUrl: "https://nextjscourse.dev",
    tags: ["Next.js", "Tailwind CSS", "Full Stack"],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    approvedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    status: "approved" as const,
    submittedBy: "john@example.com",
    voteCount: 120,
  },

  {
    id: 2,
    name: "TaskFlow Pro",
    slug: "taskflow-pro",
    tagline: "Manage projects likr never before",
    description:
      "Streamline your team;'s workflow with intelligent task management, automated notifications, and real-time cpllaboration features.",
    websiteUrl: "https://taskflowpro.example.com",
    tags: ["Productivity", "SaaS"],
    createdAt: new Date("2024-01-18"),
    approvedAt: new Date("2024-01-19"),
    status: "approved" as const,
    submittedBy: "mike@example.com",
    voteCount: 87,
  },

  {
    id: 3,
    name: "CodeSnap",
    slug: "codesnap",
    tagline: "Beautiful code screenshots for developer",
    description:
      "Create stuning code screenshots with customizable themes, syntax highlighting, and export options, perfect for documentation and social media.",
    websiteUrl: "https://codesnap.example.com",
    tags: ["Developer Tools", "Design"],
    createdAt: new Date("2024-01-20"),
    approvedAt: new Date("2024-01-21"),
    status: "approved" as const,
    submittedBy: "alex@example.com",
    voteCount: 56,
  },

  {
    id: 4,
    name: "ProofyBubble",
    slug: "proofbubble",
    tagline: "Social proof notifications that convert visitors",
    description:
      "Boost your website converstions with real-time social proof notifications. show recent purchases, sign-ups, and user sctivity to build truest and credibility.",
    websiteUrl: "https://proofybubble.example.com",
    tags: ["Marketing", "SaaS", "Conversion"],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 2 days ago
    approvedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    status: "approved" as const,
    submittedBy: "proofy@example.com",
    voteCount: 523,
  },

  {
    id: 5,
    name: "ParityKit",
    slug: "paritykit",
    tagline: "Price parity for global SaaS products",
    description:
      "Maximize your global revenue with intelligent price locallization. Automatically adjust pricing based on purchasing power parity to increase conversions worldwide.",
    websiteUrl: "https://proofybubble.example.com",
    tags: ["Pricing", "SaaS", "Global"],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    approvedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    status: "approved" as const,
    submittedBy: "parity@example.com",
    voteCount: 612,
  },

  {
    id: 6,
    name: "DataViz Pro",
    slug: "dataviz-pro",
    tagline: "Turn your data into beautiful visualizations",
    description:
      "Create interactive charts,graphs, and dashboards from any data source, perfect for presentations, reports, and data analysis.",
    websiteUrl: "https://datavizpro.example.com",
    tags: ["Analytics", "SaaS", "Design"],
    createdAt: new Date("2024-01-28"),
    approvedAt: new Date("2024-01-29"),
    status: "approved" as const,
    submittedBy: "dataviz@example.com",
    voteCount: 512,
  },

  {
    id: 7,
    name: "EmailCraft",
    slug: "emailcraft",
    tagline: "Design and send beautiful email campaigns",
    description:
      "Design stunning email templates, automate campaigns, and track performance with ease using EmailCraft’s intuitive editor and analytics.",
    websiteUrl: "https://emailcraft.example.com",
    tags: ["Email", "Marketing", "SaaS"],
    createdAt: new Date("2024-02-05"),
    approvedAt: new Date("2024-02-06"),
    status: "approved" as const,
    submittedBy: "maria@example.com",
    voteCount: 42,
  },

  {
    id: 8,
    name: "APIHub",
    slug: "apihub",
    tagline: "Centralized API management platform",
    description:
      "Manage, monitor, and secure all your APIs from one centralized dashboard with real-time insights, versioning, and access control.",
    websiteUrl: "https://apihub.example.com",
    tags: ["API", "Developer Tools", "Infrastructure"],
    createdAt: new Date("2024-02-10"),
    approvedAt: new Date("2024-02-11"),
    status: "approved" as const,
    submittedBy: "api@example.com",
    voteCount: 35,
  },

  {
    id: 9,
    name: "Developer to Leader Course",
    slug: "developer-to-leader-course",
    tagline: "Learn to lead a team of developers",
    description:
      "Learn to Lead a team of developers and  become a leader in your field. This course is designed for developers who want to take the next step in their career and become a leader in their field.",
    websiteUrl: "https://developertoleader.example.com",
    tags: ["Leadership", "Management", "Development"],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    approvedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    status: "pending" as const,
    submittedBy: "kulkarni.ankita09@gmail.com",
    voteCount: 340,
  },
];
