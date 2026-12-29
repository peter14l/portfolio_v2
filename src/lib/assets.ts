import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

export type AssetSlotId =
  | "hero"
  | "pcb"
  | "switch"
  | "project_01"
  | "project_02"
  | "project_03"
  | "satellite"
  | "nfc_card";

export interface ManifestEntry {
  id: AssetSlotId;
  file: string;
  purpose: string;
  groups: string[];
}

export interface AssetManifest {
  version: string;
  dracoDecoderPath: string;
  assets: Record<AssetSlotId, ManifestEntry>;
}

export interface LoadedAsset {
  slotId: AssetSlotId;
  scene: THREE.Group;
  isFallback: boolean;
  namedGroups: Record<string, THREE.Object3D>;
}

const DEFAULT_DRACO_PATH = "https://www.gstatic.com/draco/versioned/decoders/1.5.7/";

let cachedManifest: AssetManifest | null = null;
let sharedLoader: GLTFLoader | null = null;
const assetCache = new Map<AssetSlotId, Promise<LoadedAsset>>();

export async function loadManifest(): Promise<AssetManifest> {
  if (cachedManifest) return cachedManifest;
  const res = await fetch("/assets/manifest.json", { cache: "force-cache" });
  if (!res.ok) {
    throw new Error(`Failed to fetch asset manifest: ${res.status}`);
  }
  cachedManifest = (await res.json()) as AssetManifest;
  return cachedManifest;
}

function getGLTFLoader(dracoPath: string): GLTFLoader {
  if (sharedLoader) return sharedLoader;

  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(dracoPath || DEFAULT_DRACO_PATH);
  dracoLoader.setDecoderConfig({ type: "js" });
  loader.setDRACOLoader(dracoLoader);

  try {
    loader.setMeshoptDecoder(MeshoptDecoder);
  } catch {
    // Meshopt is optional; ignore if unavailable
  }

  sharedLoader = loader;
  return loader;
}

function collectNamedGroups(root: THREE.Object3D): Record<string, THREE.Object3D> {
  const map: Record<string, THREE.Object3D> = {};
  root.traverse((obj) => {
    if (obj.name) {
      map[obj.name] = obj;
    }
  });
  return map;
}

/**
 * Procedural fallback geometry builder when a .glb fails to load or is missing.
 */
export function createFallbackAsset(slotId: AssetSlotId): LoadedAsset {
  const group = new THREE.Group();
  group.name = `${slotId}_fallback`;

  const slateMat = new THREE.MeshStandardMaterial({
    color: "#111827",
    metalness: 0.75,
    roughness: 0.35,
  });
  const cyanMat = new THREE.MeshStandardMaterial({
    color: "#38BDF8",
    emissive: "#38BDF8",
    emissiveIntensity: 1.4,
    metalness: 0.2,
    roughness: 0.2,
  });
  const wireMat = new THREE.MeshStandardMaterial({
    color: "#1E293B",
    metalness: 0.85,
    roughness: 0.25,
    wireframe: true,
  });

  const namedGroups: Record<string, THREE.Object3D> = {};

  const addPart = (
    name: string,
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    position: [number, number, number]
  ) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.position.set(...position);
    group.add(mesh);
    namedGroups[name] = mesh;
    return mesh;
  };

  switch (slotId) {
    case "hero": {
      addPart("mainboard_pcb", new THREE.BoxGeometry(2.2, 0.08, 1.5), slateMat, [0, -0.15, 0]);
      addPart("storage_bay", new THREE.BoxGeometry(0.7, 0.06, 0.4), cyanMat, [0.45, -0.05, 0.2]);
      addPart("thermal_assembly", new THREE.BoxGeometry(1.4, 0.06, 0.5), slateMat, [-0.2, 0.04, -0.25]);
      addPart("keyboard_deck", new THREE.BoxGeometry(2.3, 0.08, 1.55), slateMat, [0, 0.14, 0]);
      addPart("lid_display", new THREE.BoxGeometry(2.3, 1.45, 0.06), slateMat, [0, 0.85, -0.75]);
      break;
    }
    case "pcb": {
      addPart("substrate_base", new THREE.BoxGeometry(2.6, 0.12, 1.8), slateMat, [0, 0, 0]);
      addPart("bus_traces", new THREE.BoxGeometry(2.2, 0.03, 0.08), cyanMat, [0, 0.08, 0]);
      addPart("smd_components", new THREE.BoxGeometry(0.35, 0.14, 0.35), slateMat, [-0.6, 0.13, 0.3]);
      addPart("die_core", new THREE.BoxGeometry(0.65, 0.16, 0.65), cyanMat, [0, 0.14, 0]);
      break;
    }
    case "switch": {
      addPart("bottom_housing", new THREE.BoxGeometry(1.1, 0.5, 1.1), slateMat, [0, -0.35, 0]);
      addPart("coil_spring", new THREE.CylinderGeometry(0.22, 0.22, 0.55, 12, 1, true), wireMat, [0, 0, 0]);
      addPart("upper_housing", new THREE.BoxGeometry(1.05, 0.35, 1.05), slateMat, [0, 0.15, 0]);
      addPart("stem_cross", new THREE.BoxGeometry(0.35, 0.45, 0.35), cyanMat, [0, 0.4, 0]);
      addPart("keycap_shell", new THREE.BoxGeometry(1.2, 0.45, 1.2), slateMat, [0, 0.85, 0]);
      break;
    }
    case "project_01": {
      addPart("device_frame", new THREE.BoxGeometry(0.95, 1.9, 0.12), slateMat, [0, 0, 0]);
      addPart("ui_layer_01", new THREE.BoxGeometry(0.8, 1.5, 0.04), slateMat, [0, 0, 0.16]);
      addPart("ui_layer_02", new THREE.BoxGeometry(0.7, 0.5, 0.04), cyanMat, [0, 0.25, 0.32]);
      addPart("node_ring", new THREE.TorusGeometry(0.95, 0.03, 12, 48), cyanMat, [0, 0, -0.1]);
      break;
    }
    case "project_02": {
      addPart("viewport_frame", new THREE.BoxGeometry(2.0, 1.35, 0.08), slateMat, [0, 0, -0.2]);
      addPart("tab_back", new THREE.BoxGeometry(1.6, 1.0, 0.04), slateMat, [0, 0, 0]);
      addPart("tab_mid", new THREE.BoxGeometry(1.4, 0.85, 0.04), wireMat, [0, 0, 0.22]);
      addPart("tab_front", new THREE.BoxGeometry(1.2, 0.7, 0.04), cyanMat, [0, 0, 0.44]);
      break;
    }
    case "project_03": {
      addPart("outer_cage", new THREE.IcosahedronGeometry(1.05, 0), wireMat, [0, 0, 0]);
      addPart("ring_a", new THREE.TorusGeometry(0.82, 0.03, 12, 48), cyanMat, [0, 0, 0]);
      addPart("ring_b", new THREE.TorusGeometry(0.65, 0.03, 12, 48), slateMat, [0, 0, 0]);
      addPart("inner_core", new THREE.OctahedronGeometry(0.38, 0), cyanMat, [0, 0, 0]);
      break;
    }
    case "satellite": {
      addPart("bus_body", new THREE.BoxGeometry(0.7, 0.7, 0.9), slateMat, [0, 0, 0]);
      addPart("solar_wings_left", new THREE.BoxGeometry(1.6, 0.04, 0.6), slateMat, [-1.25, 0, 0]);
      addPart("solar_wings_right", new THREE.BoxGeometry(1.6, 0.04, 0.6), slateMat, [1.25, 0, 0]);
      addPart("dish_array", new THREE.ConeGeometry(0.35, 0.25, 24), slateMat, [0, 0.5, 0]);
      addPart("beacon_emitter", new THREE.SphereGeometry(0.1, 16, 16), cyanMat, [0, -0.5, 0]);
      break;
    }
    case "nfc_card": {
      addPart("card_body", new THREE.BoxGeometry(2.1, 1.32, 0.06), slateMat, [0, 0, 0]);
      addPart("card_back", new THREE.BoxGeometry(1.8, 0.2, 0.02), cyanMat, [0, -0.35, -0.04]);
      break;
    }
  }

  return {
    slotId,
    scene: group,
    isFallback: true,
    namedGroups,
  };
}

export function loadSlotAsset(slotId: AssetSlotId): Promise<LoadedAsset> {
  const existing = assetCache.get(slotId);
  if (existing) return existing;

  const promise = (async (): Promise<LoadedAsset> => {
    try {
      const manifest = await loadManifest();
      const entry = manifest.assets[slotId];
      if (!entry?.file) {
        return createFallbackAsset(slotId);
      }

      const loader = getGLTFLoader(manifest.dracoDecoderPath);
      const gltf: GLTF = await new Promise((resolve, reject) => {
        loader.load(entry.file, resolve, undefined, reject);
      });

      const glassSubgroups = new Set([
        "upper_housing",
        "tab_mid",
        "tab_front",
        "ui_layer_01",
      ]);

      const root = gltf.scene;
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.frustumCulled = true;

          // Real-time physical translucency on glass/polycarbonate sub-groups
          const isGlassPart =
            glassSubgroups.has(mesh.name) ||
            (mesh.parent && glassSubgroups.has(mesh.parent.name));

          if (isGlassPart && mesh.material instanceof THREE.MeshStandardMaterial) {
            mesh.material = new THREE.MeshPhysicalMaterial({
              color: mesh.material.color.clone().lerp(new THREE.Color("#E2E8F0"), 0.35),
              roughness: 0.14,
              metalness: 0.05,
              transmission: 0.72,
              ior: 1.48,
              thickness: 0.25,
              envMapIntensity: 1.6,
              transparent: true,
            });
            return;
          }

          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          for (const m of mats) {
            if (m instanceof THREE.MeshStandardMaterial) {
              m.envMapIntensity = Math.max(m.envMapIntensity ?? 1, 1.4);
              if (m.roughness > 0.85) m.roughness = 0.72;
              m.needsUpdate = true;
            }
          }
        }
      });

      return {
        slotId,
        scene: root,
        isFallback: false,
        namedGroups: collectNamedGroups(root),
      };
    } catch (err) {
      console.warn(`[assets] Falling back to procedural geometry for "${slotId}":`, err);
      return createFallbackAsset(slotId);
    }
  })();

  assetCache.set(slotId, promise);
  return promise;
}

export async function preloadAllAssets(
  onProgress?: (pct: number) => void
): Promise<Record<string, LoadedAsset>> {
  const slots: AssetSlotId[] = ["hero", "pcb", "nfc_card"];

  let completed = 0;
  onProgress?.(0);

  const entries = await Promise.all(
    slots.map(async (slot) => {
      const asset = await loadSlotAsset(slot);
      completed += 1;
      onProgress?.(Math.round((completed / slots.length) * 100));
      return [slot, asset] as const;
    })
  );

  return Object.fromEntries(entries);
}
