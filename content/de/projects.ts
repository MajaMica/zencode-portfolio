import type { Project, ProjectMedia } from "@/content/types";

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
    label: "Performance prüfen",
    url: `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}`,
  };
}

export const projects: Project[] = [
  {
    id: "nemanja-chef",
    category: "Cinematic Websites",
    name: "Nemanja Chef",
    status: "Live",
    headline: "1.344 Frames. Mobiler LCP von 1,0 s.",
    description:
      "Eine cinematic Website für einen Privatkoch in Abu Dhabi. Die Geschichte entfaltet sich in scrollbasierten Kapiteln mit separaten Bildsequenzen für Desktop und Mobilgeräte. Entwickelt mit einem individuellen WordPress-Theme ohne Page Builder, für denselben Koch wie im Projekt Nutrition Platform.",
    engineering:
      "Ein eigener Canvas-Renderer verwaltet insgesamt 1.344 Frames für Desktop und Mobilgeräte. Adaptives Frame-Loading, richtungsabhängiges Caching und gedämpfte Interpolation steuern die Wiedergabe. GSAP ScrollTrigger und Lenis koordinieren Kapitel und Übergänge. Responsive WebP-Dateien, dynamische Imports und sichtbarkeitsabhängiges Rendering auf Mobilgeräten begrenzen den Lade- und Renderingaufwand.",
    layout: "gallery",
    media: [
      image("nemanja-chef", "cover", "Website-Übersicht"),
      ...gallery("nemanja-chef", "showcase", 4, "Website"),
      image(
        "nemanja-chef",
        "lighthouse-desktop",
        "Lighthouse Desktop",
      ),
      image(
        "nemanja-chef",
        "lighthouse-mobile",
        "Lighthouse Mobil",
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
      { value: "100", label: "Desktop-Performance" },
      { value: "97", label: "Mobile Performance" },
      { value: "0.3s", label: "Desktop LCP" },
      { value: "1.0s", label: "Mobiler LCP" },
      { value: "40ms", label: "Desktop TBT" },
      { value: "180ms", label: "Mobiler TBT" },
    ],
    evidence:
      "Lighthouse: 100 Desktop / 97 Mobil. Labortests vom 28. November 2026. Die Ergebnisse variieren je nach Gerät und Netzwerk.",
    links: [
      {
        label: "Live-Website",
        url: "https://nemanjachef.com",
      },
      {
        label: "Quellcode",
        url: "https://github.com/MajaMica/nutrition-site",
      },
      audit("https://nemanjachef.com"),
    ],
  },
  {
    id: "zencache",
    category: "Performance Engineering",
    name: "ZenCache",
    status: "Quellcode verfügbar",
    headline: "Ein Full-Page-Cache für WordPress. Reines PHP, keine externen Abhängigkeiten.",
    description:
      "Ich entwickelte ZenCache nach dem Deployment von nemanjachef.com. Ein erster Benchmark ergab ohne Cache eine durchschnittliche TTFB von rund 1,2 Sekunden. Mein Ziel war eine Cache-Schicht, die ich selbst verstehen, warten und erweitern kann. ZenCache ist ein dateisystembasierter Full-Page-Cache, der als WordPress-advanced-cache-Drop-in bereits vor dem vollständigen WordPress-Bootstrap zwischengespeichertes HTML ausliefert. Er unterstützt cookiebasierte Cache-Varianten, generationsbasierte Invalidierung und verhindert das Speichern von Antworten, die unter einer veralteten Generation gerendert wurden. Die ursprüngliche Implementierung läuft produktiv. Die eigenständige Version ist ein Open-Source-Projekt in einer frühen Entwicklungsphase.",
    engineering: [
      {
        title: "Anfrageverarbeitung",
        text: "Vor Beginn des Cachings wird der Speicher validiert. Anfragen werden anhand konfigurierter Regeln für Host, Pfad, HTTP-Methode, HTTPS und Cookies geprüft. Ein persistenter Circuit Breaker kann den Cache-Betrieb aussetzen. Nur zulässige Anfragen durchlaufen den Cache-Lebenszyklus.",
      },
      {
        title: "Cache-Identität",
        text: "Die Cache-Identität umfasst Engine-Version, aktive Generation, Protokoll, Host, Anfragepfad und gehashte Cookie-Identität. Konfigurierte Cookie-Varianten, etwa für unterschiedliche Sprachen, erzeugen separate Cache-Einträge.",
      },
      {
        title: "Sperrmechanismen und Speicherung",
        text: "Bei einem Cache Miss versucht die Engine, einen von 64 Lock-Slots zu belegen. Dieses Lock-Striping begrenzt die Anzahl der Sperrdateien, kann jedoch zu Sperrkonflikten zwischen unabhängigen Einträgen führen. Ist keine Sperre verfügbar, kann die Anfrage ohne Caching über WordPress verarbeitet werden. Nach dem Rendering werden die Antwort validiert und die Generation erneut geprüft. Antworten, die eine dieser Prüfungen nicht bestehen, werden ausgeliefert, aber nicht gespeichert. Cache-Einträge werden zunächst in temporäre Dateien geschrieben und anschließend durch atomaren Dateiaustausch gespeichert.",
      },
      {
        title: "Invalidierung",
        text: "Bei Inhaltsänderungen setzt der Koordinator den Cache-Betrieb aus, erhöht die Generation und aktiviert den Cache nach erfolgreichem Abschluss erneut. Fehlgeschlagene Invalidierungen lösen Wiederherstellungsverfahren aus, einschließlich der Annullierung einer Generation, sofern möglich. Die Invalidierung ist nicht transaktional konsistent mit der WordPress-Datenbank. Bereits laufende Anfragen können daher noch mit einem früheren Anwendungszustand abgeschlossen werden.",
      },
      {
        title: "Einsatzbereich und Grenzen",
        text: "Server-Timing-Diagnostik, ein CLI-Bereinigungstool, native PHP-Tests und GitHub Actions unterstützen Entwicklung und Validierung. Die Engine ist für Single-Server-Deployments mit lokalem Dateisystem ausgelegt. Eine verteilte Cache-Koordination gehört derzeit nicht zum Funktionsumfang.",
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
      { value: "−68%", label: "Original: Produktiv-TTFB" },
      { value: "−52.7%", label: "Original: Anfragezeit" },
      { value: "33.09 ms", label: "Original: lokale HIT-TTFB" },
      { value: "0.932 ms", label: "Original: interne Laufzeit" },
      { value: "456", label: "Standalone: erfolgreiche Assertions" },
      { value: "12", label: "Standalone: Unit-Test-Suites" },
      { value: "7/7", label: "Standalone: HTTP-Szenarien" },
      { value: "5/5", label: "Standalone: Interprozess-Tests" },
    ],
    evidence:
      "Die ursprüngliche Implementierung wurde am 2. Dezember 2026 produktiv eingesetzt. Die durchschnittliche TTFB sank von 1.211 ms bei fünf Anfragen ohne Cache auf 388 ms bei vier Cache Hits. Die Messungen erfolgten mit cURL über HTTPS und identischem Sprach-Cookie, einschließlich Netzwerklatenz. Fünf lokale DDEV Cache Hits ergaben eine mittlere TTFB von 33,09 ms und eine mittlere interne Ausführungszeit von 0,932 ms. Die eigenständige Version v0.1.0 wurde noch nicht produktiv eingesetzt. Die automatisierten Prüfungen sind unter PHP 8.3 und 8.4 erfolgreich. Diese begrenzten Benchmarks erlauben keine Aussagen über dauerhaft erreichbaren Durchsatz oder Skalierbarkeit. Eine vollständige Validierung der WordPress-Integration und ein unabhängiges Sicherheitsaudit stehen noch aus.",
    links: [
      {
        label: "Quellcode",
        url: "https://github.com/MajaMica/ZenCache",
      },
      {
        label: "Produktive Implementierung",
        url: "https://nemanjachef.com/",
      },
      {
        label: "Anwendungsquellcode",
        url: "https://github.com/MajaMica/nutrition-site",
      },
    ],
  },
  {
    id: "loyalty-system",
    category: "Backend-Dienste",
    name: "Loyalty & Rewards Engine",
    status: "Im Testbetrieb",
    headline: "Ein Loyalty-System mit nachvollziehbaren Transaktionen.",
    description:
      "Dieses Loyalty-System entwickelte ich ursprünglich innerhalb von WordPress für den Onlineshop eines Kunden. Kunden sammelten und verwendeten Punkte bei realen Einkäufen. Später extrahierte ich die Prämienlogik in einen eigenständigen Dienst mit nachvollziehbaren Änderungen des Punktestands und einer separaten Transaktionshistorie.",
    engineering:
      "WooCommerce meldet abgeschlossene Bestellungen über Webhooks. Der Dienst verwaltet die Prämienlogik und protokolliert Änderungen des Punktestands über Prisma in PostgreSQL. Gutscheine werden über die WooCommerce REST API erstellt.",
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
      "Die ursprüngliche Implementierung wurde produktiv eingesetzt. Der eigenständige Dienst und eine erste Administrationsoberfläche befinden sich im Testbetrieb. Derzeit keine kommerzielle Nutzung.",
    links: [
      { label: "Backend-Quellcode", url: "https://github.com/MajaMica/loyalty-api-node" },
      { label: "Frontend-Quellcode", url: "https://github.com/MajaMica/loyalty-frontend" },
    ],
  },
  {
    id: "nutrition-app",
    category: "Mobile Anwendungen",
    name: "Nutrition Platform",
    status: "Freigabe ausstehend",
    headline: "Drei Anwendungen. Eine Entwicklerin.",
    description:
      "Eine Ernährungsplattform auf Serbisch und Englisch für einen Privatkoch und Fitnesscoach in Abu Dhabi. Ein personalisiertes Onboarding berechnet Kalorien- und Makronährstoffziele. Rezeptvorschläge berücksichtigen Ernährungspräferenzen und Allergien. Drei Mitgliedschaftsstufen bieten unterschiedlichen Zugriff auf Inhalte und Funktionen.",
    engineering:
      "Ich entwickelte die mobile React-Native-Anwendung, die Express-API und das React-Administrationsdashboard. Supabase übernimmt die Authentifizierung, das Backend prüft JWTs und Prisma verbindet die Anwendung mit PostgreSQL. Das System umfasst abgestufte Zugriffsrechte, Screenshot-Beschränkungen zum Schutz der Inhalte und eine zentrale Verwaltung von Rezepten und Ernährungsinformationen.",
    layout: "phones",
    media: gallery(
      "nutrition-app",
      "screen",
      4,
      "App-Ansicht",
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
      "Backend und Administrationsdashboard sind live. Die Android-Anwendung wartet auf die Freigabe durch Google Play.",
    links: [
      {
        label: "Quellcode",
        url: "https://github.com/MajaMica/nutrition-app",
      },
      {
        label: "API-Status",
        url: "https://api.zencodelab.dev/health",
      },
      {
        label: "Admin-Dashboard",
        url: "https://admin.zencodelab.dev",
      },
    ],
  },
  {
    id: "commerce",
    category: "E-Commerce Engineering",
    name: "Custom Commerce Systems & Integrations",
    status: "Produktionserfahrung",
    headline: "3.000+ Produkte. Neue Domain. Keine Ausfallzeit.",
    description:
      "Ich leitete die Entwicklung von rund zehn WooCommerce-Shops mit jeweils 5.000 bis 6.000 Produkten und arbeitete an weiteren E-Commerce-Projekten. Zu meinen Aufgaben gehörten individuelle Preisgestaltung, Checkout-Logik, Katalogmigrationen und Integrationen externer Vertriebspartner. Aus einer dieser kommerziellen Integrationen entstand inzwischen eine eigenständige Open-Source-Engine für XML-Feeds.",
    engineering: [
      {
        title: "Commerce-Systeme",
        text: "Mengenabhängige Preise, bedingte Rabatte, Expresslieferung, Versandvorteile, Produktempfehlungen und das Einlösen von Treuepunkten. Individuelle Geschäftslogik erweitert WooCommerce über seine standardmäßigen Kaufprozesse hinaus.",
      },
      {
        title: "Migration und Performance",
        text: "Datenbankoptimierung und Caching reduzierten die Ladezeiten im Möbelhandel. Zudem leitete ich die Migration des Hauptshops von onlinenamestaj.rs zu huluvulu.rs ohne Ausfallzeit.",
      },
      {
        title: "WooCommerce XML Feed",
        text: "Ich extrahierte und modernisierte meine ursprüngliche kommerzielle XML-Integration zu einem eigenständigen Open-Source-Projekt. Die Engine nutzt stapelweise Produktverarbeitung, konfigurierbares Mapping, exakte Dezimalarithmetik, inkrementelle XML-Serialisierung, Streaming-Validierung und atomare Dateiveröffentlichung.",
      },
      {
        title: "Ausführung und Zuverlässigkeit",
        text: "Action Scheduler übernimmt die Hintergrundgenerierung und ereignisgesteuerte Aktualisierung. Exklusive Sperren verhindern parallele Generierungsvorgänge. Der HTTP-Endpunkt liefert unabhängig davon das zuletzt veröffentlichte Dokument aus. Die Verwaltung des Laufzeit-Caches begrenzt den Speicherzuwachs bei großen Katalogexporten. Die aktuelle Architektur ist für Single-Server-Deployments mit lokalem Dateisystem ausgelegt.",
      },
    ],
    layout: "mosaic",
    media: [
      ...gallery("smart-cart", "feature", 3, "Commerce-Funktion"),
      ...gallery("smart-cart", "showcase", 3, "Commerce-Beispiel"),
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
      { value: "3,000+", label: "Migrierte Produkte" },
      { value: "0", label: "Ausfallzeit bei Migration" },
      { value: "30,000+", label: "Produktbilder in einem Shop" },
      { value: "−40%", label: "Historische Seitenladezeit" },
      { value: "−98.92%", label: "Feed: zusätzlicher PHP-Speicher" },
      { value: "10,000", label: "Feed: Benchmark-Produkte" },
      { value: "496", label: "Feed: erfolgreiche Tests" },
      { value: "Level 10", label: "Feed: PHPStan-Analyse" },
    ],
    evidence:
      "Historische Produktionsergebnisse umfassen die Migration von über 3.000 Produkten ohne Ausfallzeit und rund 40 % kürzere Seitenladezeiten im Rahmen desselben Kundenprojekts. Die Bildanzahl ist eine separate historische Katalogkennzahl. In lokalen WooCommerce-Benchmarks reduzierte XML Feed v2 den zusätzlichen PHP-Speicherbedarf für 10.000 Produkte von 225,11 MiB auf 2,44 MiB bei identischer XML-Ausgabe im kontrollierten Vergleich. Version 2.0.0 ist öffentlich verfügbar, wurde jedoch noch nicht produktiv eingesetzt.",
    links: [
      {
        label: "XML Feed – Quellcode",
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
    category: "WordPress-Architektur",
    name: "Bagdala Travel & Lipovačka Oaza",
    status: "Live",
    headline: "WordPress ohne Page Builder.",
    description:
      "Bagdala Travel verfügt über ein individuelles Reservierungssystem. Lipovačka Oaza ist per API an ein externes Buchungssystem angebunden. Beide Websites nutzen individuell entwickelte Roots-Sage-Themes.",
    engineering:
      "Roots Sage, Blade, Tailwind CSS und Vite ermöglichen die Kontrolle über Theme-Architektur, Frontend-Ressourcen und Rendering. Externe API-Integrationen verbinden die Websites mit operativen Geschäftssystemen. Individuelle Templates und eine kontrollierte Asset-Pipeline unterstützen die Performance ohne Abhängigkeit von einem Page Builder.",
    layout: "gallery",
    media: [
      image(
        "bagdala-travel",
        "reservation",
        "Reservierungssystem",
      ),
      image(
        "bagdala-travel",
        "lighthouse-desktop",
        "Lighthouse Desktop",
      ),
      image(
        "bagdala-travel",
        "lighthouse-mobile",
        "Lighthouse Mobil",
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
      "Beide Websites sind live. Die Performance lässt sich anhand der verlinkten PageSpeed-Tests unabhängig überprüfen.",
    links: [
      {
        label: "Bagdala Travel",
        url: "https://bagdalatravel.rs",
      },
      {
        ...audit("https://bagdalatravel.rs"),
        label: "Bagdala Performance-Test",
      },
      {
        label: "Lipovačka Oaza",
        url: "https://lipovackaoaza.com/",
      },
      {
        ...audit("https://lipovackaoaza.com/"),
        label: "Oaza Performance-Test",
      },
    ],
  },
  {
    id: "security",
    category: "Sicherheit & Wiederherstellung",
    name: "Legacy & Production Systems",
    status: "Anonymisierte Fallstudie",
    headline: "Arbeiten mit bestehenden Fremdsystemen.",
    description:
      "Übernahme bestehender Produktivsysteme, Untersuchung von Anwendungsfehlern und Wiederherstellung kompromittierter WordPress-Installationen. Frühere Wiederherstellungsarbeiten umfassten Untersuchungen zu vermutetem SEO-Spam und verdächtigen PHP-Skripten.",
    engineering:
      "Untersuchung verdächtiger PHP-Skripte und unerwarteter eval()-Aufrufe in bestehenden Codebasen. Im Mittelpunkt stehen die Identifizierung schädlicher Änderungen, die Wiederherstellung der Anwendungsintegrität und möglichst geringe Beeinträchtigungen des Geschäftsbetriebs.",
    layout: "gallery",
    media: [
      image(
        "security",
        "security-01",
        "Sicherheit und Wartung",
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
      "Anonymisierte Fallstudie zur Wiederherstellung. Im Rahmen meiner Agenturtätigkeit stabilisierte ich außerdem mehr als fünf bestehende Codebasen und reduzierte wiederkehrende Produktionsprobleme um rund 30 %, wie in meinem Lebenslauf dokumentiert.",
    links: [],
  },
  {
    id: "ai-integration",
    category: "KI-Integration",
    name: "Knowledge-Based Assistant",
    status: "Quellcode verfügbar",
    headline: "Wissen zuerst. KI bei Bedarf.",
    description:
      "Ursprünglich für einen Kunden aus dem Bereich 3D-Werbetechnik entwickelt. Häufig gestellte Fragen werden über eine lokale Wissensbasis beantwortet, wodurch unnötige API-Anfragen und Kosten reduziert werden.",
    engineering:
      "Ein Ähnlichkeitsalgorithmus vergleicht eingehende Fragen mit der lokalen Wissensbasis anhand eines Schwellenwerts von 35 %. Anfragen ohne passende Übereinstimmung werden an GPT-4o-mini mit einem branchenspezifischen System-Prompt weitergeleitet.",
    layout: "flow",
    media: [],
    technologies: [
      "JavaScript",
      "REST API",
      "OpenAI API",
    ],
    evidence:
      "Öffentlicher Quellcode auf GitHub. Keine öffentliche Demo verlinkt.",
    links: [
      { label: "Quellcode", url: "https://github.com/MajaMica/ai-chat-widget" },
    ],
  },
  {
    id: "interactive-applications",
    category: "Interaktive Anwendungen",
    name: "Sound Editor & Music Banner",
    status: "Beta",
    headline: "Von der Audioaufnahme zum Design.",
    description:
      "Ein interaktiver Waveform-Editor, der hochgeladene oder aufgenommene Audiodateien in personalisierte visuelle Designs verwandelt, die über WooCommerce bestellt werden können. Ergänzt durch ein separates Experiment mit einem animierten Musikbanner.",
    engineering:
      "WaveSurfer.js übernimmt die Visualisierung und Wiedergabe der Wellenform. Der Editor unterstützt Designvorlagen, anpassbare Wellenformen, Textüberlagerungen und PNG-Export. Die WooCommerce-Integration verbindet personalisierte Designs mit dynamischer Preisberechnung, Warenkorbdaten und Bestellmetadaten.",
    layout: "video",
    media: [
      video("sound-editor", "Sound Editor – Demonstration"),
      video("music-banner", "Interaktives Musikbanner"),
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
      "Sound Editor ist eine funktionsfähige Beta mit öffentlichem Quellcode. Das ursprüngliche Kundenprojekt wurde eingestellt.",
    links: [
      {
        label: "Sound Editor – Quellcode",
        url: "https://github.com/MajaMica/sound-editor",
      },
    ],
  },
];
