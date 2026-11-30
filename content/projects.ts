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
  engineering: string;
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
      audit("https://nemanjachef.com"),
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
      "Lead development across approximately ten WooCommerce stores with 5,000 to 6,000 products each, alongside other commerce engagements. Custom pricing, checkout logic and XML feeds connect purchasing flows with external sales partners.",
    engineering:
      "Quantity-based pricing, conditional discounts, express delivery options, shipping incentives, product recommendations and loyalty redemption. XML product feeds connect stores with external sales platforms. Database optimization and caching reduced page load times in furniture retail. I also led the main store migration from onlinenamestaj.rs to huluvulu.rs without downtime.",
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
      "XML",
      "REST API",
    ],
    metrics: [
      { value: "3,000+", label: "Migrated products" },
      { value: "0", label: "Migration downtime" },
      { value: "30,000+", label: "Product images in a store" },
      { value: "−40%", label: "Page load time" },
    ],
    evidence:
      "Historical results: 3,000+ products migrated without downtime for a furniture retailer; approximately 40% faster page loading during the same client engagement. The image count is a separate historical catalog metric.",
    links: [
      { label: "HuluVulu", url: "https://huluvulu.rs" },
      audit("https://huluvulu.rs"),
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