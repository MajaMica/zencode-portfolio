import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

export function createPostProcessing(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
) {
  const composer = new EffectComposer(renderer);

  const renderPass = new RenderPass(scene, camera);

  const bokehPass = new BokehPass(scene, camera, {
    focus: 10,
    aperture: 0.00012,
    maxblur: 0.003,
  });

const uniforms = bokehPass.uniforms as {
  focus: THREE.IUniform<number>;
};

  const outputPass = new OutputPass();

  composer.addPass(renderPass);
  composer.addPass(bokehPass);
  composer.addPass(outputPass);

  function resize(
    width: number,
    height: number,
    dpr: number,
  ) {
    composer.setPixelRatio(Math.min(dpr, 1));
    composer.setSize(width, height);
  }

  function render(time: number, progress: number) {
  uniforms.focus.value =
    10 + Math.sin(time * 0.06) * 0.25;

  composer.render();
}
  function dispose() {
    renderPass.dispose();
    bokehPass.dispose();
    outputPass.dispose();
    composer.dispose();
  }

  return {
    resize,
    render,
    dispose,
  };
}