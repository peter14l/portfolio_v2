import * as THREE from "three";
import { getBandProgress, getBandVisibility, scrollStore } from "@/lib/scrollStore";

export function updateProjectSlotTransform(
  group: THREE.Group,
  normalizedScale: number,
  start: number,
  end: number,
  delta: number
): { visible: boolean; bandP: number } {
  const { progress, pointerX, pointerY, reducedMotion, isMobile } = scrollStore;
  const visibility = getBandVisibility(progress, start, end, 0.025);
  group.visible = visibility > 0.01;
  if (!group.visible) {
    return { visible: false, bandP: 0 };
  }

  const bandP = reducedMotion ? 0.5 : getBandProgress(progress, start, end);
  // Each project slot gets its own physical Z-station (-26, -30, -34)
  const midProgress = (start + end) * 0.5;
  const stationZ = -midProgress * 50;
  const targetX = isMobile ? 0 : -0.88;
  const targetY = isMobile ? 0.68 : -0.02;

  group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 1 - Math.exp(-6 * delta));
  group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 1 - Math.exp(-6 * delta));
  group.position.z = stationZ;

  const s = normalizedScale * (isMobile ? 0.75 : 1) * (0.85 + 0.15 * visibility);
  group.scale.setScalar(s);

  const rotY = -0.35 + bandP * 0.65 + (reducedMotion ? 0 : pointerX * 0.14);
  const rotX = 0.14 + (reducedMotion ? 0 : pointerY * 0.08);
  group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, rotY, 1 - Math.exp(-5 * delta));
  group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, rotX, 1 - Math.exp(-5 * delta));

  return { visible: true, bandP };
}
