import { expertise } from "@/content/expertise";

export default function Expertise() {
  return (
    <section
      className="chapter-panel expertise"
      data-chapter="2"
      aria-labelledby="expertise-heading"
      inert
    >
      <div className="eyebrow">
        <b>03</b> {expertise.eyebrow}
      </div>

      <h2 id="expertise-heading">
        {expertise.heading}
        <em>{expertise.accent}</em>
      </h2>

      <p className="lede">
        {expertise.introduction}
      </p>

      <div className="expertise-grid">
        {expertise.areas.map((area) => (
          <article
            className={`expertise-area expertise-area-${area.id}`}
            key={area.id}
          >
            <div className="expertise-label">
              <span>{area.id}</span>
              {area.label}
            </div>

            <h3>{area.title}</h3>

            <p>{area.description}</p>

            <ul className="expertise-technologies">
              {area.technologies.map((technology) => (
                <li key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="expertise-learning">
        <span>{expertise.learning.label}</span>

        <strong>
          {expertise.learning.technologies.join(" · ")}
        </strong>
      </div>
    </section>
  );
}
