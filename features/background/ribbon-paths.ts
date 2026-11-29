import * as THREE from "three";

export class RibbonPath extends THREE.Curve<THREE.Vector3> {
  time = 0;
  progress = 0;
  aspect = 1.8;

  constructor(public index: number) {
    super();
  }

  getPoint(
    t: number,
    target = new THREE.Vector3(),
  ) {
    const phase = this.index * 0.85;
    const time = this.time;
    const progress = this.progress;

    const spread = Math.max(4.5, this.aspect * 2.8);

    const x = (t - 0.5) * spread * 2;

    const y =
      Math.sin(t * 5.2 + phase + time * 0.16) *
        0.85 +
      Math.sin(t * 2.5 - progress * 0.45) *
        0.65 +
      (t - 0.5) * 2.4 +
      (this.index - 2) * 0.42;

    const z =
      Math.cos(t * 6 + phase + time * 0.12) *
        0.65 +
      Math.sin(t * 3 + progress * 0.4) *
        0.35 +
      this.index * 0.15;

    return target.set(x, y, z);
  }
}