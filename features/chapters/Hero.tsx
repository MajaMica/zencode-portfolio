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

      <p className="identity-statement">
  I build software
  <em>that has to keep working.</em>
</p>

      <p className="lede">
        I&apos;m Marija, a full-stack developer with seven years
        in production. TypeScript, Node.js, PostgreSQL and
        React today, PHP and WooCommerce before that.
      </p>

      <div className="identity-meta">
  <div className="identity-meta-item">
    <span className="identity-meta-index">01</span>
    <span className="identity-meta-label">
      Experience
    </span>
    <strong>7 years in production</strong>
  </div>

  <div className="identity-meta-item">
    <span className="identity-meta-index">02</span>
    <span className="identity-meta-label">
      Engineering focus
    </span>
    <strong>Full-stack development</strong>
  </div>

  <div className="identity-meta-item">
    <span className="identity-meta-index">03</span>
    <span className="identity-meta-label">
      Relocation
    </span>
    <strong>Germany</strong>
  </div>
</div>

      <div className="scroll-cue" aria-hidden="true">
        <i />
        Scroll to enter
      </div>
    </section>
  );
}