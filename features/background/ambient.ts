function drawLight(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  intensity: number,
) {
  const gradient = ctx.createRadialGradient(
    x,
    y,
    0,
    x,
    y,
    radius,
  );

  gradient.addColorStop(0, `rgba(${color}, ${intensity})`);
  gradient.addColorStop(0.4, `rgba(${color}, ${intensity * 0.35})`);
  gradient.addColorStop(1, `rgba(${color}, 0)`);

  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

export function drawAmbient(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  progress: number,
) {
  ctx.fillStyle = "#0a0a0a";
  ctx.fillRect(0, 0, width, height);

  const size = Math.max(width, height);

  drawLight(
    ctx,
    width * (0.72 + Math.sin(time * 0.12 + progress * 0.6) * 0.15),
    height * (0.35 + Math.cos(time * 0.09) * 0.18),
    size * 0.65,
    "0, 123, 167",
    0.28,
  );

  drawLight(
    ctx,
    width * (0.22 + Math.cos(time * 0.08 + progress) * 0.12),
    height * 0.78,
    size * 0.55,
    "23, 78, 133",
    0.20,
  );

  drawLight(
    ctx,
    width * (0.78 + Math.sin(time * 0.15 + progress) * 0.12),
    height * (0.72 + Math.cos(time * 0.11) * 0.15),
    size * 0.35,
    "255, 45, 149",
    0.12,
  );
}