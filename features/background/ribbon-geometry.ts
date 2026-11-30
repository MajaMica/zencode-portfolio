import * as THREE from "three";

export function createRibbonGeometry(
  segments = 160,
  radialSegments = 20,
) {
  const geometry = new THREE.BufferGeometry();

  const stride = radialSegments + 1;

  const radialCos = new Float64Array(stride);
  const radialSin = new Float64Array(stride);
  const tapers = new Float64Array(segments + 1);

  for (let j = 0; j <= radialSegments; j++) {
    const angle = (j / radialSegments) * Math.PI * 2;

    radialCos[j] = Math.cos(angle);
    radialSin[j] = Math.sin(angle);
  }

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;

    tapers[i] =
      0.12 +
      0.88 * Math.pow(Math.sin(Math.PI * t), 0.65);
  }

  const positions = new Float32Array(
    (segments + 1) * stride * 3,
  );

  const indices: number[] = [];

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = a + stride;
      const c = b + 1;
      const d = a + 1;

      indices.push(a, d, b, b, d, c);
    }
  }

  const attribute = new THREE.BufferAttribute(
    positions,
    3,
  );

  attribute.setUsage(THREE.DynamicDrawUsage);

  geometry.setAttribute("position", attribute);
  geometry.setIndex(indices);

  const normalData = new Float32Array(positions.length);
  const normalAttribute = new THREE.BufferAttribute(normalData, 3);
  const triangles = geometry.getIndex()!.array;

  normalAttribute.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("normal", normalAttribute);


  const center = new THREE.Vector3();
  const previous = new THREE.Vector3();
  const next = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const axis = new THREE.Vector3(0, 0, 1);

  function update(
    curve: THREE.Curve<THREE.Vector3>,
    time: number,
    phase: number,
    width: number,
    thickness: number,
  ) {
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;

      curve.getPoint(t, center);

      curve.getPoint(
        Math.max(0, t - 0.001),
        previous,
      );

      curve.getPoint(
        Math.min(1, t + 0.001),
        next,
      );

      tangent
        .subVectors(next, previous)
        .normalize();

      normal
        .crossVectors(axis, tangent)
        .normalize();

      binormal
        .crossVectors(tangent, normal)
        .normalize();

      const twist =
        t * Math.PI * 2.4 +
        Math.sin(t * 7 + time * 0.35 + phase) *
          0.65 +
        phase;

      normal.applyAxisAngle(tangent, twist);
      binormal.applyAxisAngle(tangent, twist);

      const taper = tapers[i];

      const variation =
        0.8 +
        Math.sin(t * 12 + phase + time * 0.3) *
          0.2;

      const radiusX = width * taper * variation;
      const radiusY = thickness * taper;

      for (let j = 0; j <= radialSegments; j++) {
        const x = radialCos[j] * radiusX;
        const y = radialSin[j] * radiusY;

        const index = (i * stride + j) * 3;

        positions[index] =
          center.x + normal.x * x + binormal.x * y;

        positions[index + 1] =
          center.y + normal.y * x + binormal.y * y;

        positions[index + 2] =
          center.z + normal.z * x + binormal.z * y;
      }
    }

    attribute.needsUpdate = true;

    normalData.fill(0);

    for (let i = 0; i < triangles.length; i += 3) {
      const a = triangles[i] * 3;
      const b = triangles[i + 1] * 3;
      const c = triangles[i + 2] * 3;

      const cbx = positions[c] - positions[b];
      const cby = positions[c + 1] - positions[b + 1];
      const cbz = positions[c + 2] - positions[b + 2];

      const abx = positions[a] - positions[b];
      const aby = positions[a + 1] - positions[b + 1];
      const abz = positions[a + 2] - positions[b + 2];

      const nx = cby * abz - cbz * aby;
      const ny = cbz * abx - cbx * abz;
      const nz = cbx * aby - cby * abx;

      normalData[a] += nx;
      normalData[a + 1] += ny;
      normalData[a + 2] += nz;

      normalData[b] += nx;
      normalData[b + 1] += ny;
      normalData[b + 2] += nz;

      normalData[c] += nx;
      normalData[c + 1] += ny;
      normalData[c + 2] += nz;
    }

    for (let i = 0; i < normalData.length; i += 3) {
      const x = normalData[i];
      const y = normalData[i + 1];
      const z = normalData[i + 2];

      const length = Math.sqrt(x * x + y * y + z * z) || 1;

      normalData[i] = x / length;
      normalData[i + 1] = y / length;
      normalData[i + 2] = z / length;
    }

    for (let i = 0; i <= segments; i++) {
      const first = i * stride * 3;
      const last = first + radialSegments * 3;

      const x = normalData[first] + normalData[last];
      const y = normalData[first + 1] + normalData[last + 1];
      const z = normalData[first + 2] + normalData[last + 2];

      const length = Math.sqrt(x * x + y * y + z * z) || 1;

      normalData[first] = normalData[last] = x / length;
      normalData[first + 1] = normalData[last + 1] = y / length;
      normalData[first + 2] = normalData[last + 2] = z / length;
    }

    normalAttribute.needsUpdate = true;
  }

  return {
    geometry,
    update,
  };
}