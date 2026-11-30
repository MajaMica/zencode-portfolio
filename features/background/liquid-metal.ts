import * as THREE from "three";
import { createEnvironment } from "./environment";
import { createRibbonGeometry } from "./ribbon-geometry";
import { RibbonPath } from "./ribbon-paths";
import { createOpticalGlass } from "./optical-glass";
import { createLighting } from "./lighting";
import { createMetalMaterials } from "./materials";
import { createPostProcessing } from "./post-processing";

export interface MetalViewport {
  width: number;
  height: number;
  dpr: number;
}

export function createLiquidMetal(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  viewport: MetalViewport,
) {
  let renderer: THREE.WebGLRenderer;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  renderer.setClearColor(0x000000, 0);

  renderer.toneMapping =
    THREE.ACESFilmicToneMapping;

  renderer.toneMappingExposure = 1.0;
  renderer.transmissionResolutionScale = 0.75;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35,
    1,
    0.1,
    100,
  );

  camera.position.z = 10;

  const environment = createEnvironment(renderer);

  scene.environment = environment.texture;

  const lighting = createLighting(scene);

  const group = new THREE.Group();

  scene.add(group);

  const materials = createMetalMaterials();

  const widths = [
    0.32,
    0.19,
    0.42,
    0.13,
    0.25,
  ];

  const ribbons = widths.map((width, index) => {
    const ribbon = createRibbonGeometry();

    const path = new RibbonPath(index);

    const mesh = new THREE.Mesh(
      ribbon.geometry,
      materials[index],
    );

    mesh.frustumCulled = false;

    group.add(mesh);

    return {
      ribbon,
      path,
      mesh,
      width,
      thickness: width * 0.18,
      phase: index * 1.2,
    };
  });

  const glass = createOpticalGlass(scene);

  let postProcessing: ReturnType<
    typeof createPostProcessing
  > | null = null;

  let width = 0;
  let height = 0;
  let dpr = 0;

  function resize(viewport: MetalViewport) {
    width = viewport.width;
    height = viewport.height;
    dpr = Math.min(viewport.dpr, 1.5);

    renderer.setPixelRatio(dpr);

    renderer.setSize(width, height, false);

    camera.aspect = width / Math.max(height, 1);

    camera.updateProjectionMatrix();

    if (width > 860) {
      postProcessing ??= createPostProcessing(
        renderer,
        scene,
        camera,
      );

      postProcessing.resize(width, height, dpr);
    } else {
      postProcessing?.dispose();
      postProcessing = null;
    }
  }
function render(
  elapsedTime: number,
  progress: number,
  viewport: MetalViewport,
) {
  const time = elapsedTime + 8;

  const nextDpr = Math.min(viewport.dpr, 1.5);

    if (
      width !== viewport.width ||
      height !== viewport.height ||
      dpr !== nextDpr
    ) {
      resize(viewport);
    }

    const mobile = width <= 860;

    ribbons.forEach((item) => {
      item.path.time = time;
      item.path.progress = progress;
      item.path.aspect = camera.aspect;

      item.ribbon.update(
        item.path,
        time,
        item.phase,
        item.width,
        item.thickness,
      );
    });

    group.rotation.x =
      Math.sin(time * 0.08) * 0.12;

    group.rotation.y =
      Math.sin(time * 0.06 + progress * 0.4) *
      0.18;

    group.rotation.z =
      -0.08 + Math.sin(progress * 0.7) * 0.22;

    group.position.x = mobile ? 0 : 1.8;

    group.position.y =
      (mobile ? -0.7 : -0.4) +
      Math.sin(progress * 0.8) * 0.6;

    group.scale.setScalar(mobile ? 0.7 : 1);

    scene.environmentRotation.y =
      Math.sin(time * 0.035) * 0.22 +
      progress * 0.045;

    scene.environmentRotation.x =
      Math.sin(time * 0.025) * 0.08;

    lighting.update(time, progress);

    glass.update(
      time,
      progress,
      camera.aspect,
      mobile,
    );

    if (postProcessing) {
      postProcessing.render(time, progress);
    } else {
      renderer.render(scene, camera);
    }
  }

  function dispose() {
    postProcessing?.dispose();

    glass.dispose();
    lighting.dispose();

    ribbons.forEach(({ ribbon }) => {
      ribbon.geometry.dispose();
    });

    materials.forEach((material) => {
      material.dispose();
    });

    environment.dispose();
    renderer.dispose();
  }

  resize(viewport);

  return {
    render,
    dispose,
  };
}