"use client";

import { useSyncExternalStore } from "react";
import { CHAPTERS } from "@/features/scroll/chapters";
import {
  subscribeChapter,
  getActiveChapter,
  getServerChapter,
} from "@/features/scroll/chapter-store";
import type { TerminalDictionary, ContactDictionary } from "@/content/types";
import ContactTerminal from "@/features/terminal/ContactTerminal";

export default function Terminal({
  dictionary,
  contact,
}: {
  dictionary: TerminalDictionary;
  contact: ContactDictionary;
}) {
  const activeChapter = useSyncExternalStore(
    subscribeChapter,
    getActiveChapter,
    getServerChapter,
  );

  const chapter = CHAPTERS[activeChapter] ?? CHAPTERS[0];
  const content = dictionary.content[chapter.id];
  const isContact = chapter.id === "contact";

  return (
    <aside
      className="portfolio-terminal"
      data-terminal-chapter={chapter.id}
      aria-label={dictionary.ariaLabel}
    >
      <div
        className="terminal-sheen"
        aria-hidden="true"
      />

      <div className="terminal-bar">
        <span className="terminal-id">
          zen@portfolio
        </span>

        <span className="terminal-path">
          {chapter.path}
        </span>

        <span className="terminal-state">
          {isContact ? dictionary.interactive : dictionary.live}
        </span>
      </div>

      {isContact ? (
        <ContactTerminal content={contact} terminal={dictionary} />
      ) : (
        <>
          <div
            className="terminal-body"
            key={chapter.id}
          >
            {content?.sections.map((section) => (
              <div
                className="terminal-section"
                key={section.command}
              >
                <div className="terminal-line command">
                  {section.command}
                </div>

                {section.lines.map((line, index) => (
                  <div
                    className="terminal-line"
                    key={index}
                  >
                    {line}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="terminal-form">
            <span>&gt;</span>

            <input
              type="text"
              aria-label={dictionary.commandLabel}
              placeholder={dictionary.placeholder}
              autoComplete="off"
              spellCheck={false}
              disabled
            />
          </div>
        </>
      )}
    </aside>
  );
}
