import type { TerminalContent, TerminalDictionary } from "@/content/types";

export const terminalContent: Record<string, TerminalContent> = {
  identity: {
    sections: [
      {
        command: "whoami",
        lines: [
          "marija.dogandzic",
          "senior full-stack-entwicklerin",
          "selbstständig seit 2019",
        ],
      },
      {
        command: "profile --summary",
        lines: [
          "Erfahrung     7 Jahre",
          "Projekte      20+",
          "Fokus         Full-Stack-Entwicklung",
          "Basis         PHP, WordPress, WooCommerce",
          "Aktuell       TypeScript, Node.js, React",
        ],
      },
      {
        command: "availability",
        lines: [
          "Derzeit in Serbien.",
          "Geplanter Umzug nach Deutschland.",
          "Offen für Full-Stack-Positionen.",
        ],
      },
    ],
  },

  experience: {
    sections: [
      {
        command: "experience --production",
        lines: [
          "Seit           2019",
          "Tätigkeit      selbstständig",
          "Projekte       20+",
          "Kunden         langfristige Zusammenarbeit",
        ],
      },
      {
        command: "migration --report",
        lines: [
          "Plattform      WooCommerce",
          "Vorgang        Domainmigration",
          "Produkte       3.000+",
          "Ausfallzeit    0",
          "Status         abgeschlossen",
        ],
      },
      {
        command: "commerce --scale",
        lines: [
          "Shops          ca. 10",
          "Sortiment      5.000–6.000 Produkte",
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
  ariaLabel: "Terminal zum Entwicklerprofil",
  commandLabel: "Terminalbefehl",
  placeholder: "help eingeben",
  interactive: "interaktiv",
  live: "live",
};
