# ZenCode — Developer Portfolio

**Independent engineering. Intentional design.**

A bilingual developer portfolio built with Next.js, React and TypeScript, combining a custom interaction architecture with a chapter-driven visual experience.

Designed and developed by **Marija Dogandzic — Senior Full-Stack Developer**.

[Live Portfolio](https://zencodelab.dev/) · [German Version](https://zencodelab.dev/de) · [GitHub](https://github.com/MajaMica)

## Overview

ZenCode is an independently designed and developed portfolio presenting my professional experience, technical expertise, architectural thinking and selected engineering projects.

Instead of following a conventional document-style portfolio structure, I developed a chapter-driven interface with coordinated scroll transitions, persistent navigation, an animated terminal and a shared visual environment.

The project explores the relationship between application architecture, interaction design, rendering performance and long-term maintainability.

The visual identity and technical implementation were developed together, rather than treating design as a separate presentation layer added after development.

## Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.4.6 | Application framework and routing |
| React | 19.3.0 | Component architecture |
| TypeScript | 5.x | Type safety and content contracts |
| Three.js | 0.187.x | Graphics library |
| Tailwind CSS | 4.3.3 | Utility-based styling |
| CSS | Native | Layout, motion and visual system |
| Node.js | 24.x | Development and production runtime |
| ESLint | 9.x | Static code analysis |
| Git | — | Version control |

## Application Architecture

The application separates routing, localized content, presentation, navigation and interaction behavior.

An asynchronous server component, `PortfolioStage`, acts as the composition layer. It resolves the selected language dictionary and passes the relevant content to individual portfolio components.

```mermaid
flowchart TD
    A["Next.js App Router"]
    A --> B["English /"]
    A --> C["German /de"]

    B --> D["PortfolioStage"]
    C --> D

    D --> E["Server-only Content Loader"]
    E --> F["English Dictionary"]
    E --> G["German Dictionary"]

    H["TypeScript Content Contracts"] -.-> F
    H -.-> G

    E -->|Localized content| D

    D --> I["Navigation HUD"]
    D --> J["Chapter Components"]
    D --> K["Terminal Interface"]
    D --> L["Background"]
    D --> M["Scroll Controller"]
    D --> N["Scroll Track"]

    O["Shared Styles"] -.-> D

    classDef routing fill:#183344,stroke:#78b8d1,color:#e2e8ed
    classDef content fill:#302638,stroke:#c88baa,color:#e2e8ed
    classDef core fill:#193b37,stroke:#75b9a7,color:#e2e8ed
    classDef presentation fill:#252d38,stroke:#8296aa,color:#e2e8ed

    class A,B,C routing
    class E,F,G,H content
    class D,M,N core
    class I,J,K,L,O presentation
```

### Chapter-driven Composition

The portfolio is organized into seven chapters:

1. Identity
2. Experience
3. Expertise
4. Architecture
5. Projects
6. References
7. Contact

Each chapter has its own content and presentation responsibilities.

A separate scroll track provides the structural progression between chapters, while the portfolio stage contains the visual components.

Navigation and terminal behavior remain independent of individual chapter content.

### Project Structure

The following tree highlights the primary application modules.

```text
app/
├── (en)/
│   ├── layout.tsx
│   └── page.tsx
├── (de)/
│   └── de/
│       ├── layout.tsx
│       └── page.tsx
├── fonts.ts
└── icon.svg

components/
├── PortfolioStage.tsx
├── ScrollController.tsx
└── navigation/
    └── Hud.tsx

content/
├── en/
├── de/
├── index.ts
└── types.ts

features/
├── background/
├── chapters/
├── scroll/
│   ├── chapters.ts
│   ├── chapter-store.ts
│   └── mobile.ts
└── terminal/
    ├── Terminal.tsx
    ├── ContactTerminal.tsx
    ├── keyframes.ts
    └── motion.ts

styles/
public/
```

## Internationalization

The application supports two independently addressable language versions.

| Language | Route |
|---|---|
| English | `/` |
| German | `/de` |

Localization is implemented without duplicating presentation components or maintaining separate application implementations.

Both language versions share the same component architecture, navigation, interaction behavior and visual system.

### Server-only Content Loading

The localization layer uses a server-only dictionary loader with language-specific dynamic imports.

Each locale contains eleven content modules:

- Hero
- Navigation
- Terminal
- Contact
- Experience
- Expertise
- Architecture
- Projects
- Project interface labels
- Project diagrams
- References

Shared TypeScript contracts define the expected content structure.

```mermaid
flowchart LR
    A["Locale"] --> B["getDictionary"]
    B --> C["EN Modules"]
    B --> D["DE Modules"]
    C --> E["Resolved Dictionary"]
    D --> E
    E --> F["PortfolioStage"]
    F --> G["Shared Components"]

    H["Content Types"] -.-> C
    H -.-> D

    classDef content fill:#302638,stroke:#c88baa,color:#e2e8ed
    classDef core fill:#193b37,stroke:#75b9a7,color:#e2e8ed

    class A,B,C,D,H content
    class E,F,G core
```

The dictionary loader is restricted to the server environment. Localized content is resolved before being passed to the corresponding presentation components.

Both language routes are statically prerendered during the production build.

Adding another language would require additional content modules and route configuration, without duplicating the visual implementation.

## Interaction Architecture

### Scroll System

The interaction system is organized around a dedicated scroll controller, chapter definitions, a shared chapter store and mobile-specific behavior.

The scroll system coordinates the progression of the portfolio and provides the state required by chapter-aware interface elements.

### Terminal Motion

The terminal is a persistent interface component whose content and visual behavior evolve throughout the portfolio.

Terminal motion logic and keyframe definitions are maintained in separate modules.

Desktop and mobile configurations use different motion parameters to accommodate their respective viewport constraints.

The following diagram illustrates the conceptual interaction model rather than the exact module import graph.

```mermaid
flowchart LR
    A["Scroll Input"] --> B["Scroll Controller"]
    B --> C["Scroll Progress"]
    C --> D["Chapter State"]
    D --> E["Navigation HUD"]
    D --> F["Chapter-aware Interface"]

    C --> G["Terminal Motion"]
    H["Keyframe Definitions"] --> G
    I["Viewport Configuration"] --> G
    J["Reduced Motion Preference"] --> G

    G --> K["Terminal Visual State"]

    classDef input fill:#183344,stroke:#78b8d1,color:#e2e8ed
    classDef engine fill:#193b37,stroke:#75b9a7,color:#e2e8ed
    classDef output fill:#302638,stroke:#c88baa,color:#e2e8ed

    class A,H,I,J input
    class B,C,D,G engine
    class E,F,K output
```

### Persistent Navigation

The navigation HUD provides:

- Active chapter identification
- Direct chapter navigation
- Expandable chapter index
- Language switching
- Desktop and mobile navigation layouts

Navigation is connected to the shared chapter state rather than maintaining an independent representation of portfolio progression.

## Responsive Architecture

The mobile experience was developed as a dedicated responsive composition rather than a proportionally scaled desktop interface.

Responsive decisions include:

- Chapter-specific content composition
- Independent navigation layouts
- Mobile-specific project selection controls
- Horizontal project image navigation
- Typography and spacing adjustments
- Separate terminal motion parameters
- Reduced-motion handling

The objective is to preserve readability, navigation clarity and interaction quality across different viewport sizes.

## Rendering and Performance

The application uses static prerendering for both language routes.

The current Next.js configuration enables Cache Components and Partial Prefetching.

Performance-oriented architectural decisions include:

- Static generation of localized routes
- Server-only dictionary loading
- Shared presentation components
- Font optimization through `next/font`
- Separate desktop and mobile motion parameters
- Reduced-motion support

### Local Production Build

A successful production build was recorded on December 6, 2026.

Environment:

- Ubuntu 24.04 LTS
- HP EliteBook 840 G6
- Node.js 24
- Next.js 16.4.6
- Turbopack

| Build phase | Recorded duration |
|---|---:|
| Compilation | 1.275 s |
| TypeScript validation | 3.0 s |
| Page data collection | 618 ms |
| Static page generation | 617 ms |
| Final page optimization | 9 ms |

Generated routes:

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /de
└ ○ /icon.svg

○ Static — prerendered as static content
```

These results represent a single local production build. They are not an averaged benchmark and do not represent browser runtime performance, network latency or production server response times.

### Independent Performance Evaluation

The deployed application can be evaluated using Google PageSpeed Insights.

| Language | Performance test |
|---|---|
| English | [Run PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fzencodelab.dev%2F) |
| German | [Run PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fzencodelab.dev%2Fde) |

Browser performance measurements depend on the device, network conditions, hosting environment and test configuration.

## Engineering Decisions and Trade-offs

| Decision | Rationale | Trade-off |
|---|---|---|
| Static prerendering | Avoid request-time page rendering for portfolio content | Content updates require a new build |
| Server-only localization | Centralize language resolution outside client components | Localized content must be resolved before rendering |
| Typed content contracts | Maintain consistent content structures across languages | Additional maintenance when content schemas evolve |
| Shared presentation components | Avoid duplicated language implementations | Layouts must accommodate different text lengths |
| Custom scroll architecture | Coordinate chapter-driven interaction | Additional state and motion complexity |
| Dedicated mobile composition | Preserve readability and interaction quality | Additional responsive implementation effort |
| Custom visual system | Maintain an independent visual identity | Greater development effort than template-based solutions |

The application deliberately accepts additional interaction complexity in exchange for a more controlled and distinctive portfolio experience.

## Scope and Limitations

ZenCode is a portfolio application rather than a general-purpose content management system.

Its current architecture reflects a relatively stable content model and a limited number of supported languages.

Content changes are managed through source-controlled TypeScript modules and require a new production build.

The visual system also introduces rendering and animation costs that must be evaluated separately from static generation performance.

The current hosting environment imposes additional build-tool compatibility constraints.

## Local Development

### Requirements

- Node.js 24.x recommended
- npm

### Installation

```bash
npm ci
```

### Development Server

```bash
npm run dev
```

Available routes:

- http://localhost:3000
- http://localhost:3000/de

### TypeScript Validation

```bash
npx tsc --noEmit
```

### Static Code Analysis

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

### Production Server

```bash
npm run start
```

## Production Deployment

The application is hosted in a cPanel-managed Node.js environment rather than relying on a framework-specific hosting platform.

The current server environment has a native SWC compatibility limitation related to its available GLIBC version.

Local development and production builds use different bundler configurations to accommodate this constraint.

| Environment | Build tool |
|---|---|
| Local development and build | Turbopack |
| Current production hosting | Webpack fallback |

Production build command:

```bash
npm run build -- --webpack
```

After a successful build, the Node.js application is restarted through cPanel.

The Webpack fallback is an environment-specific deployment decision rather than an architectural requirement.

## Related Engineering Projects

Selected projects presented within the portfolio include:

- Custom WordPress architecture and performance engineering
- Independent PHP full-page caching
- Loyalty and nutrition applications
- Commerce data integration
- Security-related implementations
- AI and interactive interface experiments

### ZenCache

An independent PHP full-page caching system extracted from a production performance optimization project.

The project includes documented cache architecture, concurrency control, invalidation, diagnostics, security considerations and testing.

[ZenCache Repository](https://github.com/MajaMica/ZenCache)

## Author

**Marija Dogandzic — ZenCode**

Senior Full-Stack Developer

Independent thinking. Individual solutions. Purposeful engineering.

[Portfolio](https://zencodelab.dev/) · [German Portfolio](https://zencodelab.dev/de) · [GitHub](https://github.com/MajaMica)
