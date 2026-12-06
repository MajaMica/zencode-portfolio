import type { HeroContent } from "@/content/types";

export default function Hero({ content }: { content: HeroContent }) {
  return (
    <section
      className="chapter-panel identity"
      data-chapter="0"
      aria-labelledby="identity-heading"
    >
      <div className="eyebrow">
        <b>01</b> {content.eyebrow}
      </div>

      <h1 id="identity-heading">
        <span>Zen</span>
        <span className="identity-accent">Code</span>
      </h1>

      <p className="identity-statement">
        {content.statement}
        <em>{content.statementAccent}</em>
      </p>

      <p className="lede">
        {content.introduction}
      </p>

      <div className="identity-meta">
        {content.meta.map((item, index) => (
          <div className="identity-meta-item" key={index}>
            <span className="identity-meta-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="identity-meta-label">
              {item.label}
            </span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <i />
        {content.scrollCue}
      </div>
    </section>
  );
}
