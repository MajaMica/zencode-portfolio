"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { ReferencesContent } from "@/content/types";

export default function References({
  content,
}: {
  content: ReferencesContent;
}) {
  const { references, companyLogos, ui } = content;
  const [activeReference, setActiveReference] = useState(0);
  const selected = references[activeReference];

  const mobileContentRef = useRef<HTMLDivElement>(null);

  function selectMobileReference(index: number) {
    setActiveReference(index);

    const content = mobileContentRef.current;

    if (content && content.getBoundingClientRect().top < 132) {
      content.scrollIntoView({
        block: "start",
        behavior: "instant",
      });
    }
  }


  return (
    <section
      className="chapter-panel references"
      data-chapter="5"
      aria-labelledby="references-title"
      inert
    >
      <div className="references-main">
        <div className="references-intro">
          <div className="references-eyebrow">
            <span>06</span>
            {ui.eyebrow}
          </div>

          <h2 id="references-title">
            {ui.heading}
            <em>{ui.accent}</em>
          </h2>

          <div className="references-copy">
            <p>
              {ui.intro}
            </p>

            <p>
              {ui.description}
            </p>
          </div>

          <div
            className="references-quotation"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="references-quote-meta">
              <span>{ui.quotationLabel}</span>
              <span>
                {String(activeReference + 1).padStart(2, "0")}
                {" / "}
                {String(references.length).padStart(2, "0")}
              </span>
            </div>

            <figure key={selected.document}>
              <blockquote>
                “{selected.quote}”
              </blockquote>

              <figcaption>
                <strong>{selected.person}</strong>
                <span>
                  {selected.position} · {selected.name}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="references-mobile-viewer">
          <div className="references-mobile-index">
            {references.map((reference, index) => (
              <button
                type="button"
                key={reference.document}
                aria-label={reference.name}
                aria-pressed={activeReference === index}
                onClick={() => selectMobileReference(index)}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}
          </div>

          <div className="references-mobile-content" ref={mobileContentRef} aria-live="polite">
            <div className="references-mobile-meta">
              <span>{ui.quotationLabel}</span>
              <span>
                {String(activeReference + 1).padStart(2, "0")}
                {" / "}
                {String(references.length).padStart(2, "0")}
              </span>
            </div>

            <div className="references-mobile-record" key={selected.document}>
              <h3>{selected.name}</h3>
              <div className="references-mobile-role">{selected.role}</div>
              <div className="references-mobile-period">{selected.period}</div>

              <figure>
                <blockquote>“{selected.quote}”</blockquote>
                <figcaption>
                  <strong>{selected.person}</strong>
                  <span>{selected.position}</span>
                </figcaption>
              </figure>

              <a
                className="references-mobile-pdf"
                href={`/documents/references/${selected.document}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{ui.originalRecommendation}</span>
                <span>PDF ↗</span>
              </a>
            </div>
          </div>

          <div className="references-mobile-controls">
            <button
              type="button"
              onClick={() => setActiveReference((current) =>
                (current - 1 + references.length) % references.length
              )}
            >
              ← {ui.previous}
            </button>
            <button
              type="button"
              onClick={() => setActiveReference((current) =>
                (current + 1) % references.length
              )}
            >
              {ui.next} →
            </button>
          </div>
        </div>

        <div className="references-documents">
          <p className="references-label">
            {ui.documentsLabel}
          </p>

          <h3>{ui.documentsHeading}</h3>

          <p className="references-description">
            {ui.documentsDescription}
          </p>

          <div className="references-list">
            {references.map((reference, index) => (
              <div
                className={`references-document${index === activeReference ? " is-active" : ""}`}
                key={reference.document}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    setActiveReference(index);
                  }
                }}
              >
                <button
                  type="button"
                  className="references-select"
                  aria-pressed={index === activeReference}
                  onClick={() => setActiveReference(index)}
                >
                  <span className="references-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="references-document-content">
                    <strong>{reference.name}</strong>
                    <span>{reference.role}</span>
                    <small>{reference.period}</small>
                  </span>
                </button>

                <a
                  className="references-action"
                  href={`/documents/references/${reference.document}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${ui.openPdfBefore} ${reference.name} ${ui.openPdfAfter}`}
                >
                  {ui.signedPdf}
                </a>
              </div>
            ))}
          </div>

          <p className="references-note">
            {ui.pdfNote}
          </p>
        </div>
      </div>

      <div className="references-companies">
        <div className="references-companies-header">
          <p className="references-label">
            {ui.companiesLabel}
          </p>
          <span>{ui.period}</span>
        </div>

        <div className="references-logos">
          {companyLogos.map((logo) => (
            <div
              className={`references-logo${logo.dark ? " is-dark" : ""}`}
              key={logo.number}
              title={logo.name}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                fill
                sizes="(max-width: 860px) 25vw, 11vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
