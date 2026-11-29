import { CODE_CONTENT, MATH_CONTENT } from "./code-content";
import { clamp } from "@/lib/math";

type CodeColumn = {
  x: number;
  speed: number;
  offset: number;
  rotation: number;
  depth: number;
  lines: string[];
};

type Formula = {
  x: number;
  y: number;
  speed: number;
  phase: number;
  size: number;
  text: string;
};

export function createCodeField() {
  let columns: CodeColumn[] = [];
  let formulas: Formula[] = [];
  let previousCount = 0;
  let fontFamily = "monospace";

  function initialize(count: number) {
    fontFamily =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-geist-mono")
        .trim() || "monospace";

    columns = Array.from(
      { length: count },
      (_, index) => ({
        x: (index + 0.5) / count,
        speed: 8 + Math.random() * 12,
        offset: Math.random() * 2000,
        rotation: (Math.random() - 0.5) * 0.045,
        depth: index % 3,
        lines: Array.from(
          { length: 60 },
          () =>
            CODE_CONTENT[
              Math.floor(Math.random() * CODE_CONTENT.length)
            ],
        ),
      }),
    );

    formulas = Array.from(
      { length: count <= 3 ? 5 : 12 },
      (_, index) => ({
        x: 0.08 + Math.random() * 0.84,
        y: Math.random(),
        speed: 5 + Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        size: 12 + Math.random() * 5,
        text: MATH_CONTENT[index % MATH_CONTENT.length],
      }),
    );

    previousCount = count;
  }

  function illumination(
    x: number,
    y: number,
    time: number,
    progress: number,
  ) {
    const blueX =
      0.72 + Math.sin(time * 0.12 + progress * 0.6) * 0.15;

    const blueY =
      0.35 + Math.cos(time * 0.09) * 0.18;

    const roseX =
      0.78 + Math.sin(time * 0.15 + progress) * 0.12;

    const roseY =
      0.72 + Math.cos(time * 0.11) * 0.15;

    const blue = Math.exp(
      -8 * ((x - blueX) ** 2 + (y - blueY) ** 2),
    );

    const rose = Math.exp(
      -12 * ((x - roseX) ** 2 + (y - roseY) ** 2),
    );

    return { blue, rose };
  }

  return function draw(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    time: number,
    progress: number,
  ) {
    if (width <= 0 || height <= 0) return;

    const mobile = width <= 860;
    const count = mobile ? 3 : 7;

    if (count !== previousCount) {
      initialize(count);
    }

    ctx.save();
    ctx.textBaseline = "middle";

    columns.forEach((column, index) => {
      const depth = column.depth;
      const fontSize = 12 + depth;
      const lineHeight = fontSize * 2.6;

      ctx.save();

      ctx.font = `${fontSize}px ${fontFamily}, monospace`;

      ctx.translate(column.x * width, 0);
      ctx.rotate(column.rotation);

      const scrollOffset =
        progress * height * (0.04 + depth * 0.025);

      const lineCount = Math.max(
        column.lines.length,
        Math.ceil(height / lineHeight) + 4,
      );

      const cycle = lineCount * lineHeight;

      const base =
        (time * column.speed +
          column.offset +
          scrollOffset) % cycle;

      for (let i = 0; i < lineCount; i++) {
        const y =
          height + lineHeight * 2 -
          ((i * lineHeight + base) % cycle);

        if (y < -lineHeight || y > height + lineHeight) {
          continue;
        }

        const edge = clamp(
          Math.min(y / height, 1 - y / height) * 5,
        );

        const light = illumination(
          column.x,
          y / height,
          time,
          progress,
        );

        const pulse =
          0.85 +
          Math.sin(time * 0.15 + index + i * 0.4) * 0.15;

        const contrast =
          mobile ? 0.5 : 0.55 + column.x * 0.45;

        const alpha =
          (0.18 + depth * 0.045) *
          edge *
          pulse *
          contrast *
          (1 + light.blue * 0.5 + light.rose * 0.3);

        const r = Math.round(145 + light.rose * 65);
        const g = Math.round(175 + light.blue * 25);
        const b = Math.round(195 + light.blue * 35);

        ctx.fillStyle =
          `rgba(${r}, ${g}, ${b}, ${alpha})`;

        ctx.fillText(
          column.lines[i % column.lines.length],
          -90,
          y,
        );
      }

      ctx.restore();
    });

    formulas.forEach((formula) => {
      const cycle = height + 100;

      const y =
        height + 50 -
        ((formula.y * cycle +
          time * formula.speed +
          progress * height * 0.035) % cycle);

      const x =
        formula.x * width +
        Math.sin(time * 0.08 + formula.phase) * 16;

      const edge = clamp(
        Math.min(y / height, 1 - y / height) * 5,
      );

      const light = illumination(
        x / width,
        y / height,
        time,
        progress,
      );

      const pulse =
        0.6 +
        Math.sin(time * 0.12 + formula.phase) * 0.4;

      const alpha =
        (0.16 + light.blue * 0.09 + light.rose * 0.065) *
        edge *
        pulse *
        (mobile ? 0.45 : 0.65 + formula.x * 0.35);

      const r = Math.round(140 + light.rose * 85);
      const g = Math.round(190 - light.rose * 45);
      const b = Math.round(215 + light.blue * 25);

      ctx.font =
        `${formula.size}px ${fontFamily}, monospace`;

      ctx.fillStyle =
        `rgba(${r}, ${g}, ${b}, ${alpha})`;

      ctx.fillText(formula.text, x, y);
    });

    ctx.restore();
  };
}