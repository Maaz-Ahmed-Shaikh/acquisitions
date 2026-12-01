"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import { TechUniverseScene } from "./TechUniverseScene";

export function TechCanvas({
  reducedMotion,
  onSelect,
}: {
  reducedMotion: boolean;
  onSelect?: (label: string | null) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.4, 5.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <TechUniverseScene
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.35}
        />
      </Suspense>
    </Canvas>
  );
}
