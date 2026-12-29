"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { loadSlotAsset, type AssetSlotId, type LoadedAsset } from "@/lib/assets";

export interface BaseTransform {
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: THREE.Vector3;
}

export function useSlotAsset(slotId: AssetSlotId, targetSize = 2.4) {
  const [asset, setAsset] = useState<LoadedAsset | null>(null);
  const baseTransforms = useRef<Record<string, BaseTransform>>({});
  const normalizedScale = useRef(1);

  useEffect(() => {
    let mounted = true;
    loadSlotAsset(slotId).then((loaded) => {
      if (!mounted) return;

      // Compute normalized scale so every GLB fits predictably in scene units
      const box = new THREE.Box3().setFromObject(loaded.scene);
      const size = new THREE.Vector3();
      box.getSize(size);
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      normalizedScale.current = targetSize / maxDim;

      // Snapshot rest transforms for every named sub-group
      const transforms: Record<string, BaseTransform> = {};
      for (const [name, obj] of Object.entries(loaded.namedGroups)) {
        transforms[name] = {
          position: obj.position.clone(),
          rotation: obj.rotation.clone(),
          scale: obj.scale.clone(),
        };
      }
      baseTransforms.current = transforms;
      setAsset(loaded);
    });

    return () => {
      mounted = false;
    };
  }, [slotId, targetSize]);

  return { asset, baseTransforms, normalizedScale };
}
