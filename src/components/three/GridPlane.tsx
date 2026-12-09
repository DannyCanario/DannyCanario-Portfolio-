"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform vec3 uColor;

  void main() {
    vec2 gridUv = vUv * 90.0;
    vec2 grid = abs(fract(gridUv - 0.5) - 0.5) / fwidth(gridUv);
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    float distanceToCenter = distance(vUv, vec2(0.5));
    float fade = smoothstep(0.52, 0.06, distanceToCenter);

    gl_FragColor = vec4(uColor, line * fade * 0.16);

    if (gl_FragColor.a < 0.005) discard;
  }
`;

export function GridPlane() {
  const material = useRef<THREE.ShaderMaterial>(null);

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uColor: { value: new THREE.Color("#c9ff4d") },
        },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    [],
  );

  useFrame((state) => {
    if (!material.current) return;
    material.current.uniforms.uColor.value.setHSL(
      0.22,
      1,
      0.65 + Math.sin(state.clock.elapsedTime * 0.3) * 0.03,
    );
  });

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -5.2, -14]}
      frustumCulled={false}
    >
      <planeGeometry args={[130, 130, 1, 1]} />
      <primitive ref={material} object={shaderMaterial} attach="material" />
    </mesh>
  );
}
