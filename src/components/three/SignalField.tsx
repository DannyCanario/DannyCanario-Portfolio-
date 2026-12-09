"use client";

/* eslint-disable react-hooks/immutability -- shader uniforms are mutable Three.js values updated inside useFrame. */

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

import { CAMERA_PATH, offsetFromPath } from "./path";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vFade;

  void main() {
    vec3 transformed = position;
    float drift = sin(uTime * 0.16 + aPhase) * 0.22;
    transformed.x += drift;
    transformed.y += cos(uTime * 0.12 + aPhase * 1.4) * 0.18;

    vec4 modelViewPosition = modelViewMatrix * vec4(transformed, 1.0);
    float distanceToCamera = max(-modelViewPosition.z, 0.001);

    gl_Position = projectionMatrix * modelViewPosition;
    gl_PointSize = clamp(
      aScale * uPixelRatio * (180.0 / distanceToCamera),
      0.5,
      46.0
    );

    vColor = aColor;
    vFade =
      smoothstep(0.4, 2.6, distanceToCamera) *
      (1.0 - smoothstep(30.0, 52.0, distanceToCamera));
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vFade;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float distanceToCenter = length(centered);
    float core = smoothstep(0.5, 0.02, distanceToCenter);
    float alpha = pow(core, 1.8) * vFade;

    if (alpha < 0.01) discard;

    gl_FragColor = vec4(vColor, alpha);
  }
`;

function buildParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);

  const bone = new THREE.Color("#ece8df");
  const accent = new THREE.Color("#c9ff4d");
  const point = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const side = new THREE.Vector3();
  const vertical = new THREE.Vector3();

  for (let index = 0; index < count; index += 1) {
    const t = Math.random();
    const radius =
      Math.random() < 0.68
        ? 0.8 + Math.random() * 4.2
        : 4.5 + Math.random() * 10;
    const angle = Math.random() * Math.PI * 2;

    CAMERA_PATH.getPointAt(t, point);
    CAMERA_PATH.getTangentAt(t, tangent);

    side.crossVectors(tangent, up);
    if (side.lengthSq() < 0.0001) side.set(1, 0, 0);
    side.normalize();
    vertical.crossVectors(side, tangent).normalize();

    point.addScaledVector(side, Math.cos(angle) * radius);
    point.addScaledVector(vertical, Math.sin(angle) * radius * 0.72);

    positions[index * 3] = point.x;
    positions[index * 3 + 1] = point.y;
    positions[index * 3 + 2] = point.z;

    const isAccent = Math.random() < 0.11;
    const color = isAccent ? accent : bone;
    const variation = 0.7 + Math.random() * 0.3;

    colors[index * 3] = color.r * variation;
    colors[index * 3 + 1] = color.g * variation;
    colors[index * 3 + 2] = color.b * variation;

    scales[index] =
      Math.random() < 0.06 ? 3.5 + Math.random() * 3.5 : 0.6 + Math.random() * 1.9;
    phases[index] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geometry.computeBoundingSphere();

  return geometry;
}

const currentSpecs = [
  { radius: 2.8, phase: 0.2, color: "#c9ff4d", opacity: 0.2 },
  { radius: 3.6, phase: 2.1, color: "#ece8df", opacity: 0.09 },
  { radius: 4.8, phase: 4.4, color: "#c9ff4d", opacity: 0.1 },
  { radius: 6.4, phase: 1.2, color: "#ece8df", opacity: 0.06 },
  { radius: 8.2, phase: 3.5, color: "#c9ff4d", opacity: 0.05 },
];

function buildCurrents() {
  return currentSpecs.map((spec) => {
    const points = Array.from({ length: 96 }, (_, index) => {
      const t = index / 95;
      return offsetFromPath(
        t,
        spec.radius,
        spec.phase + t * Math.PI * 2.2,
        0.55,
      );
    });

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: new THREE.Color(spec.color),
      transparent: true,
      opacity: spec.opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const line = new THREE.Line(geometry, material);
    line.frustumCulled = false;
    return line;
  });
}

export function SignalField() {
  const { size, gl } = useThree();

  const count = size.width < 640 ? 850 : size.width < 1100 ? 1500 : 2800;

  const geometry = useMemo(() => buildParticles(count), [count]);
  const currents = useMemo(() => buildCurrents(), []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    [gl],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useEffect(() => {
    return () => {
      currents.forEach((line) => {
        line.geometry.dispose();
        (line.material as THREE.Material).dispose();
      });
    };
  }, [currents]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <group>
      <points geometry={geometry} material={material} frustumCulled={false} />
      {currents.map((line, index) => (
        <primitive key={index} object={line} />
      ))}
    </group>
  );
}
