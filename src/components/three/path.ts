import * as THREE from "three";

export const CAMERA_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 0, 16),
    new THREE.Vector3(2.6, 0.5, 10),
    new THREE.Vector3(-2.6, -0.3, 4),
    new THREE.Vector3(2.2, 0.7, -4),
    new THREE.Vector3(-1.8, 0.3, -12),
    new THREE.Vector3(1.2, -0.6, -20),
    new THREE.Vector3(0, 0.4, -30),
  ],
  false,
  "catmullrom",
  0.42,
);

const UP = new THREE.Vector3(0, 1, 0);

/**
 * Returns a point offset from the camera path, using a stable frame so the
 * surrounding particle tunnel and current lines keep a consistent shape.
 */
export function offsetFromPath(
  t: number,
  radius: number,
  angle: number,
  verticalScale = 0.7,
): THREE.Vector3 {
  const point = CAMERA_PATH.getPointAt(THREE.MathUtils.clamp(t, 0, 1));
  const tangent = CAMERA_PATH.getTangentAt(THREE.MathUtils.clamp(t, 0, 1));

  const side = new THREE.Vector3().crossVectors(tangent, UP);
  if (side.lengthSq() < 0.0001) side.set(1, 0, 0);
  side.normalize();

  const vertical = new THREE.Vector3().crossVectors(side, tangent).normalize();

  point.addScaledVector(side, Math.cos(angle) * radius);
  point.addScaledVector(vertical, Math.sin(angle) * radius * verticalScale);

  return point;
}
