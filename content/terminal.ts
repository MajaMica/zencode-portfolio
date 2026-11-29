export type TerminalSection = {
  command: string;
  lines: string[];
};

export type TerminalContent = {
  sections: TerminalSection[];
};

export const terminalContent: Record<
  string,
  TerminalContent
> = {
  identity: {
    sections: [
      {
        command: "whoami",
        lines: [
          "marija.dogandzic",
          "full-stack developer",
          "independent since 2019",
        ],
      },
      {
        command: "profile --summary",
        lines: [
          "production    7 years",
          "projects      20+",
          "focus         full-stack development",
          "current       TypeScript, Node.js",
          "database      PostgreSQL",
          "foundation    PHP, WooCommerce",
        ],
      },
      {
        command: "availability",
        lines: [
          "Based in Serbia.",
          "Relocating to Germany.",
          "Open to full-stack engineering roles.",
        ],
      },
    ],
  },

  experience: {
    sections: [
      {
        command: "experience --production",
        lines: [
          "since          2019",
          "engagement     independent",
          "projects       20+",
          "clients        long-term relationships",
        ],
      },
      {
        command: "migration --report",
        lines: [
          "platform       WooCommerce",
          "operation      domain migration",
          "products       3,000+",
          "downtime       0",
          "status         completed",
        ],
      },
      {
        command: "commerce --scale",
        lines: [
          "stores         approximately 10",
          "catalog size   5,000–6,000 products",
        ],
      },
    ],
  },
    expertise: {
    sections: [
      {
        command: "stack --backend",
        lines: [
          "Node.js",
          "TypeScript",
          "Express",
          "REST APIs",
          "Prisma",
        ],
      },
      {
        command: "stack --data",
        lines: [
          "PostgreSQL",
          "MySQL",
          "Supabase",
        ],
      },
      {
        command: "stack --tooling",
        lines: [
          "Git",
          "Tailwind CSS",
          "Blade",
          "Vite",
        ],
      },
      {
        command: "learning --active",
        lines: [
          "NestJS",
          "Terraform",
          "CI/CD pipelines",
        ],
      },
    ],
  },
};
