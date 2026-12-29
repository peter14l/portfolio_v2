"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PROJECTS } from "@/data/projects";
import { getBandVisibility, scrollStore } from "@/lib/scrollStore";

interface RepoFolder3DProps {
  activeIndex: number;
  onSelectProject: (index: number) => void;
}

export function RepoFolder3D({
  activeIndex,
  onSelectProject,
}: RepoFolder3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const cardRefs = useRef<(THREE.Group | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const count = PROJECTS.length;

  // Staggered tab X positions across 5 columns so all 10 tabs are easy to spot & click
  const tabOffsets = useMemo(
    () => PROJECTS.map((_, i) => -0.56 + (i % 5) * 0.28),
    []
  );

  useFrame((_, delta) => {
    const group = rootRef.current;
    if (!group) return;

    const { progress, pointerX, pointerY, reducedMotion, isMobile } = scrollStore;
    const visibility = getBandVisibility(progress, 0.45, 0.76, 0.06);
    group.visible = visibility > 0.01;
    if (!group.visible) return;

    const targetX = isMobile ? 0 : -0.92;
    const targetY = isMobile ? 0.52 : -0.26;

    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 1 - Math.exp(-6 * delta));
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 1 - Math.exp(-6 * delta));
    group.position.z = -30;

    const s = isMobile ? 0.82 : 1.05;
    group.scale.setScalar(s);

    // Subtle interactive folder orientation toward camera
    const targetRotY = 0.36 + (reducedMotion ? 0 : pointerX * 0.14);
    const targetRotX = 0.16 + (reducedMotion ? 0 : pointerY * 0.07);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 1 - Math.exp(-5 * delta));
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 1 - Math.exp(-5 * delta));

    // Animate each of the 10 3D file cards inside the folder
    const cardDamp = 1 - Math.exp(-9 * delta);
    for (let i = 0; i < count; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;

      const isActive = i === activeIndex;
      const isHovered = i === hoveredIdx && !isActive;

      const baseZ = -0.45 + (i / (count - 1)) * 0.9;
      const targetCardY = isActive ? 0.62 : isHovered ? 0.18 : 0;
      const targetCardZ = isActive ? baseZ + 0.22 : baseZ;
      const targetCardRotX = isActive ? 0.08 : 0;

      card.position.y = THREE.MathUtils.lerp(card.position.y, targetCardY, cardDamp);
      card.position.z = THREE.MathUtils.lerp(card.position.z, targetCardZ, cardDamp);
      card.rotation.x = THREE.MathUtils.lerp(card.rotation.x, targetCardRotX, cardDamp);
    }
  });

  return (
    <group ref={rootRef} position={[-0.92, -0.26, -30]} visible={false}>
      {/* Back anodized folder spine */}
      <mesh position={[0, 0.28, -0.56]}>
        <boxGeometry args={[1.64, 1.05, 0.05]} />
        <meshStandardMaterial color="#181A1F" metalness={0.72} roughness={0.32} />
      </mesh>

      {/* Bottom tray base */}
      <mesh position={[0, -0.26, 0]}>
        <boxGeometry args={[1.66, 0.06, 1.2]} />
        <meshStandardMaterial color="#121418" metalness={0.75} roughness={0.35} />
      </mesh>

      {/* Side rails */}
      <mesh position={[-0.81, 0.04, 0]}>
        <boxGeometry args={[0.04, 0.56, 1.16]} />
        <meshStandardMaterial color="#1E2026" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0.81, 0.04, 0]}>
        <boxGeometry args={[0.04, 0.56, 1.16]} />
        <meshStandardMaterial color="#1E2026" metalness={0.7} roughness={0.35} />
      </mesh>

      {/* Translucent frosted glass front pocket */}
      <mesh position={[0, 0.04, 0.58]}>
        <boxGeometry args={[1.64, 0.58, 0.03]} />
        <meshPhysicalMaterial
          color="#D8E0E8"
          roughness={0.16}
          metalness={0.05}
          transmission={0.68}
          ior={1.48}
          thickness={0.15}
          transparent
        />
      </mesh>

      {/* Copper accent trim on front pocket */}
      <mesh position={[0, -0.21, 0.60]}>
        <boxGeometry args={[1.56, 0.025, 0.015]} />
        <meshStandardMaterial color="#D17A4B" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* 10 Interactive 3D Repo File Cards */}
      {PROJECTS.map((proj, idx) => {
        const isActive = idx === activeIndex;
        const isHovered = idx === hoveredIdx;
        const baseZ = -0.45 + (idx / (count - 1)) * 0.9;

        return (
          <group
            key={proj.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            position={[0, 0, baseZ]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProject(idx);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredIdx(idx);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHoveredIdx((prev) => (prev === idx ? null : prev));
              document.body.style.cursor = "auto";
            }}
          >
            {/* Main 3D file card body */}
            <mesh position={[0, 0.16, 0]}>
              <boxGeometry args={[1.48, 0.82, 0.025]} />
              <meshStandardMaterial
                color={isActive ? "#262932" : isHovered ? "#20232B" : "#1A1C22"}
                metalness={0.55}
                roughness={0.38}
              />
            </mesh>

            {/* Top index tab */}
            <mesh position={[tabOffsets[idx], 0.61, 0]}>
              <boxGeometry args={[0.25, 0.09, 0.025]} />
              <meshStandardMaterial
                color={isActive ? "#D17A4B" : isHovered ? "#38BDF8" : "#2D313B"}
                emissive={isActive ? "#D17A4B" : isHovered ? "#38BDF8" : "#000000"}
                emissiveIntensity={isActive ? 0.55 : isHovered ? 0.45 : 0}
                metalness={0.4}
                roughness={0.3}
              />
            </mesh>

            {/* Accent data stripe on face of the file */}
            <mesh position={[0, 0.36, 0.016]}>
              <boxGeometry args={[1.28, 0.022, 0.008]} />
              <meshStandardMaterial
                color={proj.accent}
                emissive={proj.accent}
                emissiveIntensity={isActive ? 1.25 : 0.2}
              />
            </mesh>

            {/* Subtle etched lines representing repo file metadata */}
            <mesh position={[-0.18, 0.16, 0.015]}>
              <boxGeometry args={[0.92, 0.025, 0.006]} />
              <meshStandardMaterial color="#4B505C" roughness={0.5} />
            </mesh>
            <mesh position={[-0.32, 0.06, 0.015]}>
              <boxGeometry args={[0.64, 0.02, 0.006]} />
              <meshStandardMaterial color="#383C46" roughness={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
