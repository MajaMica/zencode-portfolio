import * as THREE from "three";

export function createEnvironment(
  renderer: THREE.WebGLRenderer,
) {
  const scene = new THREE.Scene();

  scene.background = new THREE.Color("#020305");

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

  addPanel("#e4f2ff", 4.0, 8, 0.8, [0, 5, 2]);
  addPanel("#007ba7", 4.5, 3, 7, [-5, 1, 0]);
  addPanel("#3fb2da", 3, 0.8, 8, [5, 0, 2]);
  addPanel("#ff529f", 3.0, 4, 1.2, [3, -4, 1]);
  addPanel("#ffffff", 2.9, 0.4, 6, [0, 1, -5]);
  addPanel("#183b65", 2, 6, 4, [-2, -3, -4]);
  addPanel("#c2d2df", 1.75, 5, 0.25, [2, 3, -3]);
  addPanel("#702044", 1.2, 4, 3, [5, -2, -2]);

  const generator = new THREE.PMREMGenerator(
    renderer,
  );

  const target = generator.fromScene(
    scene,
    0.025,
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