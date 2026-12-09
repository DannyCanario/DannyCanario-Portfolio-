"use client";

import { Edges } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Slabs() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.elapsedTime;
    group.current.rotation.y = 0.45 + Math.sin(time * 0.12) * 0.12;
    group.current.position.y = 1.4 + Math.sin(time * 0.35) * 0.18;
  });

  return (
    <group ref={group} position={[-3.9, 1.4, -1.8]} rotation={[0.12, 0.5, -0.05]}>
      {[
        { y: 0, x: 0, z: 0, size: [3.6, 0.08, 2.4] as const },
        { y: 0.55, x: -0.24, z: 0.18, size: [3.1, 0.08, 2] as const },
        { y: 1.1, x: 0.28, z: -0.12, size: [2.6, 0.08, 1.7] as const },
      ].map((slab, index) => (
        <mesh
          key={index}
          position={[slab.x, slab.y, slab.z]}
          rotation={[0, index * 0.06, 0]}
        >
          <boxGeometry args={slab.size} />
          <meshBasicMaterial color="#0b0e12" />
          <Edges
            color={index === 2 ? "#c9ff4d" : "#7b8a5b"}
            threshold={15}
          />
        </mesh>
      ))}

      <mesh position={[1.55, 0.55, 1.05]}>
        <boxGeometry args={[0.035, 1.7, 0.035]} />
        <meshBasicMaterial color="#c9ff4d" transparent opacity={0.8} />
      </mesh>

      <pointLight
        position={[0, 0.6, 0]}
        color="#c9ff4d"
        intensity={3}
        distance={7}
        decay={2}
      />
    </group>
  );
}

function DataMatrix() {
  const group = useRef<THREE.Group>(null);

  const cells = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        x: ((index % 4) - 1.5) * 0.58,
        z: (Math.floor(index / 4) - 1.5) * 0.58,
        height: 0.25 + ((index * 7) % 5) * 0.2,
        accent: index === 2 || index === 7 || index === 13,
      })),
    [],
  );

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.elapsedTime;
    group.current.rotation.y = -0.6 + Math.sin(time * 0.1) * 0.1;
    group.current.position.y = -0.9 + Math.cos(time * 0.4) * 0.12;
  });

  return (
    <group ref={group} position={[3.3, -0.9, -12.5]} rotation={[0, -0.6, 0]}>
      <mesh position={[0, -0.02, 0]}>
        <boxGeometry args={[2.7, 0.04, 2.7]} />
        <meshBasicMaterial color="#0a0d11" />
        <Edges color="#4b5544" threshold={15} />
      </mesh>

      {cells.map((cell, index) => (
        <mesh
          key={index}
          position={[cell.x, cell.height / 2, cell.z]}
          scale={[1, cell.height, 1]}
        >
          <boxGeometry args={[0.34, 1, 0.34]} />
          <meshBasicMaterial
            color={cell.accent ? "#c9ff4d" : "#10141a"}
            transparent={cell.accent}
            opacity={cell.accent ? 0.85 : 1}
          />
          <Edges
            color={cell.accent ? "#eaffb0" : "#66705a"}
            threshold={15}
          />
        </mesh>
      ))}

      <pointLight
        position={[0, 0.8, 0]}
        color="#c9ff4d"
        intensity={2.5}
        distance={6}
        decay={2}
      />
    </group>
  );
}

function Portal() {
  const group = useRef<THREE.Group>(null);

  const dots = useMemo(
    () =>
      Array.from({ length: 10 }, (_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        return [Math.cos(angle) * 3.2, Math.sin(angle) * 3.2, 0] as const;
      }),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.z += delta * 0.025;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.02;
    group.current.scale.setScalar(pulse);
  });

  return (
    <group ref={group} position={[0, 0.9, -35]} rotation={[0, 0, 0]}>
      <mesh>
        <torusGeometry args={[3.2, 0.018, 6, 220]} />
        <meshBasicMaterial
          color="#c9ff4d"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[0, 0, 0.4]}>
        <torusGeometry args={[2.45, 0.008, 6, 180]} />
        <meshBasicMaterial color="#ece8df" transparent opacity={0.24} />
      </mesh>

      <mesh>
        <torusGeometry args={[3.75, 0.006, 6, 160]} />
        <meshBasicMaterial color="#ece8df" transparent opacity={0.12} />
      </mesh>

      {dots.map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]}>
          <sphereGeometry args={[index % 3 === 0 ? 0.05 : 0.025, 8, 8]} />
          <meshBasicMaterial
            color={index % 3 === 0 ? "#c9ff4d" : "#ece8df"}
            transparent
            opacity={index % 3 === 0 ? 0.9 : 0.4}
          />
        </mesh>
      ))}

      <pointLight
        color="#c9ff4d"
        intensity={8}
        distance={16}
        decay={2}
      />
    </group>
  );
}

export function Stations() {
  return (
    <group>
      <Slabs />
      <DataMatrix />
      <Portal />
    </group>
  );
}
