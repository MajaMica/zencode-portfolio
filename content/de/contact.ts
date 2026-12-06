import type { ContactDictionary } from "@/content/types";

export const contact: ContactDictionary = {
  ariaLabel: "Kontakt",
  role: "Senior Full-Stack-Entwicklerin",
  heading: "Das nächste Kapitel.",
  accent: "Deutschland.",
  description:
    "Offen für neue berufliche Herausforderungen in der Full-Stack-Entwicklung. Mein besonderes Interesse gilt Backend-Systemen, Anwendungsarchitektur und langfristiger Produktentwicklung.",
  availability: [
    "Derzeit in Serbien",
    "Umzug nach Deutschland geplant",
    "Offen für neue Perspektiven",
  ],
  emailLabel: "E-Mail",
  hintBefore: "Interaktives Terminal. Mit",
  hintAfter: "alle Befehle anzeigen.",
  outputLabel: "Befehlsausgabe",
  enterLabel: "Ausführen",
  sendEmail: "E-Mail senden",
  openLinkedin: "LinkedIn-Profil öffnen",
  unknownCommand: "Unbekannter Befehl",
  helpMessage: "Mit help alle verfügbaren Befehle anzeigen.",
  whoami: [
    "Selbstständige Entwicklerin seit 2019.",
    "Sieben Jahre Erfahrung in der Softwareentwicklung.",
  ],
  stack: [
    "Backend: Node.js, TypeScript, PHP",
    "Frontend: React, Next.js",
    "Mobile: React Native, Expo",
    "Datenbanken: PostgreSQL, MySQL, Prisma",
    "E-Commerce: WordPress, WooCommerce",
    "Umgebung: Linux, Git, Docker",
  ],
  availabilityOutput: [
    "Derzeit in Serbien.",
    "Geplanter Umzug nach Deutschland.",
    "Offen für Positionen in der Full-Stack-Entwicklung.",
    "Besonderes Interesse an Backend-Systemen und Anwendungsarchitektur.",
  ],
  commands: [
    { name: "help", description: "Verfügbare Befehle anzeigen" },
    { name: "whoami", description: "Entwicklerprofil" },
    { name: "stack", description: "Technische Kompetenzen" },
    { name: "availability", description: "Berufliche Perspektiven" },
    { name: "contact", description: "Kontaktdaten" },
    { name: "github", description: "GitHub-Profil" },
    { name: "linkedin", description: "LinkedIn-Profil" },
    { name: "clear", description: "Befehlsverlauf löschen" },
  ],
};
