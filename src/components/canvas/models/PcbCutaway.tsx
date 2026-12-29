"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getBandProgress, getBandVisibility, scrollStore } from "@/lib/scrollStore";
import { useSlotAsset } from "./useSlotAsset";

export function PcbCutaway() {
  const rootRef = useRef<THREE.Group>(null);
  const { asset, normalizedScale } = useSlotAsset("pcb", 1.55);
  const emissiveMaterials = useRef<THREE.MeshStandardMaterial[]>([]);

  useEffect(() => {
    if (!asset) return;
    const mats: THREE.MeshStandardMaterial[] = [];

    for (const targetName of ["bus_traces", "die_core"]) {
      const obj = asset.namedGroups[targetName];
      if (!obj) continue;
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          if (mesh.material instanceof THREE.MeshStandardMaterial) {
            const cloned = mesh.material.clone();
            cloned.emissive = new THREE.Color("#38BDF8");
            cloned.emissiveIntensity = 0.25;
            mesh.material = cloned;
            mats.push(cloned);
          }
        }
      });
    }

    emissiveMaterials.current = mats;
  }, [asset]);

  useFrame((state, delta) => {
    const group = rootRef.current;
    if (!group || !asset) return;

    const { progress, pointerX, pointerY, reducedMotion, isMobile } = scrollStore;
    const visibility = getBandVisibility(progress, 0.45, 0.78, 0.08);
    group.visible = visibility > 0.01;
    if (!group.visible) return;

    const bandP = reducedMotion ? 0.5 : getBandProgress(progress, 0.45, 0.78);

    // Station Z = -14 on the studio glide
    const targetX = isMobile ? 0 : 0.95;
    const targetY = isMobile ? 0.65 : -0.15;

    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 1 - Math.exp(-6 * delta));
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 1 - Math.exp(-6 * delta));
    group.position.z = -14;

    const s = normalizedScale.current * (isMobile ? 0.76 : 1) * (0.85 + visibility * 0.15);
    group.scale.setScalar(s);

    // Dramatic low-angle macro pass
    const targetRotX = 0.55 - bandP * 0.25 + (reducedMotion ? 0 : pointerY * 0.06);
    const targetRotY = -0.6 + bandP * 1.15 + (reducedMotion ? 0 : pointerX * 0.1);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 1 - Math.exp(-5 * delta));
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 1 - Math.exp(-5 * delta));

    // Emissive pulse ramp synced to scroll progress
    const pulse = reducedMotion ? 1.2 : 0.4 + Math.sin(bandP * Math.PI) * 1.6 + Math.sin(state.clock.elapsedTime * 3.0) * 0.2;
    for (const mat of emissiveMaterials.current) {
      mat.emissiveIntensity = Math.max(0.2, pulse);
    }
  });

  if (!asset) return null;

  return (
    <group ref={rootRef} position={[0.95, -0.1, 0]} visible={false}>
      <primitive object={asset.scene} />
    </group>
  );
}
