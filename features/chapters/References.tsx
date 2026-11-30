"use client";

import { useState } from "react";
import Image from "next/image";
import {
  references,
  companyLogos,
} from "@/content/references";

export default function References() {
  const [activeReference, setActiveReference] = useState(0);
  const selected = references[activeReference];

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
            References
          </div>

          <h2 id="references-title">
            Five signed references.
            <em>Four still active.</em>
          </h2>

          <div className="references-copy">
            <p>
              For me, delivering a project is rarely the end
              of a professional relationship.
            </p>

            <p>
              Several clients have continued working with me
              for years, from initial development to production
              maintenance and entirely new projects.
              One collaboration alone involved approximately
              ten online stores over six years.
            </p>
          </div>

          <div
            className="references-quotation"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="references-quote-meta">
              <span>In their own words</span>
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

        <div className="references-documents">
          <p className="references-label">
            Original documents
          </p>

          <h3>Signed by the people I worked for.</h3>

          <p className="references-description">
            Select a company to read an excerpt,
            or open the original signed recommendation.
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
                  aria-label={`Open ${reference.name} signed reference PDF in a new tab`}
                >
                  Signed PDF
                </a>
              </div>
            ))}
          </div>

          <p className="references-note">
            Original signed recommendations · PDF opens in a new tab
          </p>
        </div>
      </div>

      <div className="references-companies">
        <div className="references-companies-header">
          <p className="references-label">
            Selected client collaborations
          </p>
          <span>2019 — Present</span>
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
