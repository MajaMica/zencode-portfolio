export type TerminalKeyframe = readonly [
  number,
  number,
  number,
  number,
  number,
];

export const DESKTOP_KEYFRAMES: readonly TerminalKeyframe[] = [
  [0.745, 0.60, 0.33, 0.40, 18],
  [0.255, 0.53, 0.34, 0.56, 10],
  [0.815, 0.52, 0.25, 0.68, 26],
  [0.50, 0.815, 0.74, 0.24, 6],
  [0.27, 0.55, 0.38, 0.60, 14],
  [0.50, 0.53, 0.50, 0.50, 22],
  [0.50, 0.52, 0.58, 0.66, 16],
];

export const MOBILE_KEYFRAMES: readonly TerminalKeyframe[] = [
  [0.50, 0.82, 0.92, 0.30, 16],
  [0.50, 0.83, 0.92, 0.28, 10],
  [0.50, 0.83, 0.92, 0.28, 20],
  [0.50, 0.84, 0.92, 0.26, 6],
  [0.50, 0.84, 0.92, 0.26, 14],
  [0.50, 0.76, 0.92, 0.40, 20],
  [0.50, 0.53, 0.92, 0.78, 16],
];