"use client";

import { useEffect, useRef } from "react";
import { clamp, lerp } from "@/lib/math";
import { createMobileScroll } from "@/features/scroll/mobile";
import { CHAPTER_COUNT } from "@/features/scroll/chapters";
import { createTerminalMotion } from "@/features/terminal/motion";
import { createChapterMotion } from "@/features/chapters/motion";
import { createDepthEngine } from "@/features/background/depth";
import { setActiveChapter } from "@/features/scroll/chapter-store";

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

    const depth = createDepthEngine();

    const updateChapters = createChapterMotion();
    const mobileScroll = createMobileScroll();
    const mobile = window.matchMedia("(max-width: 860px)");

    const resetLayout = () => {
      document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((panel) => {
        panel.style.removeProperty("opacity");
        panel.style.removeProperty("visibility");
        panel.style.removeProperty("transform");
        panel.style.removeProperty("filter");
        panel.style.removeProperty("pointer-events");
        panel.inert = false;
      });

      const terminal = document.querySelector<HTMLElement>(".portfolio-terminal");

      if (terminal) {
        ["width", "height", "border-radius", "transform",
          "--terminal-angle", "--terminal-sheen"].forEach((property) => {
          terminal.style.removeProperty(property);
        });
      }
    };

    const terminal = document.querySelector<HTMLElement>(
      ".portfolio-terminal",
    );

    const updateTerminal = terminal
      ? createTerminalMotion(terminal)
      : null;

    const canvas = document.querySelector<HTMLCanvasElement>(
      ".portfolio-background",
    );

    const metalHost = document.querySelector<HTMLElement>(
      "[data-metal-host]",
    );

    let background: ReturnType<
      typeof import("@/features/background/engine").createBackgroundEngine
    > = null;

    let metal: ReturnType<
      typeof import("@/features/background/metal-controller").createMetalController
    > | null = null;

    const hud = document.querySelector<HTMLElement>(".hud");
    let lastHudProgress = "";
    let disposed = false;

    const readMetalViewport = () => ({
      width: window.innerWidth,
      height: window.innerHeight,
      dpr: window.devicePixelRatio || 1,
    });


    const initializeBackground = async () => {
      if (!canvas || disposed) return;

      try {
        const { createBackgroundEngine } = await import(
          "@/features/background/engine"
        );

        if (!disposed) {
          background = createBackgroundEngine(canvas);
        }
      } catch (error) {
        console.error("Background initialization failed", error);
      }
    };

    const initializeMetal = async () => {
      if (!metalHost || disposed) return;

      try {
        const { createMetalController } = await import(
          "@/features/background/metal-controller"
        );

        if (!disposed) {
          metal = createMetalController(metalHost, readMetalViewport());
        }
      } catch (error) {
        console.error("Metal initialization failed", error);
      }
    };

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let frameId = 0;
    let lastTime = performance.now();
    let lastBackgroundFrame = -Infinity;
    let lastMetalFrame = -Infinity;

    const readScroll = () => {
      const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

      state.progress =
        total > 0 ? clamp(window.scrollY / total) : 0;

      state.target = mobile.matches
        ? mobileScroll.read()
        : state.progress * (CHAPTER_COUNT - 1);
    };

    const readMotion = () => {
      state.reducedMotion = motion.matches;
    };

    const frame = (now: number) => {
      const delta = Math.min(
        0.05,
        (now - lastTime) / 1000,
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
        smoothing,
      );

      state.activeChapter = Math.round(state.target);
      setActiveChapter(
        mobile.matches
          ? Math.floor(state.target)
          : Math.round(state.current),
      );

      depth.update(
        state.delta,
        state.reducedMotion,
      );

      const backgroundInterval = 1000 / (mobile.matches ? 24 : 30);
      const metalInterval = 1000 / (mobile.matches ? 30 : 60);

      const renderTime = state.reducedMotion ? 0 : state.time;
      const renderProgress = state.reducedMotion ? 0 : state.current;

      const backgroundElapsed = now - lastBackgroundFrame;
      const metalElapsed = now - lastMetalFrame;

      if (background && backgroundElapsed >= backgroundInterval - 0.5) {
        background.render(renderTime, renderProgress);

        lastBackgroundFrame = Number.isFinite(lastBackgroundFrame)
          ? now - (Math.max(0, backgroundElapsed) % backgroundInterval)
          : now;
      }

      if (metal && metalElapsed >= metalInterval - 0.5) {
        metal.render(
          renderTime,
          renderProgress,
          readMetalViewport(),
        );

        lastMetalFrame = Number.isFinite(lastMetalFrame)
          ? now - (Math.max(0, metalElapsed) % metalInterval)
          : now;
      }

      if (!mobile.matches) {
        updateTerminal?.(
          state.current,
          state.delta,
          state.reducedMotion,
        );

        updateChapters(
          state.reducedMotion
            ? state.target
            : state.current,
          state.reducedMotion,
        );
      }

      if (mobile.matches && hud) {
        const progress = String(state.current / (CHAPTER_COUNT - 1));

        if (progress !== lastHudProgress) {
          hud.style.setProperty("--scroll-progress", progress);
          lastHudProgress = progress;
        }
      }

      frameId = requestAnimationFrame(frame);
    };

    const readLayout = () => {
      resetLayout();
      readScroll();
      state.current = state.target;
    };

    mobile.addEventListener("change", readLayout);

    if (mobile.matches) {
      resetLayout();
    }

    readMotion();
    readScroll();

    state.current = state.target;
    setActiveChapter(Math.round(state.current));

    window.addEventListener("scroll", readScroll, {
      passive: true,
    });

    window.addEventListener("resize", readScroll);

    motion.addEventListener("change", readMotion);

    frameId = requestAnimationFrame(frame);

    let metalTimer = 0;

    const backgroundTimer = window.setTimeout(() => {
      void initializeBackground();

      metalTimer = window.setTimeout(() => {
        void initializeMetal();
      }, 100);
    }, 0);

    return () => {
      disposed = true;
      window.clearTimeout(backgroundTimer);
      window.clearTimeout(metalTimer);
      cancelAnimationFrame(frameId);
      mobile.removeEventListener("change", readLayout);
      resetLayout();

      depth.dispose();
      metal?.dispose();

      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);

      motion.removeEventListener("change", readMotion);

      hud?.style.removeProperty("--scroll-progress");
    };
  }, []);

  return engine;
}