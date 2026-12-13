import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { createLinenWeaveTexture } from './FabricTextures';
import type { SwatchOption } from '../data/products';

interface Bedsheet3DProps {
  swatch: SwatchOption;
  scrollProgress: React.MutableRefObject<number>;
}

/**
 * Generates a sculptural, organically draped luxury silk/cotton bedsheet mesh
 * with rounded corners and natural billowing pleats (zero boxy edges).
 */
function createSculptedSheetDrape(
  width = 2.8,
  height = 2.2,
  foldPhase = 0,
  amplitude = 0.22
): {
  geometry: THREE.BufferGeometry;
  basePositions: Float32Array;
} {
  const segX = 88;
  const segY = 72;
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);

  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    const nx = v.x / (width * 0.5); // -1..1
    const ny = v.y / (height * 0.5); // -1..1

    // Taper & softly curve corners so it feels like fluid fabric, not a rigid rectangle
    const radial = Math.sqrt(nx * nx * 0.45 + ny * ny * 0.45);
    const edgeSoft = Math.max(0, 1 - radial * 0.14);
    v.x *= edgeSoft;
    v.y *= edgeSoft;

    // Deep sculptural S-curve and diagonal pleats
    const primaryDrape = Math.sin(nx * 2.4 + ny * 1.1 + foldPhase) * amplitude;
    const secondaryPleat = Math.cos(nx * 4.5 - ny * 2.3 + foldPhase * 1.4) * (amplitude * 0.35);
    const archCurve = (1 - nx * nx * 0.5) * 0.18;

    v.z = primaryDrape + secondaryPleat + archCurve;
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  const basePositions = new Float32Array(pos.array);
  return { geometry: geo, basePositions };
}

export const Bedsheet3D: React.FC<Bedsheet3DProps> = ({ swatch, scrollProgress }) => {
  const rootRef = useRef<THREE.Group>(null);
  const topLayerRef = useRef<THREE.Mesh>(null);
  const midLayerRef = useRef<THREE.Mesh>(null);
  const baseLayerRef = useRef<THREE.Mesh>(null);

  const topMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const midMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const baseMatRef = useRef<THREE.MeshPhysicalMaterial>(null);

  // Real HD 400TC Egyptian Cotton Sateen photographic texture
  const cottonPhotoMap = useTexture('/images/cotton-weave.jpg');
  cottonPhotoMap.wrapS = THREE.RepeatWrapping;
  cottonPhotoMap.wrapT = THREE.RepeatWrapping;
  cottonPhotoMap.repeat.set(2, 2);
  cottonPhotoMap.colorSpace = THREE.SRGBColorSpace;

  const { bumpMap, roughnessMap } = useMemo(() => createLinenWeaveTexture(), []);

  const topSheet = useMemo(() => createSculptedSheetDrape(2.9, 2.25, 0.2, 0.24), []);
  const midSheet = useMemo(() => createSculptedSheetDrape(2.75, 2.1, 1.35, 0.2), []);
  const baseSheet = useMemo(() => createSculptedSheetDrape(2.6, 1.95, 2.5, 0.18), []);

  const targetSheetColor = useMemo(() => new THREE.Color(swatch.hex), [swatch.hex]);
  const targetDuvetColor = useMemo(() => new THREE.Color(swatch.duvetHex), [swatch.duvetHex]);
  const targetPillowColor = useMemo(() => new THREE.Color(swatch.pillowHex), [swatch.pillowHex]);

  const animateCloth = (
    geo: THREE.BufferGeometry,
    base: Float32Array,
    time: number,
    speed: number,
    phase: number
  ) => {
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      const bx = base[ix];
      const by = base[ix + 1];
      const bz = base[ix + 2];

      const wave =
        Math.sin(bx * 1.8 + by * 1.2 + time * speed + phase) * 0.045 +
        Math.cos(bx * 3.1 - by * 1.9 + time * (speed * 0.75) + phase) * 0.022;
      pos.setZ(i, bz + wave);
    }
    pos.needsUpdate = true;
  };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const s = scrollProgress.current;

    // 1. Smoothly lerp fabric colors
    const colorLerp = Math.min(1, delta * 5.5);
    if (topMatRef.current) topMatRef.current.color.lerp(targetSheetColor, colorLerp);
    if (midMatRef.current) midMatRef.current.color.lerp(targetDuvetColor, colorLerp);
    if (baseMatRef.current) baseMatRef.current.color.lerp(targetPillowColor, colorLerp);

    // 2. Slow-motion luxury silk wind ripple on all 3 layers
    animateCloth(topSheet.geometry, topSheet.basePositions, t, 1.15, 0);
    animateCloth(midSheet.geometry, midSheet.basePositions, t, 0.95, 1.2);
    animateCloth(baseSheet.geometry, baseSheet.basePositions, t, 0.85, 2.4);

    // 3. Scroll-driven 3D choreography across sections
    let targetX = 1.65;
    let targetY = 0.0;
    let targetZ = 0.0;
    let rotX = -0.35;
    let rotY = -0.45;
    let rotZ = 0.14;
    let targetScale = 0.68;
    let explode = 0;

    if (s < 0.24) {
      const k = s / 0.24;
      targetX = THREE.MathUtils.lerp(1.65, -1.65, k);
      targetY = THREE.MathUtils.lerp(0.0, 0.05, k);
      targetZ = THREE.MathUtils.lerp(0.0, 0.2, k);
      rotX = THREE.MathUtils.lerp(-0.35, -0.18, k);
      rotY = THREE.MathUtils.lerp(-0.45, 0.52, k);
      rotZ = THREE.MathUtils.lerp(0.14, -0.12, k);
      targetScale = THREE.MathUtils.lerp(0.68, 0.74, k);
    } else if (s < 0.50) {
      const k = (s - 0.24) / 0.26;
      const bell = Math.sin(k * Math.PI);
      targetX = THREE.MathUtils.lerp(-1.65, 1.95, k);
      targetY = THREE.MathUtils.lerp(0.05, -0.05, k);
      targetZ = THREE.MathUtils.lerp(0.2, 0.0, k);
      rotX = THREE.MathUtils.lerp(-0.18, -0.42, k);
      rotY = THREE.MathUtils.lerp(0.52, -0.38, k);
      rotZ = THREE.MathUtils.lerp(-0.12, 0.08, k);
      targetScale = THREE.MathUtils.lerp(0.74, 0.66, k);
      explode = bell;
    } else if (s < 0.72) {
      const k = (s - 0.50) / 0.22;
      targetX = THREE.MathUtils.lerp(1.6, -1.55, k);
      targetY = THREE.MathUtils.lerp(-0.05, 0.0, k);
      rotX = THREE.MathUtils.lerp(-0.42, -0.25, k);
      rotY = THREE.MathUtils.lerp(-0.38, 0.45, k);
      rotZ = THREE.MathUtils.lerp(0.08, -0.08, k);
      targetScale = THREE.MathUtils.lerp(0.66, 0.72, k);
    } else {
      targetX = -1.55;
      targetY = 0.0;
      targetZ = 0.1;
      rotX = -0.25;
      rotY = 0.45;
      rotZ = -0.08;
      targetScale = 0.72;
    }

    const floatY = Math.sin(t * 0.85) * 0.05;
    const pointerX = state.pointer.x * 0.14;
    const pointerY = state.pointer.y * 0.09;

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.damp(rootRef.current.position.x, targetX, 5, delta);
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        targetY + floatY,
        5,
        delta
      );
      rootRef.current.position.z = THREE.MathUtils.damp(rootRef.current.position.z, targetZ, 5, delta);

      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        rotX - pointerY,
        5,
        delta
      );
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        rotY + pointerX,
        5,
        delta
      );
      rootRef.current.rotation.z = THREE.MathUtils.damp(rootRef.current.rotation.z, rotZ, 5, delta);

      const currentScale = THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5, delta);
      rootRef.current.scale.setScalar(currentScale);
    }

    // Fan layers apart gracefully in 3D during Section 3
    if (topLayerRef.current) {
      topLayerRef.current.position.z = THREE.MathUtils.damp(
        topLayerRef.current.position.z,
        0.16 + explode * 0.55,
        5,
        delta
      );
      topLayerRef.current.position.y = THREE.MathUtils.damp(
        topLayerRef.current.position.y,
        0.08 + explode * 0.28,
        5,
        delta
      );
    }
    if (midLayerRef.current) {
      midLayerRef.current.position.z = THREE.MathUtils.damp(
        midLayerRef.current.position.z,
        0,
        5,
        delta
      );
    }
    if (baseLayerRef.current) {
      baseLayerRef.current.position.z = THREE.MathUtils.damp(
        baseLayerRef.current.position.z,
        -0.16 - explode * 0.55,
        5,
        delta
      );
      baseLayerRef.current.position.y = THREE.MathUtils.damp(
        baseLayerRef.current.position.y,
        -0.08 - explode * 0.28,
        5,
        delta
      );
    }
  });

  return (
    <group ref={rootRef} position={[1.65, 0, 0]} scale={0.68}>
      {/* Layer 1: Primary Flowing Top Bedsheet */}
      <mesh ref={topLayerRef} geometry={topSheet.geometry} position={[0, 0.08, 0.16]} castShadow receiveShadow>
        <meshPhysicalMaterial
          ref={topMatRef}
          map={cottonPhotoMap}
          color={swatch.hex}
          roughness={0.48}
          metalness={0.02}
          sheen={0.9}
          sheenRoughness={0.3}
          sheenColor="#fff9f0"
          clearcoat={0.08}
          bumpMap={bumpMap}
          bumpScale={0.012}
          roughnessMap={roughnessMap}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Layer 2: Sculpted Duvet Accent Layer */}
      <mesh ref={midLayerRef} geometry={midSheet.geometry} position={[0.06, 0, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          ref={midMatRef}
          map={cottonPhotoMap}
          color={swatch.duvetHex}
          roughness={0.56}
          metalness={0.02}
          sheen={0.75}
          sheenRoughness={0.4}
          sheenColor="#fff4e4"
          bumpMap={bumpMap}
          bumpScale={0.014}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Layer 3: Fitted Lotus Silk Base Layer */}
      <mesh ref={baseLayerRef} geometry={baseSheet.geometry} position={[-0.06, -0.08, -0.16]} castShadow receiveShadow>
        <meshPhysicalMaterial
          ref={baseMatRef}
          map={cottonPhotoMap}
          color={swatch.pillowHex}
          roughness={0.52}
          metalness={0.02}
          sheen={0.8}
          sheenRoughness={0.35}
          bumpMap={bumpMap}
          bumpScale={0.01}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};
