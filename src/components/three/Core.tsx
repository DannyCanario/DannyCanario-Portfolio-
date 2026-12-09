"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function createGlowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");
  if (!context) return null;

  const gradient = context.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.28, "rgba(255,255,255,0.42)");
  gradient.addColorStop(0.62, "rgba(255,255,255,0.08)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  return texture;
}

export function Core() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const texture = useMemo(() => createGlowTexture(), []);
  const { size } = useThree();
  const isMobile = size.width < 768;

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.055;
    }

    if (inner.current) {
      inner.current.rotation.y -= delta * 0.08;
      inner.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.16) * 0.12;
    }
  });

  return (
    <group
      ref={group}
      position={isMobile ? [1.1, 1.7, -2] : [4.7, 0.4, 0.5]}
      scale={isMobile ? 0.68 : 1}
    >
      {texture ? (
        <sprite scale={[14, 14, 1]}>
          <spriteMaterial
            map={texture}
            color="#c9ff4d"
            transparent
            opacity={0.38}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </sprite>
      ) : null}

      <group ref={inner}>
        <mesh>
          <icosahedronGeometry args={[2.15, 1]} />
          <meshBasicMaterial
            color="#6c745c"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[1.32, 0]} />
          <meshBasicMaterial color="#090c08" />
        </mesh>

        <mesh scale={1.015}>
          <icosahedronGeometry args={[1.32, 0]} />
          <meshBasicMaterial
            color="#c9ff4d"
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>
      </group>

      {[2.9, 3.45, 4.05].map((radius, index) => (
        <mesh
          key={radius}
          rotation={[
            Math.PI / 2 + index * 0.22,
            index * 0.6,
            index * 0.35,
          ]}
        >
          <torusGeometry args={[radius, 0.007, 6, 220]} />
          <meshBasicMaterial
            color={index === 0 ? "#c9ff4d" : "#ece8df"}
            transparent
            opacity={index === 0 ? 0.5 : 0.14}
            blending={index === 0 ? THREE.AdditiveBlending : THREE.NormalBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
