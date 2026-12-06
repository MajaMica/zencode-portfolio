import type { ContactDictionary } from "@/content/types";

export const contact: ContactDictionary = {
  ariaLabel: "Contact",
  role: "Full-Stack Developer",
  heading: "The next chapter.",
  accent: "Germany.",
  description:
    "Open to full-stack engineering opportunities, with a particular interest in backend systems, application architecture and long-term product development.",
  availability: [
    "Based in Serbia",
    "Relocating to Germany",
    "Open to opportunities",
  ],
  emailLabel: "Email",
  hintBefore: "Interactive terminal. Type",
  hintAfter: "to explore.",
  outputLabel: "Command output",
  enterLabel: "Enter",
  sendEmail: "Send email",
  openLinkedin: "Open LinkedIn profile",
  unknownCommand: "Unknown command",
  helpMessage: "Type help to list available commands.",
  whoami: [
    "Independent developer since 2019.",
    "Seven years of production experience.",
  ],
  stack: [
    "Backend: Node.js, TypeScript, PHP",
    "Frontend: React, Next.js",
    "Mobile: React Native, Expo",
    "Data: PostgreSQL, MySQL, Prisma",
    "Commerce: WordPress, WooCommerce",
    "Environment: Linux, Git, Docker",
  ],
  availabilityOutput: [
    "Based in Serbia.",
    "Relocating to Germany.",
    "Open to full-stack engineering roles.",
    "Particular interest in backend systems and application architecture.",
  ],
  commands: [
    { name: "help", description: "List available commands" },
    { name: "whoami", description: "Developer profile" },
    { name: "stack", description: "Technical background" },
    { name: "availability", description: "Career opportunities" },
    { name: "contact", description: "Contact information" },
    { name: "github", description: "GitHub profile" },
    { name: "linkedin", description: "LinkedIn profile" },
    { name: "clear", description: "Clear command history" },
  ],
};
