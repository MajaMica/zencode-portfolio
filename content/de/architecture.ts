import type { ArchitectureContent } from "@/content/types";

export const architecture: ArchitectureContent = {
  eyebrow: "Architektur",
  overviewLabel: "Systemübersicht",
  navigationLabel: "Systemarchitektur auswählen",
  heading: "In Systemen denken.",
  accent: "Für die Praxis entwickeln.",
  introduction:
    "Bevor ich entwickle, möchte ich das Problem verstehen. Die langjährige Arbeit mit Produktivsystemen prägt meine Architekturentscheidungen.",
  principles: [
    {
      id: "01",
      title: "Erst verstehen, dann entwickeln.",
      description:
        "Am Anfang stehen die Geschäftslogik, die Nutzer und die Anforderungen an das System.",
    },
    {
      id: "02",
      title: "Jede Buchung nachvollziehbar machen.",
      description:
        "Mein Loyalty-Service protokolliert jede Änderung des Punktestands und macht Gutschriften und Einlösungen nachvollziehbar.",
    },
    {
      id: "03",
      title: "Für den Produktivbetrieb entwickeln.",
      description:
        "Die Arbeit mit großen WooCommerce-Katalogen hat mich gelehrt, Abfragekosten, Caching und Performance bereits vor dem Launch zu berücksichtigen.",
    },
  ],
  systems: [
    {
      id: "nutrition",
      index: "01",
      name: "Ernährungsplattform",
      tabLabel: "Ernährungsplattform",
      description:
        "Mobile App, Backend-API mit JWT-Verifizierung und Content-Management.",
      nodes: [
        {
          id: "mobile",
          title: "Mobile App",
          stack: "React Native / Expo",
        },
        {
          id: "admin",
          title: "Admin-Dashboard",
          stack: "React / Vite",
        },
        {
          id: "api",
          title: "Anwendungs-API",
          stack: "Node.js / Express",
        },
        {
          id: "database",
          title: "Datenebene",
          stack: "Supabase / PostgreSQL",
        },
        {
          id: "auth",
          title: "Authentifizierung",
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
          label: "API-Status",
          url: "https://api.zencodelab.dev/health",
        },
        {
          label: "Admin-Dashboard",
          url: "https://admin.zencodelab.dev",
        },
        {
          label: "Quellcode",
          url: "https://github.com/MajaMica/nutrition-app",
        },
      ],
    },
    {
      id: "loyalty",
      index: "02",
      name: "Unabhängiger Loyalty-Service",
      tabLabel: "Loyalty-Service",
      description:
        "Entkoppelte Commerce-Logik und nachvollziehbare Transaktionen.",
      nodes: [
        {
          id: "mobile",
          title: "WooCommerce",
          stack: "Bestellung abgeschlossen",
        },
        {
          id: "admin",
          title: "WooCommerce",
          stack: "Gutscheinabgleich",
        },
        {
          id: "api",
          title: "Loyalty-Service",
          stack: "Node.js / TypeScript",
        },
        {
          id: "database",
          title: "Transaktionshistorie",
          stack: "Prisma / PostgreSQL",
        },
        {
          id: "auth",
          title: "Prämienlogik",
          stack: "Punkte / Gutscheinregeln",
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
          label: "Speichern",
          x: 195,
          y: 238,
        },
        {
          path: "M300 220 V245 H450 V280",
          label: "Berechnen",
          x: 430,
          y: 238,
        },
      ],
      links: [],
    },
  ],
};
