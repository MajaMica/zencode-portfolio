import { getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import Background from "@/features/background/Background";
import Terminal from "@/features/terminal/Terminal";
import Hero from "@/features/chapters/Hero";
import Experience from "@/features/chapters/Experience";
import Expertise from "@/features/chapters/Expertise";
import Architecture from "@/features/chapters/Architecture";
import Projects from "@/features/chapters/Projects";
import References from "@/features/chapters/References";
import MobileContact from "@/features/chapters/MobileContact";
import Hud from "@/components/navigation/Hud";
import ScrollController from "@/components/ScrollController";
import { CHAPTERS } from "@/features/scroll/chapters";

import "@/styles/stage.css";
import "@/styles/chapters.css";
import "@/styles/hero.css";
import "@/styles/hud.css";
import "@/styles/terminal.css";
import "@/styles/contact.css";
import "@/styles/experience.css";
import "@/styles/expertise.css";
import "@/styles/architecture.css";
import "@/styles/projects.css";
import "@/styles/references.css";
import "@/styles/background.css";

export default async function PortfolioStage({
  locale = "en",
}: {
  locale?: Locale;
}) {
  const dictionary = await getDictionary(locale);

  return (
    <main className="portfolio">
      <ScrollController />
      <Background />
      <Hud locale={locale} content={dictionary.navigation} />

      <div className="portfolio-stage">
        <Hero content={dictionary.hero} />
        <Experience content={dictionary.experience} />
        <Expertise content={dictionary.expertise} />
        <Architecture content={dictionary.architecture} />
        <Projects
          projects={dictionary.projects}
          ui={dictionary.projectsUI}
          diagrams={dictionary.projectDiagrams}
        />
        <References content={dictionary.references} />
        <MobileContact content={dictionary.contact} terminal={dictionary.terminal} />
        <Terminal dictionary={dictionary.terminal} contact={dictionary.contact} />
      </div>

      <div className="portfolio-scroll" aria-hidden="true">
        {CHAPTERS.map((chapter) => (
          <div
            key={chapter.id}
            className="scroll-chapter"
          />
        ))}
      </div>
    </main>
  );
}
