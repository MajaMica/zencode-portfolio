import { smooth } from "@/lib/math";

const READING_ZONE = 0.32;
const FADE_END = 0.68;
const MOVEMENT_END = 0.85;
const BLUR_START = 0.45;
const MAX_BLUR = 4;

export function createChapterMotion() {
  const panels = Array.from(
    document.querySelectorAll<HTMLElement>(
      "[data-chapter]",
    ),
  ).map((element) => ({
    element,
    index: Number(element.dataset.chapter),
  }));

  return function update(
    progress: number,
    reducedMotion: boolean,
  ) {
    const mobile = window.innerWidth <= 860;
    const activeIndex = Math.round(progress);
    const travel = mobile ? 30 : 90;

    for (const { element, index } of panels) {
      const distance = progress - index;
      const absolute = Math.abs(distance);
      const direction = Math.sign(distance);
      const active = activeIndex === index;

      const fade = smooth(
        READING_ZONE,
        FADE_END,
        absolute,
      );

      const movement = smooth(
        READING_ZONE,
        MOVEMENT_END,
        absolute,
      );

      const focus = smooth(
        BLUR_START,
        FADE_END,
        absolute,
      );

      const opacity = reducedMotion
        ? Number(active)
        : 1 - fade;

      const offset = reducedMotion
        ? 0
        : -direction * movement * travel;

      const blur = reducedMotion
        ? 0
        : focus * MAX_BLUR;

      const vertical =
        (index === 1 || index === 2) && !mobile
          ? "-50%"
          : "0px";

      const visible = opacity > 0.01;

      if (!visible) {
        element.style.opacity = "0";
        element.style.visibility = "hidden";
        element.style.pointerEvents = "none";
        element.style.filter = "none";
        element.inert = true;
        continue;
      }

      element.style.opacity = String(opacity);

      element.style.transform =
        `translate3d(${offset}px, ${vertical}, 0)`;

      element.style.filter =
        blur > 0.01
          ? `blur(${blur}px)`
          : "none";

      element.style.visibility = "visible";

      element.style.pointerEvents =
        active ? "auto" : "none";

      element.inert = !active;
    }
  };
}