import type { MetalViewport } from "./liquid-metal";

export type MetalRequest =
  | {
      type: "init";
      canvas: OffscreenCanvas;
      viewport: MetalViewport;
    }
  | {
      type: "frame";
      time: number;
      progress: number;
      viewport: MetalViewport;
    }
  | {
      type: "dispose";
    };

export type MetalResponse =
  | { type: "ready" }
  | { type: "frame-complete" }
  | { type: "error"; message: string };
