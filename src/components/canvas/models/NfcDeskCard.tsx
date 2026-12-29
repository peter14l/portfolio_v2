"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getBandProgress, getBandVisibility, scrollStore } from "@/lib/scrollStore";
import { useSlotAsset } from "./useSlotAsset";

interface NfcDeskCardProps {
  onCardClick?: () => void;
}

export function NfcDeskCard({ onCardClick }: NfcDeskCardProps) {
  const rootRef = useRef<THREE.Group>(null);
  const { asset, normalizedScale } = useSlotAsset("nfc_card", 1.35);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    const group = rootRef.current;
    if (!group || !asset) return;

    const { progress, pointerX, pointerY, reducedMotion, isMobile } = scrollStore;
    const visibility = getBandVisibility(progress, 0.78, 1.0, 0.06);
    group.visible = visibility > 0.01;
    if (!group.visible) return;

    const bandP = reducedMotion ? 1 : getBandProgress(progress, 0.8, 0.96);

    // Station Z = -23.5 near the footer
    const targetY = isMobile ? 0.72 : 0.3;
    group.position.x = THREE.MathUtils.lerp(group.position.x, 0.85, 1 - Math.exp(-6 * delta));
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 1 - Math.exp(-6 * delta));
    group.position.z = THREE.MathUtils.lerp(
      group.position.z,
      -23.5 + (hovered ? 0.25 : 0),
      1 - Math.exp(-8 * delta)
    );

    const s = normalizedScale.current * (isMobile ? 0.82 : 1) * (hovered ? 1.04 : 1);
    group.scale.setScalar(THREE.MathUtils.lerp(group.scale.x, s, 1 - Math.exp(-8 * delta)));

    // 180-degree flip on entry + interactive pointer tilt
    const flipY = Math.PI * (1 - Math.min(1, bandP * 1.35));
    const tiltY = reducedMotion ? 0 : pointerX * 0.35;
    const tiltX = reducedMotion ? 0 : -pointerY * 0.25;

    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      flipY + tiltY,
      1 - Math.exp(-6 * delta)
    );
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      0.12 + tiltX,
      1 - Math.exp(-6 * delta)
    );
  });

  if (!asset) return null;

  return (
    <group
      ref={rootRef}
      visible={false}
      onClick={(e) => {
        e.stopPropagation();
        onCardClick?.();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <primitive object={asset.scene} />
    </group>
  );
}
