export type Locale = "en" | "de";

export type HeroContent = {
  eyebrow: string;
  statement: string;
  statementAccent: string;
  introduction: string;
  meta: {
    label: string;
    value: string;
  }[];
  scrollCue: string;
};

export type ChapterId =
  (typeof import("@/features/scroll/chapters").CHAPTERS)[number]["id"];

export type NavigationContent = {
  ariaLabel: string;
  index: string;
  projects: string;
  contact: string;
  portfolioIndex: string;
  chaptersLabel: string;
  location: string;
  languageLabel: string;
  chapters: Record<ChapterId, string>;
};

export type TerminalSection = {
  command: string;
  lines: string[];
};

export type TerminalContent = {
  sections: TerminalSection[];
};

export type TerminalDictionary = {
  content: Record<string, TerminalContent>;
  ariaLabel: string;
  commandLabel: string;
  placeholder: string;
  interactive: string;
  live: string;
};

export type ContactCommand =
  | "help"
  | "whoami"
  | "stack"
  | "availability"
  | "contact"
  | "github"
  | "linkedin"
  | "clear";

export type ContactDictionary = {
  ariaLabel: string;
  role: string;
  heading: string;
  accent: string;
  description: string;
  availability: string[];
  emailLabel: string;
  hintBefore: string;
  hintAfter: string;
  outputLabel: string;
  enterLabel: string;
  sendEmail: string;
  openLinkedin: string;
  unknownCommand: string;
  helpMessage: string;
  whoami: string[];
  stack: string[];
  availabilityOutput: string[];
  commands: {
    name: ContactCommand;
    description: string;
  }[];
};

export type ExperienceContent = {
  eyebrow: string;
  heading: string;
  accent: string;
  introduction: string;
  sections: {
    id: string;
    title: string;
    accent?: string;
    description: string;
  }[];
};

export type ExpertiseContent = {
  eyebrow: string;
  heading: string;
  accent: string;
  introduction: string;
  navigationLabel: string;
  swipeLabel: string;
  areas: {
    id: string;
    label: string;
    title: string;
    description: string;
    technologies: string[];
  }[];
  learning: {
    label: string;
    technologies: string[];
  };
};

export type ArchitectureContent = {
  eyebrow: string;
  heading: string;
  accent: string;
  introduction: string;
  overviewLabel: string;
  navigationLabel: string;
  principles: {
    id: string;
    title: string;
    description: string;
  }[];
  systems: {
    id: string;
    index: string;
    name: string;
    tabLabel: string;
    description: string;
    nodes: {
      id: string;
      title: string;
      stack: string;
    }[];
    connections: {
      path: string;
      label: string;
      x: number;
      y: number;
    }[];
    links: {
      label: string;
      url: string;
    }[];
  }[];
};

export type ProjectMedia = {
  src: string;
  label: string;
  type: "image" | "video";
  poster?: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectStatus = string;

export type Project = {
  id: string;
  category: string;
  name: string;
  status: ProjectStatus;
  headline: string;
  description: string;
  engineering: string | { title: string; text: string }[];
  technologies: string[];
  layout: "gallery" | "phones" | "mosaic" | "flow" | "video";
  media: ProjectMedia[];
  metrics?: ProjectMetric[];
  evidence?: string;
  links: { label: string; url: string }[];
};

export type ProjectsUI = {
  eyebrow: string;
  heading: string;
  accent: string;
  introduction: string;
  previousProject: string;
  nextProject: string;
  selectProject: string;
  expand: string;
  screenshots: string;
  clickToExpand: string;
  previousMedia: string;
  nextMedia: string;
  prev: string;
  previous: string;
  next: string;
  video: string;
  information: string;
  overview: string;
  engineering: string;
  results: string;
  imagePreview: string;
  close: string;
};

export type ProjectDiagrams = {
  loyaltyAria: string;
  couponSync: string;
  commerceEvents: string;
  loyaltyService: string;
  transactionHistory: string;
  assistantAria: string;
  query: string;
  match: string;
  fallback: string;
  userRequest: string;
  chatInterface: string;
  knowledgeBase: string;
  localRetrieval: string;
  localResponse: string;
  existingInformation: string;
  generatedResponse: string;
  request: string;
  eligibility: string;
  breaker: string;
  cacheEnabled: string;
  lookup: string;
  generation: string;
  cachedResponse: string;
  skipsWordPress: string;
  entryLock: string;
  slots: string;
  renderPage: string;
  validate: string;
  verify: string;
  sameGeneration: string;
  store: string;
  atomicWrite: string;
  desktopNote1: string;
  desktopNote2: string;
  mobileNote1: string;
  mobileNote2: string;
  mobileNote3: string;
  mobileNote4: string;
  cacheTitle: string;
  cacheDescription: string;
};

export type Reference = {
  name: string;
  person: string;
  position: string;
  role: string;
  period: string;
  document: string;
  quote: string;
};

export type CompanyLogo = {
  number: number;
  name: string;
  dark?: boolean;
  src: string;
};

export type ReferencesUI = {
  eyebrow: string;
  heading: string;
  accent: string;
  intro: string;
  description: string;
  quotationLabel: string;
  signedReference: string;
  originalRecommendation: string;
  previous: string;
  next: string;
  documentsLabel: string;
  documentsHeading: string;
  documentsDescription: string;
  signedPdf: string;
  pdfNote: string;
  companiesLabel: string;
  period: string;
  openPdfBefore: string;
  openPdfAfter: string;
};

export type ReferencesContent = {
  ui: ReferencesUI;
  references: Reference[];
  companyLogos: CompanyLogo[];
};
