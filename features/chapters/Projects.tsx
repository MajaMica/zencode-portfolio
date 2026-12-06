"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Project, ProjectsUI, ProjectDiagrams } from "@/content/types";

type Detail = "overview" | "engineering" | "results";

function Metrics({ project }: { project: Project }) {
  return (
    <div className="projects-metrics">
      {project.metrics?.map((metric) => (
        <div className="projects-metric" key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </div>
  );
}

function LoyaltyDiagram({ content }: { content: ProjectDiagrams }) {
  return (
    <svg
      className="projects-diagram"
      viewBox="0 0 680 260"
      role="img"
      aria-label={content.loyaltyAria}
    >
      <defs>
        <marker
          id="loyalty-arrow"
          markerWidth="7"
          markerHeight="7"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0 0 L6 3 L0 6 Z" fill="#3fb2da" />
        </marker>
      </defs>

      <g className="projects-diagram-connections">
        <path
          d="M190 100 H255"
          markerEnd="url(#loyalty-arrow)"
        />

        <path
          d="M425 100 H490"
          markerEnd="url(#loyalty-arrow)"
        />

        <path
          d="M340 138 V210 H105 V138"
          markerEnd="url(#loyalty-arrow)"
        />
      </g>

      <g className="projects-diagram-labels">
        <text x="222" y="89" textAnchor="middle">
          Webhook
        </text>

        <text x="458" y="89" textAnchor="middle">
          Prisma
        </text>

        <text x="222" y="200" textAnchor="middle">
          {content.couponSync}
        </text>
      </g>

      <g className="projects-diagram-node">
        <rect x="20" y="62" width="170" height="76" rx="6" />
        <text x="105" y="92" textAnchor="middle">
          WooCommerce
        </text>
        <text
          className="projects-diagram-subtitle"
          x="105"
          y="113"
          textAnchor="middle"
        >
          {content.commerceEvents}
        </text>
      </g>

      <g className="projects-diagram-node is-primary">
        <rect x="255" y="62" width="170" height="76" rx="6" />
        <text x="340" y="92" textAnchor="middle">
          {content.loyaltyService}
        </text>
        <text
          className="projects-diagram-subtitle"
          x="340"
          y="113"
          textAnchor="middle"
        >
          Node.js / TypeScript
        </text>
      </g>

      <g className="projects-diagram-node">
        <rect x="490" y="62" width="170" height="76" rx="6" />
        <text x="575" y="92" textAnchor="middle">
          PostgreSQL
        </text>
        <text
          className="projects-diagram-subtitle"
          x="575"
          y="113"
          textAnchor="middle"
        >
          {content.transactionHistory}
        </text>
      </g>
    </svg>
  );
}

function AssistantDiagram({ content }: { content: ProjectDiagrams }) {
  return (
    <svg
      className="projects-diagram"
      viewBox="0 0 680 260"
      role="img"
      aria-label={content.assistantAria}
    >
      <defs>
        <marker
          id="assistant-arrow"
          markerWidth="7"
          markerHeight="7"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0 0 L6 3 L0 6 Z" fill="#3fb2da" />
        </marker>
      </defs>

      <g className="projects-diagram-connections">
        <path
          d="M170 130 H245"
          markerEnd="url(#assistant-arrow)"
        />

        <path
          d="M435 130 H460 V65 H490"
          markerEnd="url(#assistant-arrow)"
        />

        <path
          d="M435 130 H460 V195 H490"
          markerEnd="url(#assistant-arrow)"
        />
      </g>

      <g className="projects-diagram-labels">
        <text x="207" y="119" textAnchor="middle">
          {content.query}
        </text>
        <text x="575" y="20" textAnchor="middle">
          {content.match}
        </text>
        <text x="575" y="150" textAnchor="middle">
          {content.fallback}
        </text>
      </g>

      {[
        {
          x: 20,
          y: 95,
          w: 150,
          title: content.userRequest,
          detail: content.chatInterface,
        },
        {
          x: 245,
          y: 95,
          w: 190,
          title: content.knowledgeBase,
          detail: content.localRetrieval,
        },
        {
          x: 490,
          y: 30,
          w: 170,
          title: content.localResponse,
          detail: content.existingInformation,
        },
        {
          x: 490,
          y: 160,
          w: 170,
          title: "OpenAI API",
          detail: content.generatedResponse,
        },
      ].map((node) => (
        <g
          className="projects-diagram-node"
          key={node.title}
        >
          <rect
            x={node.x}
            y={node.y}
            width={node.w}
            height="70"
            rx="6"
          />

          <text
            x={node.x + node.w / 2}
            y={node.y + 28}
            textAnchor="middle"
          >
            {node.title}
          </text>

          <text
            className="projects-diagram-subtitle"
            x={node.x + node.w / 2}
            y={node.y + 48}
            textAnchor="middle"
          >
            {node.detail}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ZenCacheDiagram({ content }: { content: ProjectDiagrams }) {
  const nodes = [
    [content.request, content.eligibility],
    [content.breaker, content.cacheEnabled],
    [content.lookup, content.generation],
    [content.cachedResponse, content.skipsWordPress],
    [content.entryLock, content.slots],
    ["WordPress", content.renderPage],
    [content.validate, "200 HTML"],
    [content.verify, content.sameGeneration],
    [content.store, content.atomicWrite],
  ];

  const layouts = [
    {
      id: "desktop",
      viewBox: "0 0 680 280",
      positions: [
        [10, 30, 116],
        [145, 30, 116],
        [280, 30, 116],
        [485, 30, 185],
        [10, 165, 116],
        [145, 165, 116],
        [280, 165, 116],
        [415, 165, 116],
        [550, 165, 120],
      ],
      paths: [
        "M126 60 H145",
        "M261 60 H280",
        "M396 60 H485",
        "M338 90 V130 H68 V165",
        "M126 195 H145",
        "M261 195 H280",
        "M396 195 H415",
        "M531 195 H550",
      ],
      labels: [
        { x: 440, y: 49, text: "HIT" },
        { x: 203, y: 119, text: "MISS" },
      ],
      notes: [
        content.desktopNote1,
        content.desktopNote2,
      ],
      noteX: 340,
      noteY: 250,
    },
    {
      id: "mobile",
      viewBox: "0 0 340 450",
      positions: [
        [8, 8, 148],
        [184, 8, 148],
        [184, 84, 148],
        [8, 84, 148],
        [184, 160, 148],
        [8, 160, 148],
        [8, 236, 148],
        [184, 236, 148],
        [184, 312, 148],
      ],
      paths: [
        "M156 34 H184",
        "M258 60 V84",
        "M184 110 H156",
        "M258 136 V160",
        "M184 186 H156",
        "M82 212 V236",
        "M156 262 H184",
        "M258 288 V312",
      ],
      labels: [
        { x: 170, y: 100, text: "HIT" },
        { x: 288, y: 151, text: "MISS" },
      ],
      notes: [
        content.mobileNote1,
        content.mobileNote2,
        content.mobileNote3,
        content.mobileNote4,
      ],
      noteX: 170,
      noteY: 387,
    },
  ];

  return (
    <div className="zencache-diagrams">
      {layouts.map((layout) => (
        <svg
          key={layout.id}
          className={`projects-diagram zencache-diagram-${layout.id}`}
          viewBox={layout.viewBox}
          role="img"
          aria-labelledby={`zencache-title-${layout.id} zencache-desc-${layout.id}`}
        >
          <title id={`zencache-title-${layout.id}`}>
            {content.cacheTitle}
          </title>

          <desc id={`zencache-desc-${layout.id}`}>
            {content.cacheDescription}
          </desc>

          <defs>
            <marker
              id={`zencache-arrow-${layout.id}`}
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0 0 L6 3 L0 6 Z" fill="#3fb2da" />
            </marker>
          </defs>

          <g
            className="projects-diagram-connections"
            markerEnd={`url(#zencache-arrow-${layout.id})`}
          >
            {layout.paths.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          <g className="projects-diagram-labels">
            {layout.labels.map((label) => (
              <text
                key={label.text}
                x={label.x}
                y={label.y}
                textAnchor="middle"
              >
                {label.text}
              </text>
            ))}
          </g>

          {nodes.map(([name, subtitle], index) => {
            const [x, y, width] = layout.positions[index];

            return (
              <g
                key={name}
                className={`projects-diagram-node${index === 3 ? " is-primary" : ""}`}
              >
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={layout.id === "mobile" ? 52 : 60}
                  rx="5"
                />

                <text
                  x={x + width / 2}
                  y={y + (layout.id === "mobile" ? 21 : 25)}
                  textAnchor="middle"
                >
                  {name}
                </text>

                <text
                  x={x + width / 2}
                  y={y + (layout.id === "mobile" ? 38 : 43)}
                  textAnchor="middle"
                  className="projects-diagram-subtitle"
                >
                  {subtitle}
                </text>
              </g>
            );
          })}

          <g className="zencache-diagram-notes">
            {layout.notes.map((note, index) => (
              <text
                key={note}
                x={layout.noteX}
                y={layout.noteY + index * 16}
                textAnchor="middle"
              >
                {note}
              </text>
            ))}
          </g>
        </svg>
      ))}
    </div>
  );
}

export default function Projects({
  projects,
  ui,
  diagrams,
}: {
  projects: Project[];
  ui: ProjectsUI;
  diagrams: ProjectDiagrams;
}) {
  const [activeProject, setActiveProject] = useState(0);
  const [activeMedia, setActiveMedia] = useState(0);
  const [activeDetail, setActiveDetail] =
    useState<Detail>("overview");

  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const displayRef = useRef<HTMLDivElement>(null);
  const mobileIdentityRef = useRef<HTMLDivElement>(null);
  const mobileIndexRef = useRef<HTMLDivElement>(null);

  const project = projects[activeProject];
  const media = project.media[activeMedia];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new MutationObserver(() => {
      if (section.inert) {
        videoRef.current?.pause();
        dialogRef.current?.close();
      }
    });

    observer.observe(section, {
      attributes: true,
      attributeFilter: ["inert"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 860px)").matches) return;

    const navigation = mobileIndexRef.current;
    const selected = navigation?.querySelector<HTMLButtonElement>(
      'button[aria-pressed="true"]'
    );

    if (!navigation || !selected) return;

    const bounds = navigation.getBoundingClientRect();
    const item = selected.getBoundingClientRect();

    const left =
      navigation.scrollLeft +
      item.left -
      bounds.left -
      (navigation.clientWidth - item.width) / 2;

    navigation.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, [activeProject]);

  function selectProject(index: number) {
    if (index === activeProject) return;

    videoRef.current?.pause();
    setActiveProject(index);
    setActiveMedia(0);
    setActiveDetail("overview");

    displayRef.current?.scrollTo({ top: 0 });

    if (window.matchMedia("(max-width: 860px)").matches) {
      const identity = mobileIdentityRef.current;

      if (identity && identity.getBoundingClientRect().top < 120) {
        identity.scrollIntoView({
          block: "start",
          behavior: "instant",
        });
      }
    }
  }

  function selectMedia(index: number) {
    videoRef.current?.pause();
    setActiveMedia(index);
  }

  function changeMedia(direction: number) {
    const count = project.media.length;

    if (count < 2) return;

    selectMedia(
      (activeMedia + direction + count) % count,
    );
  }

  function openImage(index: number) {
    if (project.media[index]?.type !== "image") return;

    setActiveMedia(index);
    dialogRef.current?.showModal();
  }

  const isGrid =
    project.layout === "phones" ||
    project.layout === "mosaic";

  return (
    <section
      ref={sectionRef}
      className="chapter-panel projects"
      data-chapter="4"
      aria-labelledby="projects-heading"
      inert
    >
      <div className="projects-navigation">
        <div className="eyebrow">
          <b>05</b> {ui.eyebrow}
        </div>

        <h2 id="projects-heading">
          {ui.heading}
          <em>{ui.accent}</em>
        </h2>

        <p className="lede">
          {ui.introduction}
        </p>

        <div className="projects-mobile-navigation">
          <div className="projects-mobile-controls">
            <button
              type="button"
              aria-label={ui.previousProject}
              onClick={() =>
                selectProject(
                  (activeProject - 1 + projects.length) % projects.length
                )
              }
            >
              ←
            </button>

            <span aria-live="polite">
              {String(activeProject + 1).padStart(2, "0")}
              {" / "}
              {String(projects.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              aria-label={ui.nextProject}
              onClick={() =>
                selectProject(
                  (activeProject + 1) % projects.length
                )
              }
            >
              →
            </button>
          </div>


        </div>

        <div
          className="projects-list"
          role="group"
          aria-label={ui.selectProject}
        >
          {projects.map((item, index) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={activeProject === index}
              onClick={() => selectProject(index)}
              onPointerEnter={(event) => {
                if (
                  event.pointerType === "mouse" &&
                  !videoRef.current?.paused &&
                  videoRef.current
                ) {
                  return;
                }

                if (event.pointerType === "mouse") {
                  selectProject(index);
                }
              }}
            >
              <span className="projects-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="projects-list-name">
                <strong>{item.category}</strong>
                <small>{item.name}</small>
              </span>

              <span
                className="projects-indicator"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>

      <div
            className="projects-mobile-index"
            ref={mobileIndexRef}
            role="group"
            aria-label={ui.selectProject}
          >
            {projects.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-label={item.name}
                aria-pressed={activeProject === index}
                onClick={() => selectProject(index)}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}
          </div>

      <div
        className="projects-mobile-identity"
        ref={mobileIdentityRef}
      >
        <span>{project.category}</span>
        <strong>{project.name}</strong>
      </div>

      <div
        className={`projects-display${project.id === "zencache" ? " is-zencache" : ""}`}
        ref={displayRef}
      >
        <div className="projects-display-header">
          <span className="projects-status">
            {project.status}
          </span>

          <span>
            {String(activeProject + 1).padStart(2, "0")}
            {" / "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div
          className="projects-preview"
          key={project.id}
        >
          {project.layout === "flow" ? (
            <div className="projects-media projects-flow-media">
              {project.id === "loyalty-system" ? (
                <LoyaltyDiagram content={diagrams} />
              ) : (
                project.id === "zencache" ? <ZenCacheDiagram content={diagrams} /> : <AssistantDiagram content={diagrams} />
              )}
            </div>
          ) : isGrid ? (
            <div
              className={`projects-media projects-media-grid projects-${project.layout}`}
            >
              {project.media.map((item, index) => (
                <button
                  type="button"
                  key={item.src}
                  aria-label={`${ui.expand}: ${item.label}`}
                  onClick={() => openImage(index)}
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes={
                      project.layout === "phones"
                        ? "(max-width: 860px) 45vw, 14vw"
                        : "(max-width: 860px) 80vw, 18vw"
                    }
                    className="projects-image"
                  />
                </button>
              ))}
            </div>
          ) : project.layout === "video" ? (
            <div className="projects-media projects-video-media">
              <video
                ref={videoRef}
                key={media.src}
                src={media.src}
                poster={media.poster}
                controls
                playsInline
                preload="none"
                aria-label={media.label}
              />
            </div>
          ) : (
            <div className="projects-media projects-gallery-media">
              {media && (
                <button
                  type="button"
                  className="projects-image-button"
                  onClick={() => openImage(activeMedia)}
                  aria-label={`${ui.expand}: ${media.label}`}
                >
                  <Image
                    key={media.src}
                    src={media.src}
                    alt={media.label}
                    fill
                    sizes="(max-width: 860px) 92vw, 52vw"
                    className="projects-image"
                  />

                  <span className="projects-expand">
                    {ui.expand}
                  </span>
                </button>
              )}
            </div>
          )}

          {isGrid && (
            <div className="projects-media-caption">
              <span>
                {project.media.length} {ui.screenshots}
              </span>
              <span>{ui.clickToExpand}</span>
            </div>
          )}

          {!isGrid && project.media.length > 0 && (
            <div className="projects-gallery">
              <div className="projects-media-caption">
                <span>{media.label}</span>

                {project.media.length > 1 && (
                  <div className="projects-gallery-controls">
                    <button
                      type="button"
                      onClick={() => changeMedia(-1)}
                      aria-label={ui.previousMedia}
                    >
                      {ui.prev}
                    </button>

                    <span>
                      {activeMedia + 1} / {project.media.length}
                    </span>

                    <button
                      type="button"
                      onClick={() => changeMedia(1)}
                      aria-label={ui.nextMedia}
                    >
                      {ui.next}
                    </button>
                  </div>
                )}
              </div>

              {project.media.length > 1 && (
                <div className="projects-thumbnails">
                  {project.media.map((item, index) => (
                    <button
                      type="button"
                      key={item.src}
                      aria-label={item.label}
                      aria-pressed={activeMedia === index}
                      onClick={() => selectMedia(index)}
                      onPointerEnter={(event) => {
                        if (
                          event.pointerType === "mouse" &&
                          item.type === "image"
                        ) {
                          selectMedia(index);
                        }
                      }}
                    >
                      <Image
                        src={item.poster ?? item.src}
                        alt=""
                        fill
                        sizes="120px"
                        className="projects-image"
                      />

                      {item.type === "video" && (
                        <span className="projects-video-label">
                          {ui.video}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="projects-details">
          <span className="projects-project-name">
            {project.name}
          </span>

          <h3>{project.headline}</h3>

          <div
            className="projects-detail-tabs"
            role="group"
            aria-label={ui.information}
          >
            <button
              type="button"
              aria-pressed={activeDetail === "overview"}
              onClick={() => setActiveDetail("overview")}
            >
              {ui.overview}
            </button>

            <button
              type="button"
              aria-pressed={activeDetail === "engineering"}
              onClick={() => setActiveDetail("engineering")}
            >
              {ui.engineering}
            </button>

            {project.metrics && (
              <button
                type="button"
                aria-pressed={activeDetail === "results"}
                onClick={() => setActiveDetail("results")}
              >
                {ui.results}
              </button>
            )}
          </div>

          <div className="projects-detail-content">
            {activeDetail === "results" ? (
              <Metrics project={project} />
            ) : activeDetail === "engineering" &&
              Array.isArray(project.engineering) ? (
              <div className="projects-engineering">
                {project.engineering.map((section) => (
                  <section key={section.title}>
                    <h4>{section.title}</h4>
                    <p className="projects-description">
                      {section.text}
                    </p>
                  </section>
                ))}
              </div>
            ) : (
              <p className="projects-description">
                {activeDetail === "overview"
                  ? project.description
                  : typeof project.engineering === "string"
                    ? project.engineering
                    : null}
              </p>
            )}
          </div>

          {project.evidence && (
            <p className="projects-evidence">
              {project.evidence}
            </p>
          )}

          <ul className="projects-technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>

          {project.links.length > 0 && (
            <div className="projects-links">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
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

      <dialog
        ref={dialogRef}
        className="projects-lightbox"
        aria-label={ui.imagePreview}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            changeMedia(-1);
          }

          if (event.key === "ArrowRight") {
            changeMedia(1);
          }
        }}
      >
        {media?.type === "image" && (
          <div className="projects-lightbox-inner">
            <div className="projects-lightbox-header">
              <span>{project.name} / {media.label}</span>

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
              >
                {ui.close}
              </button>
            </div>

            <div className="projects-lightbox-media">
              <Image
                src={media.src}
                alt={media.label}
                fill
                sizes="95vw"
                className="projects-image"
              />
            </div>

            <div className="projects-lightbox-footer">
              <button
                type="button"
                disabled={project.media.length < 2}
                onClick={() => changeMedia(-1)}
              >
                {ui.previous}
              </button>

              <span>
                {activeMedia + 1} / {project.media.length}
              </span>

              <button
                type="button"
                disabled={project.media.length < 2}
                onClick={() => changeMedia(1)}
              >
                {ui.next}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
