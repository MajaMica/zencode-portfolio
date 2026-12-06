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

export type ProjectStatus =
  | "Live"
  | "Deployed for testing"
  | "Awaiting approval"
  | "Source available"
  | "Beta"
  | "Production experience"
  | "Anonymized case";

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

function image(
  folder: string,
  file: string,
  label: string,
): ProjectMedia {
  return {
    src: `/images/projects/${folder}/${file}.webp`,
    label,
    type: "image",
  };
}

function gallery(
  folder: string,
  prefix: string,
  count: number,
  label: string,
): ProjectMedia[] {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");

    return image(
      folder,
      `${prefix}-${number}`,
      `${label} / ${number}`,
    );
  });
}

function video(file: string, label: string): ProjectMedia {
  const base = `/images/projects/interactive-web/${file}`;

  return {
    src: `${base}.mp4`,
    poster: `${base}.webp`,
    label,
    type: "video",
  };
}

function audit(url: string) {
  return {
    label: "Run performance audit",
    url: `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}`,
  };
}

export const projects: Project[] = [
  {
    id: "nemanja-chef",
    category: "Cinematic Websites",
    name: "Nemanja Chef",
    status: "Live",
    headline: "1,344 frames. Mobile LCP of 1.0s.",
    description:
      "A cinematic website for a private chef in Abu Dhabi. The story unfolds through scroll-driven chapters, with separate image sequences composed for desktop and mobile. Built on a custom WordPress theme without a page builder, for the same chef featured in the Nutrition Platform project.",
    engineering:
      "Across the desktop and mobile sequences, 1,344 frames are managed by a custom Canvas renderer with adaptive frame loading, directional caching and damped playback interpolation. GSAP ScrollTrigger and Lenis coordinate chapters and transitions. Responsive WebP assets, dynamic imports and visibility-aware mobile rendering help control loading and rendering costs.",
    layout: "gallery",
    media: [
      image("nemanja-chef", "cover", "Website overview"),
      ...gallery("nemanja-chef", "showcase", 4, "Website"),
      image(
        "nemanja-chef",
        "lighthouse-desktop",
        "Desktop Lighthouse",
      ),
      image(
        "nemanja-chef",
        "lighthouse-mobile",
        "Mobile Lighthouse",
      ),
    ],
    technologies: [
      "WordPress",
      "Roots Sage",
      "Blade",
      "Tailwind CSS",
      "Vite",
      "Canvas API",
      "GSAP",
      "Lenis",
      "Polylang",
    ],
    metrics: [
      { value: "100", label: "Desktop performance" },
      { value: "97", label: "Mobile performance" },
      { value: "0.3s", label: "Desktop LCP" },
      { value: "1.0s", label: "Mobile LCP" },
      { value: "40ms", label: "Desktop TBT" },
      { value: "180ms", label: "Mobile TBT" },
    ],
    evidence:
      "Lighthouse: 100 desktop / 97 mobile. Lab tests, 28 November 2026. Results vary with device and network.",
    links: [
      {
        label: "Live website",
        url: "https://nemanjachef.com",
      },
      {
        label: "Source code",
        url: "https://github.com/MajaMica/nutrition-site",
      },
      audit("https://nemanjachef.com"),
    ],
  },
  {
    id: "zencache",
    category: "Performance Engineering",
    name: "ZenCache",
    status: "Source available",
    headline: "A full-page cache for WordPress. Plain PHP, no external dependencies.",
    description:
      "I developed ZenCache after deploying nemanjachef.com, where uncached TTFB averaged around 1.2 seconds in an initial benchmark. I wanted a caching layer I could understand, maintain and extend myself. ZenCache is a filesystem-based full-page cache that runs as a WordPress advanced-cache drop-in, serving cached HTML before the full WordPress bootstrap. It supports cookie-based cache variants, generation-based invalidation and protection against storing responses rendered under an outdated generation. The original implementation is running in production. The standalone version is an open-source project in early development.",
    engineering: [
      {
        title: "Request path",
        text: "Storage is validated before caching begins. Requests are checked against configured host, path, method, HTTPS and cookie policies. A persistent circuit breaker can suspend cache operation. Only eligible requests enter the cache lifecycle.",
      },
      {
        title: "Cache identity",
        text: "Cache identities include the engine version, active generation, scheme, host, request path and hashed cookie identity. Configured cookie variants, such as language, produce distinct cache entries.",
      },
      {
        title: "Locking and storage",
        text: "On a cache miss, the engine attempts to acquire one of 64 striped lock slots. This bounds the number of lock files at the cost of possible contention between unrelated entries. If the lock cannot be acquired, the request may continue through WordPress without caching. After rendering, the response is validated and the generation is checked again. Responses that fail either check are served but not stored. Cache records are written to temporary files and persisted through atomic replacement.",
      },
      {
        title: "Invalidation",
        text: "When content changes, the coordinator suspends cache operation, advances the generation and resumes caching after successful completion. Failed invalidation triggers recovery procedures, including generation revocation where possible. Invalidation is not transactionally consistent with the WordPress database, so requests already in progress may complete using earlier application state.",
      },
      {
        title: "Scope",
        text: "Server-Timing diagnostics, a CLI cleanup utility, native PHP tests and GitHub Actions support development and validation. The engine targets single-server deployments using local filesystem storage. Distributed cache coordination is outside its current scope.",
      },
    ],
    layout: "flow",
    media: [],
    technologies: [
      "PHP 8.3 / 8.4",
      "HTTP",
      "Filesystem",
      "Concurrency",
      "WordPress",
      "Bash",
      "CLI",
      "GitHub Actions",
    ],
    metrics: [
      { value: "−68%", label: "Original production TTFB" },
      { value: "−52.7%", label: "Original total request time" },
      { value: "33.09 ms", label: "Original local HIT TTFB" },
      { value: "0.932 ms", label: "Original internal execution" },
      { value: "456", label: "Standalone passing assertions" },
      { value: "12", label: "Standalone unit test suites" },
      { value: "7/7", label: "Standalone HTTP scenarios" },
      { value: "5/5", label: "Standalone inter-process checks" },
    ],
    evidence:
      "The original implementation was deployed on December 2, 2026. Mean production TTFB decreased from 1,211 ms across five uncached requests to 388 ms across four cache hits. Measurements used cURL over HTTPS with the same language cookie and include network latency. Five local DDEV cache hits recorded a mean TTFB of 33.09 ms and mean internal execution of 0.932 ms. Standalone v0.1.0 has not been deployed to production. Automated validation passes on PHP 8.3 and 8.4. These limited benchmarks do not establish sustained throughput or scalability. Full WordPress integration validation and independent security auditing remain outstanding.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/MajaMica/ZenCache",
      },
      {
        label: "Live implementation",
        url: "https://nemanjachef.com/",
      },
      {
        label: "Application source",
        url: "https://github.com/MajaMica/nutrition-site",
      },
    ],
  },
  {
    id: "loyalty-system",
    category: "Backend Services",
    name: "Loyalty & Rewards Engine",
    status: "Deployed for testing",
    headline: "A loyalty system that can explain itself.",
    description:
      "I first built this loyalty system within WordPress for a client's online store, where customers earned and redeemed points through real purchases. I later extracted the reward logic into an independent service designed around traceable balance changes and a dedicated transaction history.",
    engineering:
      "WooCommerce reports completed orders through webhooks. The service owns the reward logic and records balance changes in PostgreSQL through Prisma. Coupons are created through the WooCommerce REST API.",
    layout: "flow",
    media: [],
    technologies: [
      "Node.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "React",
      "WooCommerce REST API",
      "Webhooks",
    ],
    evidence:
      "Original implementation used in production. Independent service and initial admin interface deployed for testing. Not currently in commercial use.",
    links: [
      { label: "Backend source", url: "https://github.com/MajaMica/loyalty-api-node" },
      { label: "Frontend source", url: "https://github.com/MajaMica/loyalty-frontend" },
    ],
  },
  {
    id: "nutrition-app",
    category: "Mobile Applications",
    name: "Nutrition Platform",
    status: "Awaiting approval",
    headline: "Three applications. One developer.",
    description:
      "A nutrition platform in Serbian and English for a private chef and fitness coach in Abu Dhabi. Personalized onboarding calculates calorie and macro targets, while recipe suggestions account for dietary preferences and allergies. The platform includes three membership tiers with different levels of access to content and features.",
    engineering:
      "I developed the React Native mobile application, Express API and React administration dashboard. Supabase handles authentication, the backend verifies JWTs, and Prisma connects the application to PostgreSQL. The system includes tier-based membership access, screenshot restrictions to protect content, and centralized recipe and nutritional content management.",
    layout: "phones",
    media: gallery(
      "nutrition-app",
      "screen",
      4,
      "Application screen",
    ),
    technologies: [
      "React Native",
      "Expo",
      "React",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Supabase Auth",
    ],
    evidence:
      "Backend and administration dashboard live. Android application awaiting Google Play approval.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/MajaMica/nutrition-app",
      },
      {
        label: "API health",
        url: "https://api.zencodelab.dev/health",
      },
      {
        label: "Admin dashboard",
        url: "https://admin.zencodelab.dev",
      },
    ],
  },
  {
    id: "commerce",
    category: "E-Commerce Engineering",
    name: "Custom Commerce Systems & Integrations",
    status: "Production experience",
    headline: "3,000+ products. New domain. Zero downtime.",
    description:
      "I led development across approximately ten WooCommerce stores with 5,000 to 6,000 products each, alongside other commerce engagements. My work included custom pricing, checkout logic, catalog migrations and integrations with external sales partners. One of these commercial integrations has since evolved into an independent open-source XML feed engine.",
    engineering: [
      {
        title: "Commerce systems",
        text: "Quantity-based pricing, conditional discounts, express delivery options, shipping incentives, product recommendations and loyalty redemption. Custom business logic extends WooCommerce beyond its standard purchasing flows.",
      },
      {
        title: "Migration and performance",
        text: "Database optimization and caching reduced page load times in furniture retail. I also led the main store migration from onlinenamestaj.rs to huluvulu.rs without downtime.",
      },
      {
        title: "WooCommerce XML Feed",
        text: "I extracted and modernized my original commercial XML integration into an independent open-source project. The engine uses batch-based product processing, configurable mapping, exact decimal arithmetic, incremental XML serialization, streaming validation and atomic file publication.",
      },
      {
        title: "Execution and reliability",
        text: "Action Scheduler handles background generation and event-driven refresh. Exclusive locking prevents overlapping generation, while the HTTP endpoint serves the last published document independently. Runtime cache management limits memory growth during large catalog exports. The current architecture targets single-server deployments with local filesystem storage.",
      },
    ],
    layout: "mosaic",
    media: [
      ...gallery("smart-cart", "feature", 3, "Commerce feature"),
      ...gallery("smart-cart", "showcase", 3, "Commerce showcase"),
    ],
    technologies: [
      "PHP",
      "WooCommerce",
      "WordPress",
      "JavaScript",
      "MySQL",
      "XMLWriter",
      "XMLReader",
      "Action Scheduler",
      "REST API",
    ],
    metrics: [
      { value: "3,000+", label: "Migrated products" },
      { value: "0", label: "Migration downtime" },
      { value: "30,000+", label: "Product images in a store" },
      { value: "−40%", label: "Historical page load time" },
      { value: "−98.92%", label: "Feed additional PHP memory" },
      { value: "10,000", label: "Feed benchmark products" },
      { value: "496", label: "Feed passing tests" },
      { value: "Level 10", label: "Feed PHPStan analysis" },
    ],
    evidence:
      "Historical production results include the migration of 3,000+ products without downtime and approximately 40% faster page loading during the same client engagement. The image count is a separate historical catalog metric. In local WooCommerce benchmarks, XML Feed v2 reduced additional PHP memory from 225.11 MiB to 2.44 MiB for 10,000 products, with identical XML output in the controlled comparison. Version 2.0.0 is publicly released but has not yet been deployed to production.",
    links: [
      {
        label: "XML Feed source code",
        url: "https://github.com/MajaMica/woocommerce-xml-feed",
      },
      {
        label: "Benchmarks",
        url: "https://github.com/MajaMica/woocommerce-xml-feed/blob/main/docs/BENCHMARKS.md",
      },
      {
        label: "Release v2.0.0",
        url: "https://github.com/MajaMica/woocommerce-xml-feed/releases/tag/v2.0.0",
      },
    ],
  },
  {
    id: "bagdala-travel",
    category: "WordPress Architecture",
    name: "Bagdala Travel & Lipovačka Oaza",
    status: "Live",
    headline: "WordPress without a page builder.",
    description:
      "Bagdala Travel has a custom reservation system. Lipovačka Oaza connects to an external booking system through its API. Both websites use custom Roots Sage themes.",
    engineering:
      "Roots Sage, Blade, Tailwind CSS and Vite provide control over theme architecture, frontend assets and rendering. External API integrations connect websites with operational business systems. Custom templates and a controlled asset pipeline support performance without relying on a page builder.",
    layout: "gallery",
    media: [
      image(
        "bagdala-travel",
        "reservation",
        "Reservation system",
      ),
      image(
        "bagdala-travel",
        "lighthouse-desktop",
        "Desktop Lighthouse",
      ),
      image(
        "bagdala-travel",
        "lighthouse-mobile",
        "Mobile Lighthouse",
      ),
    ],
    technologies: [
      "Roots Sage",
      "Acorn",
      "Blade",
      "PHP",
      "WordPress",
      "Tailwind CSS",
      "Vite",
      "API Integration",
    ],
    evidence:
      "Both websites are live. Performance can be independently checked using the linked PageSpeed audits.",
    links: [
      {
        label: "Bagdala Travel",
        url: "https://bagdalatravel.rs",
      },
      {
        ...audit("https://bagdalatravel.rs"),
        label: "Bagdala performance audit",
      },
      {
        label: "Lipovačka Oaza",
        url: "https://lipovackaoaza.com/",
      },
      {
        ...audit("https://lipovackaoaza.com/"),
        label: "Oaza performance audit",
      },
    ],
  },
  {
    id: "security",
    category: "Security & Recovery",
    name: "Legacy & Production Systems",
    status: "Anonymized case",
    headline: "Working with systems I didn't build.",
    description:
      "Taking over existing production systems, investigating application failures and recovering compromised WordPress installations. Previous recovery work includes investigation of suspected SEO spam and suspicious PHP scripts.",
    engineering:
      "Investigating suspicious PHP scripts and unexpected eval() calls within existing codebases. Recovery work focuses on identifying malicious modifications, restoring application integrity and minimizing disruption to business operations.",
    layout: "gallery",
    media: [
      image(
        "security",
        "security-01",
        "Security and maintenance",
      ),
    ],
    technologies: [
      "PHP",
      "WordPress",
      "WooCommerce",
      "MySQL",
      "Linux",
    ],
    evidence:
      "Anonymized recovery case. Separately, agency work included stabilization of 5+ legacy codebases and an approximately 30% reduction in recurring production issues, as recorded in my CV.",
    links: [],
  },
  {
    id: "ai-integration",
    category: "AI Integration",
    name: "Knowledge-Based Assistant",
    status: "Source available",
    headline: "Knowledge first. AI when needed.",
    description:
      "Originally developed for a client in the 3D signage industry. Frequently asked questions are answered through a local knowledge base, reducing unnecessary API requests and costs.",
    engineering:
      "A similarity algorithm compares incoming questions with the local knowledge base using a 35% threshold. Unmatched requests fall back to GPT-4o-mini with an industry-specific system prompt.",
    layout: "flow",
    media: [],
    technologies: [
      "JavaScript",
      "REST API",
      "OpenAI API",
    ],
    evidence:
      "Public source code on GitHub; no public demo linked.",
    links: [
      { label: "Source code", url: "https://github.com/MajaMica/ai-chat-widget" },
    ],
  },
  {
    id: "interactive-applications",
    category: "Interactive Applications",
    name: "Sound Editor & Music Banner",
    status: "Beta",
    headline: "Turning a recording into a design.",
    description:
      "An interactive waveform editor that transforms uploaded or recorded audio into personalized visual designs that can be ordered through WooCommerce, alongside a separate animated music banner experiment.",
    engineering:
      "WaveSurfer.js handles waveform visualization and playback. The editor supports design presets, customizable waveforms, text overlays and PNG export. WooCommerce integration connects personalized designs to dynamic pricing, cart data and order metadata.",
    layout: "video",
    media: [
      video("sound-editor", "Sound Editor demonstration"),
      video("music-banner", "Interactive Music Banner"),
    ],
    technologies: [
      "JavaScript",
      "WaveSurfer.js",
      "Canvas API",
      "html2canvas",
      "PHP",
      "WooCommerce",
    ],
    evidence:
      "Sound Editor is a functional beta with public source code. The original client project was discontinued.",
    links: [
      {
        label: "Sound Editor source",
        url: "https://github.com/MajaMica/sound-editor",
      },
    ],
  },
];