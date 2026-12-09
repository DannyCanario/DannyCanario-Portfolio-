"use client";

import { CameraRig } from "./CameraRig";
import { Core } from "./Core";
import { GridPlane } from "./GridPlane";
import { SignalField } from "./SignalField";
import { Stations } from "./Stations";

export function Experience() {
  return (
    <>
      <fog attach="fog" args={["#060709", 14, 54]} />
      <CameraRig />
      <Core />
      <SignalField />
      <Stations />
      <GridPlane />
    </>
  );
}
