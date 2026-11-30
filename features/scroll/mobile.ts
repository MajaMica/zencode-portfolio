import { clamp } from "@/lib/math";

export function createMobileScroll() {
  const panels = Array.from(
    document.querySelectorAll<HTMLElement>("[data-chapter]"),
  )
    .map((element) => ({
      element,
      index: Number(element.dataset.chapter),
    }))
    .sort((a, b) => a.index - b.index);

  function read() {
    if (!panels.length) return 0;

    const viewport = window.innerHeight;
    const anchor = viewport * 0.35;

    const positions = panels.map(({ element, index }) => ({
      index,
      top: element.getBoundingClientRect().top,
    }));

    for (let i = 0; i < positions.length - 1; i++) {
      const current = positions[i];
      const next = positions[i + 1];

      if (next.top > anchor) {
        const distance = next.top - current.top;

        const progress = distance > 0
          ? clamp((anchor - current.top) / distance, 0, 1)
          : 0;

        return current.index +
          (next.index - current.index) * progress;
      }
    }

    return positions[positions.length - 1].index;
  }

  return { read };
}
