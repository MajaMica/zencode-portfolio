import * as THREE from "three";

export function createMetalMaterials() {
  const profiles = [
    {
      color: "#526b80",
      roughness: 0.32,
      envMapIntensity: 0.85,
    },
    {
      color: "#819eb8",
      roughness: 0.19,
      envMapIntensity: 1.25,
    },
    {
      color: "#b4cddd",
      roughness: 0.14,
      envMapIntensity: 1.45,
    },
    {
      color: "#63576f",
      roughness: 0.22,
      envMapIntensity: 1.15,
    },
    {
      color: "#91b5cc",
      roughness: 0.17,
      envMapIntensity: 1.35,
    },
  ];

  return profiles.map(
    (profile) =>
      new THREE.MeshPhysicalMaterial({
        ...profile,
        metalness: 1,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        side: THREE.DoubleSide,
      }),
  );
}