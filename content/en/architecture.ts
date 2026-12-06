import type { ArchitectureContent } from "@/content/types";

export const architecture: ArchitectureContent = {
  eyebrow: "Architecture",
  overviewLabel: "System overview",
  navigationLabel: "Select system architecture",
  heading: "Think in systems.",
  accent: "Build for reality.",
  introduction:
    "I would rather understand the problem than start typing. Years of maintaining production systems have shaped the way I design new ones.",
  principles: [
    {
      id: "01",
      title: "Understand before building.",
      description:
        "Start with the business logic, the people who use the system and the constraints it needs to handle.",
    },
    {
      id: "02",
      title: "Keep every number traceable.",
      description:
        "My loyalty service records balance changes, providing a transaction history for awarded and redeemed points.",
    },
    {
      id: "03",
      title: "Design for production.",
      description:
        "Years of working with large WooCommerce catalogs taught me to address query cost, caching and performance before launch, not after.",
    },
  ],
  systems: [
    {
      id: "nutrition",
      index: "01",
      name: "Nutrition platform",
      tabLabel: "Nutrition platform",
      description:
        "Mobile application, backend API with JWT verification and content management.",
      nodes: [
        {
          id: "mobile",
          title: "Mobile application",
          stack: "React Native / Expo",
        },
        {
          id: "admin",
          title: "Admin dashboard",
          stack: "React / Vite",
        },
        {
          id: "api",
          title: "Application API",
          stack: "Node.js / Express",
        },
        {
          id: "database",
          title: "Data layer",
          stack: "Supabase / PostgreSQL",
        },
        {
          id: "auth",
          title: "Authentication",
          stack: "Supabase Auth",
        },
      ],
      connections: [
        {
          path: "M150 80 V110 H300 V140",
          label: "REST / JWT",
          x: 170,
          y: 103,
        },
        {
          path: "M450 80 V110 H300",
          label: "REST / JWT",
          x: 405,
          y: 103,
        },
        {
          path: "M300 220 V245 H150 V280",
          label: "Prisma",
          x: 195,
          y: 238,
        },
        {
          path: "M18 40 H6 V265 H450 V280",
          label: "Auth",
          x: 75,
          y: 260,
        },
      ],
      links: [
        {
          label: "API health",
          url: "https://api.zencodelab.dev/health",
        },
        {
          label: "Admin dashboard",
          url: "https://admin.zencodelab.dev",
        },
        {
          label: "Source code",
          url: "https://github.com/MajaMica/nutrition-app",
        },
      ],
    },
    {
      id: "loyalty",
      index: "02",
      name: "Independent loyalty service",
      tabLabel: "Loyalty service",
      description:
        "Decoupled commerce logic and traceable transactions.",
      nodes: [
        {
          id: "mobile",
          title: "WooCommerce",
          stack: "Order completed",
        },
        {
          id: "admin",
          title: "WooCommerce",
          stack: "Coupon synchronization",
        },
        {
          id: "api",
          title: "Loyalty service",
          stack: "Node.js / TypeScript",
        },
        {
          id: "database",
          title: "Transaction history",
          stack: "Prisma / PostgreSQL",
        },
        {
          id: "auth",
          title: "Reward logic",
          stack: "Points / Coupon rules",
        },
      ],
      connections: [
        {
          path: "M150 80 V110 H300 V140",
          label: "Webhook",
          x: 180,
          y: 103,
        },
        {
          path: "M300 140 V110 H450 V80",
          label: "REST API",
          x: 410,
          y: 103,
        },
        {
          path: "M300 220 V245 H150 V280",
          label: "Persist",
          x: 195,
          y: 238,
        },
        {
          path: "M300 220 V245 H450 V280",
          label: "Calculate",
          x: 430,
          y: 238,
        },
      ],
      links: [],
    },
  ],
};
