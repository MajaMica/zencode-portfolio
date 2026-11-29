import * as THREE from "three";
import { createEnvironment } from "./environment";
import { createRibbonGeometry } from "./ribbon-geometry";
import { RibbonPath } from "./ribbon-paths";
import { createOpticalGlass } from "./optical-glass";
import { createLighting } from "./lighting";
import { createMetalMaterials } from "./materials";
import { createPostProcessing } from "./post-processing";

const ENABLE_POST_PROCESSING: boolean = false;
const MAX_RENDER_PIXELS = 1920 * 1080;

export function createLiquidMetal(
  canvas: HTMLCanvasElement,
) {
  let renderer: THREE.WebGLRenderer;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
      stencil: false,
    });
  } catch {
    return null;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.transmissionResolutionScale = 0.5;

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
  const materials = createMetalMaterials();
  const group = new THREE.Group();

  scene.add(group);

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
  let dpr = 1;
  let mobile = false;
  let needsResize = true;

  let previousTime = -1;
  let previousProgress = -1;

  function requestResize() {
    needsResize = true;
  }

  function resize() {
    width = Math.max(window.innerWidth, 1);
    height = Math.max(window.innerHeight, 1);

    mobile = width <= 860;

    const pixelLimit = Math.sqrt(
      MAX_RENDER_PIXELS / (width * height),
    );

    dpr = Math.min(
      window.devicePixelRatio || 1,
      mobile ? 0.85 : 1,
      pixelLimit,
    );

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    if (ENABLE_POST_PROCESSING && !mobile) {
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

    needsResize = false;
    previousTime = -1;
    previousProgress = -1;
  }

  function render(
    elapsedTime: number,
    progress: number,
  ) {
    if (document.hidden) return;

    if (needsResize) {
      resize();
    }

    if (
      elapsedTime === previousTime &&
      progress === previousProgress
    ) {
      return;
    }

    previousTime = elapsedTime;
    previousProgress = progress;

    const time = elapsedTime + 8;

    for (const item of ribbons) {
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
    }

    group.rotation.x =
      Math.sin(time * 0.08) * 0.12;

    group.rotation.y =
      Math.sin(time * 0.06 + progress * 0.4) * 0.18;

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
    window.removeEventListener(
      "resize",
      requestResize,
    );

    postProcessing?.dispose();

    glass.dispose();
    lighting.dispose();

    for (const item of ribbons) {
      item.ribbon.geometry.dispose();
    }

    for (const material of materials) {
      material.dispose();
    }

    environment.dispose();

    scene.clear();
    renderer.dispose();
  }

  window.addEventListener(
    "resize",
    requestResize,
    { passive: true },
  );

  resize();

  return {
    render,
    dispose,
  };
}