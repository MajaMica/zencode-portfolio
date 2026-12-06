"use client";

import { useRef, useState } from "react";
import type { ExpertiseContent } from "@/content/types";

export default function Expertise({
  content: expertise,
}: {
  content: ExpertiseContent;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeArea, setActiveArea] = useState(0);

  const navigateToArea = (index: number) => {
    const grid = gridRef.current;

    if (!grid) return;

    grid.scrollTo({
      left: index * grid.clientWidth,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth",
    });
  };

  const handleScroll = () => {
    const grid = gridRef.current;

    if (!grid || !grid.clientWidth) return;

    const index = Math.round(
      grid.scrollLeft / grid.clientWidth
    );

    setActiveArea(
      Math.max(0, Math.min(index, expertise.areas.length - 1))
    );
  };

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

      <nav
        className="expertise-navigation"
        aria-label={expertise.navigationLabel}
      >
        {expertise.areas.map((area, index) => (
          <button
            type="button"
            key={area.id}
            className={activeArea === index ? "is-active" : ""}
            aria-label={area.title}
            aria-current={activeArea === index ? "true" : undefined}
            aria-controls={`expertise-area-${area.id}`}
            onClick={() => navigateToArea(index)}
          >
            {area.id}
          </button>
        ))}
      </nav>

      <div
        className="expertise-grid"
        ref={gridRef}
        onScroll={handleScroll}
      >
        {expertise.areas.map((area) => (
          <article
            id={`expertise-area-${area.id}`}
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

      <div className="expertise-pagination">
        <span>{expertise.swipeLabel}</span>

        <span>
          {expertise.areas[activeArea].id} / {String(expertise.areas.length).padStart(2, "0")}
        </span>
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
