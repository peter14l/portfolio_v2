"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { useSlotAsset } from "./useSlotAsset";
import { updateProjectSlotTransform } from "./ProjectArtifactBase";

export function Project02ViewportMonolith() {
  const rootRef = useRef<THREE.Group>(null);
  const { asset, baseTransforms, normalizedScale } = useSlotAsset("project_02", 1.45);

  useFrame((_, delta) => {
    const group = rootRef.current;
    if (!group || !asset) return;

    const { visible, bandP } = updateProjectSlotTransform(
      group,
      normalizedScale.current,
      0.55,
      0.65,
      delta
    );
    if (!visible) return;

    // Fan out depth-stacked tab planes along Z-axis
    const fan = Math.sin(bandP * Math.PI);
    const tabs: [string, number][] = [
      ["tab_back", 0.12],
      ["tab_mid", 0.34],
      ["tab_front", 0.58],
    ];

    for (const [name, zDelta] of tabs) {
      const tab = asset.namedGroups[name];
      const base = baseTransforms.current[name];
      if (tab && base) {
        tab.position.z = base.position.z + fan * zDelta;
      }
    }
  });

  if (!asset) return null;

  return (
    <group ref={rootRef} visible={false}>
      <primitive object={asset.scene} />
    </group>
  );
}
