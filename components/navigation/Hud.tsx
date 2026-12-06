"use client";

import Image from "next/image";
import Link from "next/link";
import type { Locale, NavigationContent } from "@/content/types";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CHAPTERS, CHAPTER_COUNT } from "@/features/scroll/chapters";
import {
  subscribeChapter,
  getActiveChapter,
  getServerChapter,
} from "@/features/scroll/chapter-store";

export default function Hud({
  locale,
  content,
}: {
  locale: Locale;
  content: NavigationContent;
}) {
  const [opened, setOpened] = useState(false);
  const navigationRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeChapter = useSyncExternalStore(
    subscribeChapter,
    getActiveChapter,
    getServerChapter,
  );

  const chapter = CHAPTERS[activeChapter] ?? CHAPTERS[0];
  const current = String(activeChapter + 1).padStart(2, "0");
  const total = String(CHAPTER_COUNT).padStart(2, "0");

  const navigateToChapter = (index: number) => {
    setOpened(false);

    const distance =
      document.documentElement.scrollHeight -
      window.innerHeight;

    window.scrollTo({
      top: (index / (CHAPTER_COUNT - 1)) * distance,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth",
    });
  };

  useEffect(() => {
    if (!opened) return;

    const handlePointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(event.target)
      ) {
        setOpened(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpened(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [opened]);

  return (
    <header
      className="hud"
      data-chapter-index={activeChapter}
      data-index-open={opened}
    >
      <Link
        className="hud-mark"
        href={locale === "de" ? "/de" : "/"}
        onClick={(event) => {
          event.preventDefault();
          navigateToChapter(0);
        }}
      >
        <Image
          src="/images/zencode-logo.webp"
          alt="ZenCode"
          width={640}
          sizes="(max-width: 1167px) 105px, (max-width: 1667px) 9vw, 150px"
          height={214}
          priority
          className="hud-logo"
        />
      </Link>

      <div className="hud-mobile-chapter">
        <span>{current}</span>
        <span>{content.chapters[chapter.id]}</span>
      </div>

      <nav
        className="hud-navigation"
        aria-label={content.ariaLabel}
        ref={navigationRef}
      >
        <div className="hud-navigation-links">
          <button
            ref={triggerRef}
            className={`hud-index-trigger${opened ? " is-open" : ""}`}
            aria-expanded={opened}
            aria-controls="hud-index"
            onClick={() => setOpened(!opened)}
          >
            {content.index}
            <span aria-hidden="true">
              {opened ? "−" : "+"}
            </span>
          </button>

          <button
            className="hud-shortcut"
            aria-current={activeChapter === 4 ? "location" : undefined}
            onClick={() => navigateToChapter(4)}
          >
            {content.projects}
          </button>

          <button
            className="hud-shortcut"
            aria-current={activeChapter === 6 ? "location" : undefined}
            onClick={() => navigateToChapter(6)}
          >
            {content.contact}
          </button>
        </div>

        {opened && (
          <div className="hud-index" id="hud-index">
            <div className="hud-index-label">
              {content.portfolioIndex}
              <span>{total} {content.chaptersLabel}</span>
            </div>

            {CHAPTERS.map((item, index) => (
              <button
                key={item.id}
                className={`hud-index-item${activeChapter === index ? " is-active" : ""}`}
                aria-current={activeChapter === index ? "location" : undefined}
                onClick={() => {
                  navigateToChapter(index);
                  triggerRef.current?.focus();
                }}
              >
                <span className="hud-index-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="hud-index-name">
                  {content.chapters[item.id]}
                </span>

                <span className="hud-index-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            ))}
          </div>
        )}
      </nav>

        <div
          className="hud-language"
          role="group"
          aria-label={content.languageLabel}
        >
          <Link
            href="/"
            lang="en"
            hrefLang="en"
            aria-label="English"
            aria-current={locale === "en" ? "page" : undefined}
          >
            EN
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/de"
            lang="de"
            hrefLang="de"
            aria-label="Deutsch"
            aria-current={locale === "de" ? "page" : undefined}
          >
            DE
          </Link>
        </div>
        <div className="hud-status">
          <span className="hud-chapter">
            {current} / {total} — {content.chapters[chapter.id]}
          </span>
          <span className="hud-location">
            {content.location}
          </span>
        </div>
    </header>
  );
}
