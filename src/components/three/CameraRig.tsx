"use client";

/* eslint-disable react-hooks/immutability -- React Three Fiber updates the camera and vectors imperatively every frame by design. */

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { CAMERA_PATH } from "./path";

export function CameraRig() {
  const { camera, size } = useThree();
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const targetPosition = useMemo(() => new THREE.Vector3(), []);
  const lookAt = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;

    camera.position.set(0, 0, 16);
    camera.fov = size.width < 768 ? 58 : 44;
    camera.near = 0.1;
    camera.far = 90;
    camera.updateProjectionMatrix();
  }, [camera, size.width]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((_, delta) => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const rawProgress =
      scrollable > 0 ? window.scrollY / scrollable : 0;

    progress.current = THREE.MathUtils.damp(
      progress.current,
      THREE.MathUtils.clamp(rawProgress, 0, 1),
      3.2,
      delta,
    );

    const travel = Math.min(progress.current * 0.94, 0.94);
    const lookProgress = Math.min(travel + 0.06, 1);

    CAMERA_PATH.getPointAt(travel, targetPosition);
    CAMERA_PATH.getPointAt(lookProgress, lookAt);

    const isMobile = size.width < 768;
    const pointerStrength = isMobile ? 0.28 : 0.7;

    targetPosition.x += pointer.current.x * pointerStrength;
    targetPosition.y -= pointer.current.y * pointerStrength * 0.6;

    const damping = 1 - Math.exp(-5 * delta);
    camera.position.lerp(targetPosition, damping);

    lookAt.x += pointer.current.x * (isMobile ? 0.35 : 1);
    lookAt.y -= pointer.current.y * (isMobile ? 0.25 : 0.7);

    camera.lookAt(lookAt);
  });

  return null;
}
