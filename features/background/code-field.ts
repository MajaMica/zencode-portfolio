import { CODE_CONTENT } from "./code-content";
import { clamp } from "@/lib/math";

type CodeColumn = {
  x: number;
  speed: number;
  offset: number;
  rotation: number;
  lines: string[];
};

export function createCodeField() {
  let columns: CodeColumn[] = [];
  let previousCount = 0;

  function initialize(count: number) {
    columns = Array.from({ length: count }, (_, index) => ({
      x: (index + 0.5) / count,
      speed: 6 + Math.random() * 10,
      offset: Math.random() * 2000,
      rotation: (Math.random() - 0.5) * 0.08,
      lines: Array.from(
        { length: 40 },
        () =>
          CODE_CONTENT[
            Math.floor(Math.random() * CODE_CONTENT.length)
          ],
      ),
    }));

    previousCount = count;
  }

  return function draw(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    time: number,
    progress: number,
  ) {
    const mobile = width <= 860;
    const count = mobile ? 2 : 6;

    if (count !== previousCount) {
      initialize(count);
    }

    const fontSize = mobile ? 10 : 11;
    const lineHeight = fontSize * (mobile ? 3 : 2.1);

    ctx.save();
    ctx.font = `${fontSize}px "Geist Mono", monospace`;
    ctx.textBaseline = "middle";

    columns.forEach((column, index) => {
      ctx.save();
      ctx.translate(column.x * width, 0);
      ctx.rotate(column.rotation);

      const scrollOffset =
        progress * height * (0.08 + (index % 3) * 0.05);

      const cycle = Math.max(
        height + lineHeight * 4,
        lineHeight * column.lines.length,
      );

      const base =
        (time * column.speed + column.offset + scrollOffset) % cycle;

      const lineCount = Math.ceil(cycle / lineHeight);

      for (let i = 0; i < lineCount; i++) {
        const y =
          height + lineHeight * 2 -
          ((i * lineHeight + base) % cycle);

        if (y < -lineHeight || y > height + lineHeight) {
          continue;
        }

        const edge = clamp(
          Math.min(y / height, 1 - y / height) * 4,
        );

        ctx.fillStyle = `rgba(242, 242, 242, ${(mobile ? 0.07 : 0.22) * edge})`;

        ctx.fillText(
          column.lines[i % column.lines.length],
          -90,
          y,
        );
      }

      ctx.restore();
    });

    ctx.restore();
  };
}