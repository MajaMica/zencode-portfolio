import type { ExpertiseContent } from "@/content/types";

export const expertise: ExpertiseContent = {
  eyebrow: "Expertise",
  navigationLabel: "Expertise areas",
  swipeLabel: "Swipe to explore",
  heading: "Engineering",
  accent: "across layers.",
  introduction:
    "From the database to the interface. Understanding how the pieces work together matters more than the number of tools I know.",
  areas: [
    {
      id: "01",
      label: "Systems & Data",
      title: "Backend engineering",
      description:
        "REST APIs with JWT authentication, relational data models, webhook-driven services and integrations with payment providers, CRMs and AI APIs.",
      technologies: [
        "Node.js",
        "TypeScript",
        "Express",
        "Prisma",
        "PostgreSQL",
      ],
    },
    {
      id: "02",
      label: "Applications",
      title: "Web & mobile",
      description:
        "Web apps, React Native mobile apps and the admin panels clients use to run their business.",
      technologies: [
        "React",
        "Next.js",
        "React Native",
      ],
    },
    {
      id: "03",
      label: "Production",
      title: "Commerce & legacy",
      description:
        "Custom WooCommerce logic, zero-downtime migrations and taking over codebases nobody fully understands.",
      technologies: [
        "PHP",
        "WooCommerce",
        "Roots Sage",
        "Blade",
      ],
    },
    {
      id: "04",
      label: "Creative engineering",
      title: "Immersive interfaces",
      description:
        "Scroll-driven storytelling, motion systems and WebGL experimentation, as explored in this portfolio.",
      technologies: [
        "Three.js",
        "WebGL",
        "JavaScript",
      ],
    },
  ],
  learning: {
    label: "Currently exploring",
    technologies: [
      "NestJS",
      "Terraform",
      "CI/CD pipelines",
    ],
  },
};
