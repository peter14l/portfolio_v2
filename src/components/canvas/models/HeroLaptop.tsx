"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getBandProgress, getBandVisibility, scrollStore } from "@/lib/scrollStore";
import { useSlotAsset } from "./useSlotAsset";

export function HeroLaptop() {
  const rootRef = useRef<THREE.Group>(null);
  const { asset, baseTransforms, normalizedScale } = useSlotAsset("hero", 1.65);

  useFrame((state, delta) => {
    const group = rootRef.current;
    if (!group || !asset) return;

    const { progress, pointerX, pointerY, reducedMotion, isMobile } = scrollStore;
    const visibility = getBandVisibility(progress, 0.0, 0.22, 0.08);
    group.visible = visibility > 0.01;
    if (!group.visible) return;

    const bandP = reducedMotion ? 0 : getBandProgress(progress, 0.0, 0.22);

    // Station Z = 0 on the studio workbench
    const targetX = isMobile ? 0 : 0.92;
    const targetY = isMobile ? 0.65 : -0.2;
    const floatY = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.1) * 0.04;

    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 1 - Math.exp(-6 * delta));
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      targetY + floatY,
      1 - Math.exp(-6 * delta)
    );
    group.position.z = 0;

    const s = normalizedScale.current * (isMobile ? 0.78 : 1);
    group.scale.setScalar(s);

    // Subtle cursor parallax + scroll pitch
    const parallaxX = reducedMotion ? 0 : pointerY * 0.08;
    const parallaxY = reducedMotion ? 0 : pointerX * 0.12;
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      0.24 + bandP * 0.18 + parallaxX,
      1 - Math.exp(-5 * delta)
    );
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      -0.42 + bandP * 0.32 + parallaxY,
      1 - Math.exp(-5 * delta)
    );

    // Gradual, damped Y-axis separation of named sub-groups
    const explode = Math.pow(bandP, 1.35);
    const partLerp = 1 - Math.exp(-3.6 * delta);
    const offsets: Record<string, number> = {
      mainboard_pcb: -0.28 * explode,
      storage_bay: -0.10 * explode,
      thermal_assembly: 0.10 * explode,
      keyboard_deck: 0.28 * explode,
      lid_display: 0.48 * explode,
    };

    for (const [name, yDelta] of Object.entries(offsets)) {
      const obj = asset.namedGroups[name];
      const base = baseTransforms.current[name];
      if (!obj || !base) continue;

      obj.position.y = THREE.MathUtils.lerp(obj.position.y, base.position.y + yDelta, partLerp);
      if (name === "lid_display") {
        obj.rotation.x = THREE.MathUtils.lerp(obj.rotation.x, base.rotation.x - explode * 0.36, partLerp);
      }
    }
  });

  if (!asset) return null;

  return (
    <group ref={rootRef} position={[1.15, -0.1, 0]}>
      <primitive object={asset.scene} />
    </group>
  );
}
