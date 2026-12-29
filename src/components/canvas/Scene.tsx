"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { scrollStore } from "@/lib/scrollStore";
import { HeroLaptop } from "./models/HeroLaptop";
import { PcbCutaway } from "./models/PcbCutaway";
import { NfcDeskCard } from "./models/NfcDeskCard";

interface SceneProps {
  onNfcClick: () => void;
}

const envCache = new WeakMap<THREE.WebGLRenderer, THREE.Texture>();

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    let tex = envCache.get(gl);
    if (!tex) {
      const pmrem = new THREE.PMREMGenerator(gl);
      pmrem.compileEquirectangularShader();
      const envScene = new RoomEnvironment();
      tex = pmrem.fromScene(envScene, 0.04).texture;
      envScene.dispose();
      pmrem.dispose();
      envCache.set(gl, tex);
    }
    scene.environment = tex;
    scene.environmentIntensity = 0.85;
  }, [gl, scene]);

  return null;
}

function CameraRig() {
  const { camera } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(0, 0.22, 5.2), []);
  const lookTarget = useMemo(() => new THREE.Vector3(0, -0.05, 0), []);
  const currentLook = useMemo(() => new THREE.Vector3(0, -0.05, 0), []);

  useFrame((_, delta) => {
    const { progress, pointerX, pointerY, reducedMotion, isMobile } = scrollStore;

    // Gentle Z-axis glide synced to natural document scroll (0 -> -24)
    const stationZ = -progress * 24;
    const zDist = isMobile ? 6.1 : 5.2;

    targetPos.set(
      reducedMotion ? 0 : pointerX * 0.14,
      (isMobile ? 0.35 : 0.22) + (reducedMotion ? 0 : pointerY * 0.07),
      stationZ + zDist
    );

    lookTarget.set(
      reducedMotion ? 0 : pointerX * 0.05,
      -0.05,
      stationZ
    );

    const damp = 1 - Math.exp(-5.0 * delta);
    camera.position.lerp(targetPos, damp);
    currentLook.lerp(lookTarget, damp);
    camera.lookAt(currentLook);
  });

  return null;
}

function LightingAndBackdrop() {
  const bgRef = useRef<THREE.Color>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const pulseLightRef = useRef<THREE.PointLight>(null);

  const darkBg = useMemo(() => new THREE.Color("#0B0C0E"), []);
  const paperBg = useMemo(() => new THREE.Color("#F6F1E7"), []);
  const copper = useMemo(() => new THREE.Color("#D17A4B"), []);
  const silicon = useMemo(() => new THREE.Color("#38BDF8"), []);

  useFrame((_, delta) => {
    const isPaper = scrollStore.theme === "paper";
    const damp = 1 - Math.exp(-5 * delta);

    if (bgRef.current) bgRef.current.lerp(isPaper ? paperBg : darkBg, damp);
    if (fogRef.current) fogRef.current.color.lerp(isPaper ? paperBg : darkBg, damp);

    const stationZ = -scrollStore.progress * 24;
    if (keyLightRef.current) {
      keyLightRef.current.position.set(-3.8, 6.2, stationZ + 5.2);
    }
    if (pulseLightRef.current) {
      const p = scrollStore.progress;
      const cool = p > 0.4 && p < 0.78;
      pulseLightRef.current.color.lerp(cool ? silicon : copper, damp);
      pulseLightRef.current.position.set(
        scrollStore.pointerX * 2.0,
        2.4 + scrollStore.pointerY * 0.6,
        stationZ + 2.5
      );
    }
  });

  return (
    <>
      <color ref={bgRef} attach="background" args={["#0B0C0E"]} />
      <fog ref={fogRef} attach="fog" args={["#0B0C0E", 9, 22]} />

      <StudioEnvironment />

      <hemisphereLight args={["#F2EFE9", "#1A1B1E", 0.95]} />
      <directionalLight
        ref={keyLightRef}
        position={[-3.8, 6.2, 5.2]}
        intensity={2.1}
        color="#FFF8EE"
      />
      <directionalLight position={[4.5, 2.5, 3.8]} intensity={0.75} color="#F2EFE9" />
      <pointLight
        ref={pulseLightRef}
        position={[1.5, 1.2, 2.5]}
        intensity={1.5}
        distance={14}
        color="#D17A4B"
      />
    </>
  );
}

export function Scene({ onNfcClick }: SceneProps) {
  const [enableBloom, setEnableBloom] = useState(false);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4;
      setEnableBloom(!mobile && !reduced && !lowCores);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-85">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.22, 5.2], fov: 36, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        style={{ pointerEvents: "auto" }}
      >
        <Suspense fallback={null}>
          <CameraRig />
          <LightingAndBackdrop />

          <HeroLaptop />
          <PcbCutaway />
          <NfcDeskCard onCardClick={onNfcClick} />

          {enableBloom && (
            <EffectComposer multisampling={0}>
              <Bloom
                intensity={0.35}
                luminanceThreshold={1.15}
                luminanceSmoothing={0.25}
                mipmapBlur
              />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
