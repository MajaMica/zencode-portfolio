import { smooth } from "@/lib/math";

export function createChapterMotion() {
  const panels = Array.from(
    document.querySelectorAll<HTMLElement>(
      "[data-chapter]"
    )
  );

  return function update(
    progress: number,
    reducedMotion: boolean
  ) {
    const mobile = window.innerWidth <= 860;

    for (const panel of panels) {
      const index = Number(panel.dataset.chapter);
      const distance = progress - index;
      const absolute = Math.abs(distance);

      const opacity = reducedMotion
        ? Number(Math.round(progress) === index)
        : 1 - smooth(0.05, 0.65, absolute);

      const offset = reducedMotion
        ? 0
        : -distance * (mobile ? 30 : 90);

      const blur = reducedMotion
        ? 0
        : Math.min(12, absolute * 12);

      const vertical =
  (index === 1 || index === 2) && !mobile
    ? "-50%"
    : "0px";

      const visible = opacity > 0.01;
      const active = Math.round(progress) === index;

      panel.style.opacity = String(opacity);

      panel.style.transform =
        `translate3d(${offset}px, ${vertical}, 0)`;

      panel.style.filter = `blur(${blur}px)`;

      panel.style.visibility = visible
        ? "visible"
        : "hidden";

      panel.style.pointerEvents =
        active && visible ? "auto" : "none";

      panel.inert = !active || !visible;
    }
  };
}