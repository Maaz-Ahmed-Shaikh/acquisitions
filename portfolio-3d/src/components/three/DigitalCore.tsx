"use client";

import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type DigitalCoreProps = {
  reducedMotion?: boolean;
};

function Ring({
  radius,
  speed,
  color,
  reducedMotion,
}: {
  radius: number;
  speed: number;
  color: string;
  reducedMotion?: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.z += delta * speed;
    ref.current.rotation.x += delta * speed * 0.35;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2.4, 0.2, 0]}>
      <torusGeometry args={[radius, 0.018, 16, 120]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.55}
        metalness={0.7}
        roughness={0.25}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function ParticleField({ reducedMotion }: { reducedMotion?: boolean }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 280;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 1.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!points.current || reducedMotion) return;
    points.current.rotation.y += delta * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#2ec4b6"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/** Abstract MS monogram — extruded bars forming M / S silhouettes */
function MonogramMark() {
  return (
    <group position={[0, 0, 1.15]} scale={0.42}>
      {/* M */}
      <mesh position={[-1.15, 0, 0]}>
        <boxGeometry args={[0.18, 1.6, 0.12]} />
        <meshStandardMaterial
          color="#eef3f8"
          emissive="#2ec4b6"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-0.55, 0, 0]}>
        <boxGeometry args={[0.18, 1.6, 0.12]} />
        <meshStandardMaterial
          color="#eef3f8"
          emissive="#2ec4b6"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-0.85, 0.35, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.18, 0.9, 0.12]} />
        <meshStandardMaterial
          color="#eef3f8"
          emissive="#2ec4b6"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-0.85, 0.35, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.18, 0.9, 0.12]} />
        <meshStandardMaterial
          color="#eef3f8"
          emissive="#2ec4b6"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>

      {/* S — stacked arcs approximated with torus segments */}
      <mesh position={[0.85, 0.35, 0]} rotation={[Math.PI / 2, 0, Math.PI / 6]}>
        <torusGeometry args={[0.42, 0.09, 12, 48, Math.PI * 1.35]} />
        <meshStandardMaterial
          color="#eef3f8"
          emissive="#e8a35a"
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
      <mesh
        position={[0.85, -0.35, 0]}
        rotation={[Math.PI / 2, Math.PI, -Math.PI / 6]}
      >
        <torusGeometry args={[0.42, 0.09, 12, 48, Math.PI * 1.35]} />
        <meshStandardMaterial
          color="#eef3f8"
          emissive="#e8a35a"
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

export function DigitalCore({ reducedMotion = false }: DigitalCoreProps) {
  const core = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!core.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    core.current.rotation.y = t * 0.25;
    core.current.rotation.x = Math.sin(t * 0.35) * 0.12;
  });

  return (
    <group>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 2]} intensity={1.1} color="#eef3f8" />
      <pointLight position={[-3, -2, -2]} intensity={1.4} color="#2ec4b6" />
      <pointLight position={[2, 1, 3]} intensity={0.7} color="#e8a35a" />

      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.35}
        floatIntensity={reducedMotion ? 0 : 0.55}
      >
        <mesh ref={core}>
          <icosahedronGeometry args={[1.05, 1]} />
          <MeshDistortMaterial
            color="#121820"
            emissive="#1a8f85"
            emissiveIntensity={0.45}
            roughness={0.2}
            metalness={0.85}
            distort={reducedMotion ? 0.08 : 0.28}
            speed={reducedMotion ? 0.5 : 1.6}
          />
        </mesh>

        <Ring
          radius={1.45}
          speed={0.35}
          color="#2ec4b6"
          reducedMotion={reducedMotion}
        />
        <Ring
          radius={1.75}
          speed={-0.22}
          color="#7adfd4"
          reducedMotion={reducedMotion}
        />
        <Ring
          radius={1.95}
          speed={0.15}
          color="#e8a35a"
          reducedMotion={reducedMotion}
        />

        <MonogramMark />
      </Float>

      <ParticleField reducedMotion={reducedMotion} />
    </group>
  );
}
