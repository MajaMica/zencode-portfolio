"use client";

import { useSyncExternalStore } from "react";
import { CHAPTERS, CHAPTER_COUNT } from "@/features/scroll/chapters";
import {
  subscribeChapter,
  getActiveChapter,
  getServerChapter,
} from "@/features/scroll/chapter-store";

export default function Hud() {
  const activeChapter = useSyncExternalStore(
    subscribeChapter,
    getActiveChapter,
    getServerChapter,
  );

  const chapter = CHAPTERS[activeChapter] ?? CHAPTERS[0];
  const current = String(activeChapter + 1).padStart(2, "0");
  const total = String(CHAPTER_COUNT).padStart(2, "0");

  return (
    <header className="hud">
      <a className="hud-mark" href="/">
        ZEN<b>/</b>CODE
      </a>

      <div className="hud-status">
        <span className="hud-chapter">
          {current} / {total} — {chapter.name}
        </span>

        <span>Serbia · Relocating to Germany</span>
      </div>
    </header>
  );
}
