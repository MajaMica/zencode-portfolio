"use client";

import { useState } from "react";
import { architecture } from "@/content/architecture";

export default function Architecture() {
  const [activeSystem, setActiveSystem] = useState(0);

  const system = architecture.systems[activeSystem];

  return (
    <section
      className="chapter-panel architecture"
      data-chapter="3"
      aria-labelledby="architecture-heading"
      inert
    >
      <div className="architecture-copy">
        <div className="eyebrow">
          <b>04</b> {architecture.eyebrow}
        </div>

        <h2 id="architecture-heading">
          {architecture.heading}
          <em>{architecture.accent}</em>
        </h2>

        <p className="lede">
          {architecture.introduction}
        </p>

        <div className="architecture-principles">
          {architecture.principles.map((principle) => (
            <article
              className="architecture-principle"
              key={principle.id}
            >
              <span>{principle.id}</span>

              <div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="architecture-system">
        <div className="architecture-system-header">
          <span>System overview</span>
          <span>
            {system.index} /{" "}
            {String(architecture.systems.length).padStart(2, "0")}
          </span>
        </div>

        <div
          className="architecture-switch"
          role="group"
          aria-label="Select system architecture"
        >
          {architecture.systems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={activeSystem === index}
              onClick={() => setActiveSystem(index)}
            >
              <span>{item.index}</span>
              {item.id === "nutrition"
                ? "Nutrition platform"
                : "Loyalty service"}
            </button>
          ))}
        </div>

        <div
          className="architecture-system-content"
          key={system.id}
        >
          <div className={`architecture-diagram architecture-diagram-${system.id}`}>
            <svg
              className="architecture-connections"
              viewBox="0 0 600 360"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {system.connections.map((connection, index) => (
                <g key={index}>
                  <path
                    className="architecture-connection-base"
                    d={connection.path}
                  />

                  <path
                    className="architecture-connection-flow"
                    d={connection.path}
                  />
                </g>
              ))}
            </svg>

            {system.connections.map((connection, index) => (
              <span
                className="architecture-connection-label"
                key={index}
                style={{
                  left: `${connection.x / 6}%`,
                  top: `${connection.y / 3.6}%`,
                }}
              >
                {connection.label}
              </span>
            ))}

            {system.nodes.map((node) => (
              <div
                key={node.id}
                className={`architecture-node architecture-node-${node.id}`}
              >
                <strong>{node.title}</strong>
                <span>{node.stack}</span>
              </div>
            ))}
          </div>

          <div className="architecture-system-footer">
            <strong>{system.name}</strong>
            <span>{system.description}</span>

            {system.links.length > 0 && (
              <div className="architecture-links">
                {system.links.map((link) => (
                  <a
                    href={link.url}
                    key={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}