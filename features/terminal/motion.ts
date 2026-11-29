import { clamp, ease, lerp, smooth } from "@/lib/math";
import {
  DESKTOP_KEYFRAMES,
  MOBILE_KEYFRAMES,
} from "./keyframes";

export function createTerminalMotion(element: HTMLElement) {
  let current: number[] | null = null;

  return function update(
    progress: number,
    delta: number,
    reducedMotion: boolean
  ) {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const mobile = viewportWidth <= 860;

    const keyframes = mobile
      ? MOBILE_KEYFRAMES
      : DESKTOP_KEYFRAMES;

    const value = clamp(
      progress,
      0,
      keyframes.length - 1
    );

    const index = Math.min(
      keyframes.length - 2,
      Math.floor(value)
    );

    const t = ease(
      smooth(0.25, 0.9, value - index)
    );

    const start = keyframes[index];
    const end = keyframes[index + 1];

    const target = start.map((value, i) =>
      lerp(value, end[i], t)
    );

    const smoothing = reducedMotion
      ? 1
      : 1 - Math.pow(0.001, delta);

    current = current
      ? current.map((value, i) =>
          lerp(value, target[i], smoothing)
        )
      : target;

    const [cx, cy, w, h, radius] = current;

    const width = Math.min(
      viewportWidth,
      Math.max(mobile ? 0 : 260, w * viewportWidth)
    );

    const height = Math.max(
      mobile ? 0 : 170,
      h * viewportHeight
    );

    const x = cx * viewportWidth - width / 2;
    const y = cy * viewportHeight - height / 2;

    element.style.width = `${width}px`;
    element.style.height = `${height}px`;
    element.style.borderRadius = `${radius}px`;

    element.style.transform =
      `translate3d(${x}px, ${y}px, 0)`;

    element.style.setProperty(
      "--terminal-angle",
      `${value * 52}deg`
    );

    element.style.setProperty(
      "--terminal-sheen",
      `${-35 + value * 12}%`
    );
  };
}