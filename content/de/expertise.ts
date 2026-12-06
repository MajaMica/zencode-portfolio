import type { ExpertiseContent } from "@/content/types";

export const expertise: ExpertiseContent = {
  eyebrow: "Expertise",
  heading: "Engineering",
  accent: "auf allen Ebenen.",
  introduction:
    "Von der Datenbank bis zur Benutzeroberfläche. Entscheidend ist für mich das Zusammenspiel der Technologien, nicht ihre Anzahl.",
  navigationLabel: "Fachbereiche",
  swipeLabel: "Wischen zum Entdecken",
  areas: [
    {
      id: "01",
      label: "Systeme & Daten",
      title: "Backend-Entwicklung",
      description:
        "REST-APIs mit JWT-Authentifizierung, relationale Datenmodelle, webhookbasierte Dienste und Anbindungen an Zahlungsanbieter, CRM-Systeme und KI-APIs.",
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
      label: "Anwendungen",
      title: "Web & Mobile",
      description:
        "Webanwendungen, mobile Apps mit React Native und Administrationsoberflächen für betriebliche Abläufe.",
      technologies: [
        "React",
        "Next.js",
        "React Native",
      ],
    },
    {
      id: "03",
      label: "Produktivsysteme",
      title: "Commerce & Bestandssysteme",
      description:
        "Individuelle WooCommerce-Logik, Migrationen ohne Ausfallzeiten und die Übernahme komplexer, schwer nachvollziehbarer Codebasen.",
      technologies: [
        "PHP",
        "WooCommerce",
        "Roots Sage",
        "Blade",
      ],
    },
    {
      id: "04",
      label: "Creative Engineering",
      title: "Immersive Interfaces",
      description:
        "Scrollbasiertes Storytelling, Motion-Systeme und Experimente mit WebGL, wie in diesem Portfolio umgesetzt.",
      technologies: [
        "Three.js",
        "WebGL",
        "JavaScript",
      ],
    },
  ],
  learning: {
    label: "Aktuell im Fokus",
    technologies: [
      "NestJS",
      "Terraform",
      "CI/CD-Pipelines",
    ],
  },
};
