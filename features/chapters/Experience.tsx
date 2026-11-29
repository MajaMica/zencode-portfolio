export default function Experience() {
  return (
    <section
      className="chapter-panel experience"
      data-chapter="1"
      aria-labelledby="experience-heading"
      inert
    >
      <div className="eyebrow">
        <b>02</b> Experience
      </div>

      <h2 id="experience-heading">
        Built through
        <em>experience.</em>
      </h2>

      <p className="lede">
        Seven years of production experience.
        From established web platforms to modern
        full-stack application architecture.
      </p>

      <div className="experience-list">
        <div className="experience-item">
          <span>01</span>
          <div>
            <h3>Production foundations</h3>
            <p>PHP, WordPress, WooCommerce</p>
          </div>
        </div>

        <div className="experience-item">
          <span>02</span>
          <div>
            <h3>Custom architecture</h3>
            <p>Sage, Blade, APIs, integrations</p>
          </div>
        </div>

        <div className="experience-item">
          <span>03</span>
          <div>
            <h3>Modern full-stack engineering</h3>
            <p>TypeScript, Node.js, React, Next.js</p>
          </div>
        </div>
      </div>
    </section>
  );
}