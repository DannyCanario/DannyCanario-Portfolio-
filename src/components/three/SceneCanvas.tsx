"use client";

import { Canvas } from "@react-three/fiber";

import { Experience } from "./Experience";

export default function SceneCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 16], fov: 44, near: 0.1, far: 90 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      frameloop="always"
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Experience />
    </Canvas>
  );
}
