"use client";

import { useEffect, useRef } from "react";
import { clamp, lerp } from "@/lib/math";
import { CHAPTER_COUNT } from "@/features/scroll/chapters";
import { createTerminalMotion } from "@/features/terminal/motion";
import { createChapterMotion } from "@/features/chapters/motion";

export function useScrollEngine() {
  const engine = useRef({
    progress: 0,
    target: 0,
    current: 0,
    activeChapter: 0,
    delta: 0,
    time: 0,
    reducedMotion: false,
  });

  useEffect(() => {
    const state = engine.current;
    const updateChapters = createChapterMotion();

    const terminal = document.querySelector<HTMLElement>(
      ".portfolio-terminal"
    );

    const updateTerminal = terminal
      ? createTerminalMotion(terminal)
      : null;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frameId = 0;
    let lastTime = performance.now();

    const readScroll = () => {
      const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

      state.progress =
        total > 0 ? clamp(window.scrollY / total) : 0;

      state.target =
        state.progress * (CHAPTER_COUNT - 1);
    };

    const readMotion = () => {
      state.reducedMotion = motion.matches;
    };

    const frame = (now: number) => {
      const delta = Math.min(
        0.05,
        (now - lastTime) / 1000
      );

      lastTime = now;
      state.delta = delta;

      if (!state.reducedMotion) {
        state.time += delta;
      }

      const smoothing = state.reducedMotion
        ? 1
        : 1 - Math.pow(0.0008, delta);

      state.current = lerp(
        state.current,
        state.target,
        smoothing
      );

      state.activeChapter = Math.round(state.target);

      updateTerminal?.(
        state.current,
        state.delta,
        state.reducedMotion
      );

      updateChapters(
        state.reducedMotion ? state.target : state.current,
        state.reducedMotion
      );

      document.documentElement.style.setProperty(
        "--scroll-progress",
        String(state.current / (CHAPTER_COUNT - 1))
      );

      frameId = requestAnimationFrame(frame);
    };

    readMotion();
    readScroll();

    state.current = state.target;

    window.addEventListener("scroll", readScroll, {
      passive: true,
    });

    window.addEventListener("resize", readScroll);
    motion.addEventListener("change", readMotion);

    frameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(frameId);

      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);
      motion.removeEventListener("change", readMotion);

      document.documentElement.style.removeProperty(
        "--scroll-progress"
      );
    };
  }, []);

  return engine;
}