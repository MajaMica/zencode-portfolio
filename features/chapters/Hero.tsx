export default function Hero() {
  return (
    <section
      className="chapter-panel identity"
        data-chapter="0"
      aria-labelledby="identity-heading"
    >
      <div className="eyebrow">
        <b>01</b> Identity
      </div>

      <h1 id="identity-heading">
        <span>Zen</span>
        <span className="identity-accent">Code</span>
      </h1>

      <p className="lede">
        Senior full-stack developer. Seven years of production
        experience, combining purposeful engineering with
        independent thinking. Open to engineering opportunities
        in Germany.
      </p>

      <div className="identity-meta">
        <div>
          Role
          <strong>Senior Full-Stack</strong>
        </div>

        <div>
          Experience
          <strong>7 years · production</strong>
        </div>

        <div>
          Target
          <strong>Germany · Remote</strong>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <i />
        Scroll to enter
      </div>
    </section>
  );
}