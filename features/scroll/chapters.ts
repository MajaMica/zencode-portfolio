export const CHAPTERS = [
  { id: "identity", name: "Identity", path: "~/identity" },
  { id: "experience", name: "Experience", path: "~/experience" },
  { id: "expertise", name: "Expertise", path: "~/stack" },
  { id: "architecture", name: "Architecture", path: "~/architecture" },
  { id: "applications", name: "Applications", path: "~/cases" },
  { id: "experiments", name: "Experiments", path: "~/lab" },
  { id: "contact", name: "Contact", path: "~/contact" },
] as const;

export const CHAPTER_COUNT = CHAPTERS.length;