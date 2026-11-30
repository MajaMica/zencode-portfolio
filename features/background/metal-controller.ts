import type { MetalViewport } from "./liquid-metal";
import type { MetalRequest, MetalResponse } from "./metal-protocol";

type MetalEngine = ReturnType<
  typeof import("./liquid-metal").createLiquidMetal
>;

export function createMetalController(
  container: HTMLElement,
  viewport: MetalViewport,
) {
  let canvas = createCanvas();
  let worker: Worker | null = null;
  let engine: MetalEngine = null;
  let disposed = false;
  let ready = false;
  let busy = false;
  let firstFrame = false;
  let revealFrame = 0;
  let fallbackStarted = false;
  let initializationTimer = 0;
  let currentViewport = viewport;

  function createCanvas() {
    const element = document.createElement("canvas");

    element.className = "portfolio-metal";
    element.setAttribute("aria-hidden", "true");

    container.appendChild(element);

    return element;
  }

  function revealMetal() {
    if (disposed || firstFrame) return;

    firstFrame = true;

    revealFrame = window.requestAnimationFrame(() => {
      revealFrame = window.requestAnimationFrame(() => {
        if (!disposed) {
          container.dataset.frameReady = "true";
        }
      });
    });
  }

  function resetPoster() {
    window.cancelAnimationFrame(revealFrame);
    firstFrame = false;
    delete container.dataset.frameReady;
  }

  function stopWorker() {
    window.clearTimeout(initializationTimer);

    worker?.terminate();
    worker = null;

    ready = false;
    busy = false;
  }

  async function fallback(reason: unknown) {
    if (disposed || fallbackStarted) return;

    fallbackStarted = true;

    console.warn("Metal worker fallback", reason);

    stopWorker();
    resetPoster();

    canvas.remove();
    canvas = createCanvas();

    try {
      const { createLiquidMetal } = await import("./liquid-metal");

      if (disposed) return;

      engine = createLiquidMetal(canvas, currentViewport);

      if (!engine) {
        throw new Error("WebGL initialization failed");
      }

      container.dataset.renderer = "main-thread";
    } catch (error) {
      console.error("Metal initialization failed", error);
      container.dataset.renderer = "unavailable";
    }
  }

  function initialize() {
    if (
      typeof Worker === "undefined" ||
      typeof canvas.transferControlToOffscreen !== "function"
    ) {
      void fallback("OffscreenCanvas is unavailable");
      return;
    }

    try {
      worker = new Worker(
        new URL("./metal.worker.ts", import.meta.url),
        { type: "module" },
      );

      worker.onmessage = (event: MessageEvent<MetalResponse>) => {
        if (disposed) return;

        const message = event.data;

        switch (message.type) {
          case "ready":
            window.clearTimeout(initializationTimer);
            ready = true;
            container.dataset.renderer = "worker";
            break;

          case "frame-complete":
            busy = false;
            revealMetal();
            break;

          case "error":
            void fallback(message.message);
            break;
        }
      };

      worker.onerror = (event) => {
        void fallback(event.message);
      };

      worker.onmessageerror = () => {
        void fallback("Worker message error");
      };

      const offscreen = canvas.transferControlToOffscreen();

      const message: MetalRequest = {
        type: "init",
        canvas: offscreen,
        viewport: currentViewport,
      };

      worker.postMessage(message, [offscreen]);

      initializationTimer = window.setTimeout(() => {
        void fallback("Worker initialization timed out");
      }, 15000);
    } catch (error) {
      void fallback(error);
    }
  }

  function render(
    time: number,
    progress: number,
    viewport: MetalViewport,
  ) {
    if (disposed) return;

    currentViewport = viewport;

    if (engine) {
      engine.render(time, progress, viewport);
      revealMetal();
      return;
    }

    if (!worker || !ready || busy) return;

    busy = true;

    const message: MetalRequest = {
      type: "frame",
      time,
      progress,
      viewport,
    };

    try {
      worker.postMessage(message);
    } catch (error) {
      void fallback(error);
    }
  }

  function dispose() {
    disposed = true;
    resetPoster();

    stopWorker();

    engine?.dispose();
    engine = null;

    canvas.remove();

    delete container.dataset.renderer;
  }

  initialize();

  return {
    render,
    dispose,
  };
}
