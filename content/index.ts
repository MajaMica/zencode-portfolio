import "server-only";

import type { Locale } from "@/content/types";

const dictionaries = {
  en: async () => ({
    hero: (await import("./en/hero")).hero,
    navigation: (await import("./en/navigation")).navigation,
    terminal: (await import("./en/terminal")).terminal,
    contact: (await import("./en/contact")).contact,
    experience: (await import("./en/experience")).experience,
    expertise: (await import("./en/expertise")).expertise,
    architecture: (await import("./en/architecture")).architecture,
    projects: (await import("./en/projects")).projects,
    projectsUI: (await import("./en/projects-ui")).projectsUI,
    projectDiagrams: (await import("./en/project-diagrams")).projectDiagrams,
    references: (await import("./en/references")).referencesContent,
  }),
  de: async () => ({
    hero: (await import("./de/hero")).hero,
    navigation: (await import("./de/navigation")).navigation,
    terminal: (await import("./de/terminal")).terminal,
    contact: (await import("./de/contact")).contact,
    experience: (await import("./de/experience")).experience,
    expertise: (await import("./de/expertise")).expertise,
    architecture: (await import("./de/architecture")).architecture,
    projects: (await import("./de/projects")).projects,
    projectsUI: (await import("./de/projects-ui")).projectsUI,
    projectDiagrams: (await import("./de/project-diagrams")).projectDiagrams,
    references: (await import("./de/references")).referencesContent,
  }),
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}
