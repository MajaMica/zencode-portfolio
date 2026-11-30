import { clamp, lerp } from "@/lib/math";

export function createDepthEngine() {
  const root = document.documentElement;

  const pointer = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  };

  const layers = [
    { name: "code", strength: 3 },
    { name: "metal", strength: 9 },
    { name: "glass", strength: 18 },
    { name: "near", strength: 28 },
  ];

  const finePointer = window.matchMedia(
    "(pointer: fine)",
  );

  function readPointer(event: PointerEvent) {
    if (!finePointer.matches) return;

    pointer.targetX = clamp(
      (event.clientX / window.innerWidth) * 2 - 1,
      -1,
      1,
    );

    pointer.targetY = clamp(
      (event.clientY / window.innerHeight) * 2 - 1,
      -1,
      1,
    );
  }

  function resetPointer() {
    pointer.targetX = 0;
    pointer.targetY = 0;
  }

  let lastX = Number.NaN;
  let lastY = Number.NaN;

  function update(
    delta: number,
    reducedMotion: boolean,
  ) {
    const enabled =
      !reducedMotion &&
      finePointer.matches &&
      window.innerWidth > 860;

    const smoothing =
      1 - Math.exp(-delta * 2.4);

    pointer.x = enabled
      ? lerp(
          pointer.x,
          pointer.targetX,
          smoothing,
        )
      : 0;

    pointer.y = enabled
      ? lerp(
          pointer.y,
          pointer.targetY,
          smoothing,
        )
      : 0;

    if (Math.abs(pointer.x - pointer.targetX) < 0.0001 && enabled) {
      pointer.x = pointer.targetX;
    }

    if (Math.abs(pointer.y - pointer.targetY) < 0.0001 && enabled) {
      pointer.y = pointer.targetY;
    }

    if (pointer.x === lastX && pointer.y === lastY) {
      return;
    }

    lastX = pointer.x;
    lastY = pointer.y;

    for (const layer of layers) {
      root.style.setProperty(
        `--depth-${layer.name}-x`,
        `${pointer.x * layer.strength}px`,
      );

      root.style.setProperty(
        `--depth-${layer.name}-y`,
        `${pointer.y * layer.strength * 0.65}px`,
      );
    }
  }

  window.addEventListener(
    "pointermove",
    readPointer,
    { passive: true },
  );

  document.documentElement.addEventListener(
    "pointerleave",
    resetPointer,
  );

  window.addEventListener("blur", resetPointer);

  function dispose() {
    window.removeEventListener(
      "pointermove",
      readPointer,
    );

    document.documentElement.removeEventListener(
      "pointerleave",
      resetPointer,
    );

    window.removeEventListener(
      "blur",
      resetPointer,
    );

    for (const layer of layers) {
      root.style.removeProperty(
        `--depth-${layer.name}-x`,
      );

      root.style.removeProperty(
        `--depth-${layer.name}-y`,
      );
    }
  }

  return {
    update,
    dispose,
  };
}