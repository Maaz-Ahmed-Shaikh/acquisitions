"use client";

import { Billboard, Float, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

type NodeDef = {
  id: string;
  label: string;
  position: [number, number, number];
  color: string;
};

const NODES: NodeDef[] = [
  { id: "aws", label: "AWS", position: [1.8, 0.9, 0.4], color: "#e8a35a" },
  { id: "docker", label: "Docker", position: [-1.9, 0.6, 0.8], color: "#2ec4b6" },
  { id: "k8s", label: "Kubernetes", position: [0.2, 1.5, -0.6], color: "#7adfd4" },
  { id: "node", label: "Node.js", position: [-1.2, -1.1, 0.5], color: "#5fd4a4" },
  { id: "pg", label: "PostgreSQL", position: [1.5, -0.9, -0.3], color: "#6ea8fe" },
  { id: "cicd", label: "CI/CD", position: [-0.3, -0.2, 1.6], color: "#e8a35a" },
  { id: "terraform", label: "Terraform", position: [0.8, 0.1, -1.5], color: "#7c8cff" },
  { id: "linux", label: "Linux", position: [-1.6, 0.2, -1.1], color: "#c5d0de" },
];

function SkillNode({
  node,
  active,
  onHover,
  reducedMotion,
}: {
  node: NodeDef;
  active: boolean;
  onHover: (id: string | null) => void;
  reducedMotion?: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y =
      node.position[1] + Math.sin(t * 1.2 + node.position[0]) * 0.08;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.1}
      floatIntensity={reducedMotion ? 0 : 0.25}
      rotationIntensity={0}
    >
      <group position={node.position}>
        <mesh
          ref={ref}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(node.id);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            onHover(null);
            document.body.style.cursor = "auto";
          }}
          scale={active ? 1.25 : 1}
        >
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={active ? 0.9 : 0.35}
            metalness={0.5}
            roughness={0.25}
          />
        </mesh>
        <Billboard>
          <Text
            position={[0, 0.38, 0]}
            fontSize={0.16}
            color={active ? "#eef3f8" : "#c5d0de"}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.008}
            outlineColor="#05070a"
          >
            {node.label}
          </Text>
        </Billboard>
      </group>
    </Float>
  );
}

function Connections({ activeId }: { activeId: string | null }) {
  const lines = useMemo(() => {
    const center = new THREE.Vector3(0, 0, 0);
    return NODES.map((n) => {
      const points = [center, new THREE.Vector3(...n.position)];
      return {
        id: n.id,
        geo: new THREE.BufferGeometry().setFromPoints(points),
      };
    });
  }, []);

  return (
    <group>
      {lines.map((line) => (
        <lineSegments key={line.id} geometry={line.geo}>
          <lineBasicMaterial
            color={activeId === line.id ? "#2ec4b6" : "#1a2330"}
            transparent
            opacity={activeId === line.id ? 0.9 : 0.45}
          />
        </lineSegments>
      ))}
    </group>
  );
}

export function TechUniverseScene({
  reducedMotion = false,
  onSelect,
}: {
  reducedMotion?: boolean;
  onSelect?: (label: string | null) => void;
}) {
  const [active, setActive] = useState<string | null>(null);
  const hub = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!hub.current || reducedMotion) return;
    hub.current.rotation.y += delta * 0.2;
  });

  return (
    <group>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 2, 3]} intensity={1.2} color="#2ec4b6" />
      <pointLight position={[-3, -1, -2]} intensity={0.8} color="#e8a35a" />

      <mesh ref={hub}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#121820"
          emissive="#1a8f85"
          emissiveIntensity={0.55}
          metalness={0.8}
          roughness={0.2}
          wireframe
        />
      </mesh>

      <Connections activeId={active} />

      {NODES.map((node) => (
        <SkillNode
          key={node.id}
          node={node}
          active={active === node.id}
          reducedMotion={reducedMotion}
          onHover={(id) => {
            setActive(id);
            const label = NODES.find((n) => n.id === id)?.label ?? null;
            onSelect?.(label);
          }}
        />
      ))}
    </group>
  );
}
