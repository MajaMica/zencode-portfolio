import type { ExperienceContent } from "@/content/types";

export default function Experience({
  content: experience,
}: {
  content: ExperienceContent;
}) {
  return (
    <section
      className="chapter-panel experience"
      data-chapter="1"
      aria-labelledby="experience-heading"
      inert
    >
      <div className="eyebrow">
        <b>02</b> {experience.eyebrow}
      </div>

      <h2 id="experience-heading">
        {experience.heading}
        <em>{experience.accent}</em>
      </h2>

      <p className="lede">
        {experience.introduction}
      </p>

      <div className="experience-sections">
        {experience.sections.map((section) => (
          <div
            className="experience-entry"
            key={section.id}
          >
            <span className="experience-index">
              {section.id}
            </span>

            <div className="experience-entry-content">
              <h3>
                {section.title}

                {section.accent && (
                  <em>{section.accent}</em>
                )}
              </h3>

              <p>{section.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}