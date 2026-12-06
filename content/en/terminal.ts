import type { TerminalContent, TerminalDictionary } from "@/content/types";

export const terminalContent: Record<string, TerminalContent> = {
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
          "foundation    PHP, WordPress, WooCommerce",
          "current       TypeScript, Node.js, React",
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
        command: "stack --infrastructure",
        lines: [
          "Linux / Ubuntu",
          "Docker / DDEV",
          "Railway",
          "Git",
        ],
      },
      {
        command: "stack --integrations",
        lines: [
          "REST APIs / Webhooks",
          "JWT authentication",
          "Stripe / PayPal",
          "XML feeds / CRM",
          "OpenAI API",
        ],
      },
      {
        command: "stack --tooling",
        lines: [
          "Composer / WP-CLI",
          "Vite / Tailwind CSS",
        ],
      },
      {
        command: "stack --data",
        lines: [
          "MySQL / MariaDB",
          "Supabase",
        ],
      },
    ],
  },
};

export const terminal: TerminalDictionary = {
  content: terminalContent,
  ariaLabel: "Developer profile terminal",
  commandLabel: "Terminal command",
  placeholder: "type help",
  interactive: "interactive",
  live: "live",
};
