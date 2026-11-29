import * as THREE from "three";

export function createLighting(scene: THREE.Scene) {
  const blue = new THREE.PointLight(
    "#3fb2da",
    12,
    18,
    2,
  );

  const rose = new THREE.PointLight(
    "#ff2d95",
    7,
    16,
    2,
  );

  const silver = new THREE.DirectionalLight(
    "#d9efff",
    1.8,
  );

  scene.add(blue, rose, silver);

  function update(
    time: number,
    progress: number,
  ) {
    const phase = time * 0.12 + progress * 0.35;

    blue.position.set(
      Math.sin(phase) * 6,
      2 + Math.cos(phase * 0.7) * 2,
      3.5,
    );

    blue.intensity =
      9 + Math.sin(phase * 0.8) * 3;

    rose.position.set(
      Math.cos(phase * 0.65) * 5,
      -2 + Math.sin(phase) * 1.5,
      2.5,
    );

    rose.intensity =
      5 + Math.sin(phase * 0.5) * 2;

    silver.position.set(
      Math.sin(time * 0.06) * 5,
      4,
      5,
    );

    silver.intensity =
      1.2 + Math.sin(time * 0.09) * 0.6;
  }

  function dispose() {
    scene.remove(blue, rose, silver);

    blue.dispose();
    rose.dispose();
    silver.dispose();
  }

  return {
    update,
    dispose,
  };
}