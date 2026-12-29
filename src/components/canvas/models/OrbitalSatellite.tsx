"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getBandProgress, getBandVisibility, scrollStore } from "@/lib/scrollStore";
import { useSlotAsset } from "./useSlotAsset";

export function OrbitalSatellite() {
  const rootRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const { asset, normalizedScale } = useSlotAsset("satellite", 1.4);

  const particleCount = 90;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const starPositions = useMemo(() => {
    const arr: { x: number; y: number; z: number; scale: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      // Deterministic pseudo-random distribution
      const t = i * 1.6180339;
      arr.push({
        x: ((Math.sin(t * 13.7) * 0.5 + 0.5) - 0.5) * 9,
        y: ((Math.cos(t * 7.3) * 0.5 + 0.5) - 0.5) * 5,
        z: ((Math.sin(t * 23.1) * 0.5 + 0.5) - 0.5) * 4 - 1.5,
        scale: 0.015 + (i % 5) * 0.005,
      });
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const group = rootRef.current;
    const mesh = particlesRef.current;
    if (!group || !asset) return;

    const { progress, reducedMotion, isMobile } = scrollStore;
    const visibility = getBandVisibility(progress, 0.72, 0.88, 0.05);
    group.visible = visibility > 0.01;
    if (mesh) mesh.visible = visibility > 0.01;
    if (!group.visible) return;

    const bandP = reducedMotion ? 0.5 : getBandProgress(progress, 0.72, 0.88);

    // Station Z = -40 diagonal sweep
    const startX = isMobile ? -1.4 : -2.6;
    const endX = isMobile ? 1.4 : 2.6;
    const startY = isMobile ? 0.25 : -0.45;
    const endY = isMobile ? 1.25 : 0.85;

    group.position.x = THREE.MathUtils.lerp(startX, endX, bandP);
    group.position.y = THREE.MathUtils.lerp(startY, endY, bandP);
    group.position.z = -40 + Math.sin(bandP * Math.PI) * 0.6;

    const s = normalizedScale.current * (isMobile ? 0.72 : 1);
    group.scale.setScalar(s);

    group.rotation.z = -0.35 + bandP * 0.25;
    group.rotation.y += reducedMotion ? 0 : delta * 0.35;
    group.rotation.x = 0.25;

    // Update sparse telemetry starfield (reduce 60% on mobile)
    if (mesh) {
      const activeCount = isMobile ? Math.floor(particleCount * 0.4) : particleCount;
      mesh.count = activeCount;
      for (let i = 0; i < activeCount; i++) {
        const p = starPositions[i];
        dummy.position.set(
          p.x,
          p.y + Math.sin(state.clock.elapsedTime * 0.6 + i) * 0.04,
          p.z - 40
        );
        dummy.scale.setScalar(p.scale * visibility);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  });

  if (!asset) return null;

  return (
    <>
      <group ref={rootRef} visible={false}>
        <primitive object={asset.scene} />
        {/* Subtle glowing beacon cone */}
        <mesh position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.38, 1.3, 24, 1, true]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.14}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      <instancedMesh
        ref={particlesRef}
        args={[undefined, undefined, particleCount]}
        visible={false}
        frustumCulled={false}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.55} />
      </instancedMesh>
    </>
  );
}
