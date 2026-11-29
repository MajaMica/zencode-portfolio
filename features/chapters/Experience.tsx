import { experience } from "@/content/experience";

export default function Experience() {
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

      <dl className="experience-metrics">
        {experience.metrics.map((metric) => (
          <div
            className="experience-metric"
            key={metric.label}
          >
            <dt>{metric.label}</dt>
            <dd>{metric.value}</dd>
          </div>
        ))}
      </dl>

      <p className="experience-conclusion">
        {experience.conclusion}
      </p>
    </section>
  );
}
