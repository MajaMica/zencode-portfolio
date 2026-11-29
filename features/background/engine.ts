import { drawAmbient } from "./ambient";
import { createCodeField } from "./code-field";

export function createBackgroundEngine(
  canvas: HTMLCanvasElement,
) {
  const ctx = canvas.getContext("2d", {
    alpha: false,
  });

  if (!ctx) {
    return null;
  }

  const drawCode = createCodeField();

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function render(time: number, progress: number) {
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

    if (
      width !== window.innerWidth ||
      height !== window.innerHeight ||
      dpr !== nextDpr
    ) {
      resize();
    }

    drawAmbient(ctx!, width, height, time, progress);
    drawCode(ctx!, width, height, time, progress);
  }

  resize();

  return {
    render,
    resize,
  };
}