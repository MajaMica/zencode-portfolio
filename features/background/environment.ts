import * as THREE from "three";

export function createEnvironment(
  renderer: THREE.WebGLRenderer,
) {
  const scene = new THREE.Scene();

  scene.background = new THREE.Color("#030508");

  function addPanel(
    color: string,
    intensity: number,
    width: number,
    height: number,
    position: [number, number, number],
  ) {
    const geometry = new THREE.PlaneGeometry(
      width,
      height,
    );

    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color)
        .multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });

    const panel = new THREE.Mesh(
      geometry,
      material,
    );

    panel.position.set(...position);
    panel.lookAt(0, 0, 0);

    scene.add(panel);
  }

  addPanel("#d9efff", 4, 6, 2, [0, 5, 2]);
  addPanel("#007ba7", 6, 3, 7, [-5, 1, 0]);
  addPanel("#3fb2da", 3, 2, 6, [5, 0, 2]);
  addPanel("#ff2d95", 4, 4, 2, [3, -4, 1]);
  addPanel("#ffffff", 2, 2, 5, [0, 1, -5]);

  const generator = new THREE.PMREMGenerator(
    renderer,
  );

  const target = generator.fromScene(
    scene,
    0.04,
  );

  scene.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
      object.material.dispose();
    }
  });

  generator.dispose();

  return target;
}