"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { SceneBoundary } from "./SceneBoundary";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => null,
});

export function SceneMount() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => setEnabled(true), 320);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="scene-backdrop absolute inset-0" />
      <div
        className={`scene-orb absolute left-1/2 top-[16%] h-[55vmin] w-[55vmin] -translate-x-1/2 rounded-full transition-opacity duration-1000 md:left-[63%] ${
          enabled ? "opacity-40" : "opacity-90"
        }`}
      />
      <div className="technical-grid absolute inset-0 opacity-50" />

      {enabled ? (
        <SceneBoundary>
          <SceneCanvas />
        </SceneBoundary>
      ) : null}

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,9,0.08)_0%,rgba(6,7,9,0.18)_45%,rgba(6,7,9,0.82)_100%)]" />
    </div>
  );
}
