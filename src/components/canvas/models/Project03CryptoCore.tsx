"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { useSlotAsset } from "./useSlotAsset";
import { updateProjectSlotTransform } from "./ProjectArtifactBase";

export function Project03CryptoCore() {
  const rootRef = useRef<THREE.Group>(null);
  const { asset, baseTransforms, normalizedScale } = useSlotAsset("project_03", 1.45);

  useFrame((state, delta) => {
    const group = rootRef.current;
    if (!group || !asset) return;

    const { visible, bandP } = updateProjectSlotTransform(
      group,
      normalizedScale.current,
      0.65,
      0.75,
      delta
    );
    if (!visible) return;

    const t = state.clock.elapsedTime;
    const ringA = asset.namedGroups["ring_a"];
    const ringB = asset.namedGroups["ring_b"];
    const cage = asset.namedGroups["outer_cage"];
    const cageBase = baseTransforms.current["outer_cage"];

    if (ringA) {
      ringA.rotation.y = t * 0.7 + bandP * 2.4;
      ringA.rotation.x = 0.45;
    }
    if (ringB) {
      ringB.rotation.y = -t * 0.7 - bandP * 2.4;
      ringB.rotation.z = 0.45;
    }
    if (cage && cageBase) {
      const expand = 1 + Math.sin(bandP * Math.PI) * 0.16;
      cage.scale.copy(cageBase.scale).multiplyScalar(expand);
    }
  });

  if (!asset) return null;

  return (
    <group ref={rootRef} visible={false}>
      <primitive object={asset.scene} />
    </group>
  );
}
