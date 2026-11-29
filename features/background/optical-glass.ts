import * as THREE from "three";
import { createRibbonGeometry } from "./ribbon-geometry";
import { RibbonPath } from "./ribbon-paths";

export function createOpticalGlass(scene: THREE.Scene) {
  const group = new THREE.Group();

  scene.add(group);

const material = new THREE.MeshPhysicalMaterial({
  color: "#a6c0d6",
  metalness: 0,
  roughness: 0.075,
  transmission: 1,
  thickness: 0.28,
  ior: 1.46,
  attenuationColor: new THREE.Color("#29445e"),
  attenuationDistance: 1.8,
  envMapIntensity: 0.55,
  clearcoat: 1,
  clearcoatRoughness: 0.025,
  iridescence: 0.12,
  iridescenceIOR: 1.3,
  iridescenceThicknessMinimum: 100,
iridescenceThicknessMaximum: 260,
  side: THREE.FrontSide,
});

  const surfaces = [0, 1].map((index) => {
    const ribbon = createRibbonGeometry(100, 16);
    const path = new RibbonPath(index * 2 + 1);

    const mesh = new THREE.Mesh(
      ribbon.geometry,
      material,
    );

    mesh.frustumCulled = false;

    mesh.position.set(
  0,
  index === 0 ? 1.35 : -1.65,
  index === 0 ? 1.8 : 2.4,
);

    group.add(mesh);

    return {
      ribbon,
      path,
      mesh,
      width: index === 0 ? 0.58 : 0.26,
thickness: index === 0 ? 0.065 : 0.035,
      phase: index * 2.4 + 0.8,
    };
  });

  function update(
    time: number,
    progress: number,
    aspect: number,
    mobile: boolean,
  ) {
    group.visible = !mobile;

    if (mobile) return;

    surfaces.forEach((item, index) => {
      item.path.time = time * 0.45;
      item.path.progress = progress;
      item.path.aspect = aspect;

      item.ribbon.update(
        item.path,
        time * 0.4,
        item.phase,
        item.width,
        item.thickness,
      );

      item.mesh.rotation.z =
        Math.sin(time * 0.035 + index) * 0.12;
    });

    group.rotation.y =
      Math.sin(time * 0.045) * 0.1;

    group.position.x =
      Math.sin(time * 0.035 + progress * 0.3) * 0.6;
  }

  function dispose() {
    surfaces.forEach(({ ribbon }) => {
      ribbon.geometry.dispose();
    });

    material.dispose();
    scene.remove(group);
  }

  return {
    update,
    dispose,
  };
}