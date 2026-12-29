"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSlotAsset } from "./useSlotAsset";
import { updateProjectSlotTransform } from "./ProjectArtifactBase";

export function Project01MobileStack() {
  const rootRef = useRef<THREE.Group>(null);
  const { asset, baseTransforms, normalizedScale } = useSlotAsset("project_01", 1.45);

  useFrame((state, delta) => {
    const group = rootRef.current;
    if (!group || !asset) return;

    const { visible, bandP } = updateProjectSlotTransform(
      group,
      normalizedScale.current,
      0.45,
      0.55,
      delta
    );
    if (!visible) return;

    // Snap node_ring into alignment as bandP approaches 0.5
    const snap = Math.min(1, bandP * 1.8);
    const nodeRing = asset.namedGroups["node_ring"];
    const ringBase = baseTransforms.current["node_ring"];
    if (nodeRing && ringBase) {
      nodeRing.rotation.z = THREE.MathUtils.lerp(
        ringBase.rotation.z + 0.85,
        ringBase.rotation.z,
        snap
      );
      nodeRing.scale.setScalar(
        ringBase.scale.x * THREE.MathUtils.lerp(1.22, 1.0, snap)
      );
    }

    // Subtle depth float on UI layers
    for (const [name, amp] of [
      ["ui_layer_01", 0.08],
      ["ui_layer_02", 0.16],
    ] as const) {
      const layer = asset.namedGroups[name];
      const base = baseTransforms.current[name];
      if (layer && base) {
        layer.position.z =
          base.position.z +
          Math.sin(bandP * Math.PI) * amp +
          Math.sin(state.clock.elapsedTime * 1.4) * 0.015;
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
