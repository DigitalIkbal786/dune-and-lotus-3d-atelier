import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';

interface Scene3DProps {
  scrollProgress: React.MutableRefObject<number>;
}

/**
 * Real-time 3D WebGL Flowing Silk Ribbon Mesh in deep background space
 * that ripples organically and responds to scroll & cursor across every page.
 */
const FlowingSilkRibbon: React.FC<{ scrollProgress: React.MutableRefObject<number> }> = ({
  scrollProgress,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { geo, baseZ } = useMemo(() => {
    const g = new THREE.PlaneGeometry(14, 7, 64, 32);
    const pos = g.attributes.position;
    const zArr = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      zArr[i] = pos.getZ(i);
    }
    return { geo: g, baseZ: zArr };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const s = scrollProgress.current;
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const wave =
        Math.sin(x * 0.45 + t * 0.55 + s * 3.0) * 0.55 +
        Math.cos(y * 0.65 - t * 0.4) * 0.32;
      pos.setZ(i, baseZ[i] + wave);
    }
    pos.needsUpdate = true;

    if (meshRef.current) {
      meshRef.current.rotation.x = THREE.MathUtils.damp(
        meshRef.current.rotation.x,
        -0.55 + state.pointer.y * 0.12,
        3,
        delta
      );
      meshRef.current.rotation.z = THREE.MathUtils.damp(
        meshRef.current.rotation.z,
        0.18 + state.pointer.x * 0.08 + s * 0.3,
        3,
        delta
      );
    }
  });

  return (
    <mesh ref={meshRef} geometry={geo} position={[0, -0.5, -5.5]}>
      <meshBasicMaterial
        color="#E8D5B7"
        wireframe
        transparent
        opacity={0.055}
      />
    </mesh>
  );
};

const OrbitalRings: React.FC<{ scrollProgress: React.MutableRefObject<number> }> = ({
  scrollProgress,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const s = scrollProgress.current;
    if (groupRef.current) {
      groupRef.current.rotation.z = THREE.MathUtils.damp(
        groupRef.current.rotation.z,
        s * Math.PI * 1.5 + t * 0.05,
        4,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        0.5 + state.pointer.y * 0.18,
        4,
        delta
      );
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.22 + s * 0.9,
        4,
        delta
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -2.5]}>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.4, 0.009, 16, 120]} />
        <meshBasicMaterial color="#E8D5B7" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
        <torusGeometry args={[4.5, 0.007, 16, 120]} />
        <meshBasicMaterial color="#C4714F" transparent opacity={0.14} />
      </mesh>
      <mesh rotation={[Math.PI / 6, -Math.PI / 3, 0]}>
        <torusGeometry args={[2.5, 0.006, 16, 100]} />
        <meshBasicMaterial color="#E8D5B7" transparent opacity={0.11} />
      </mesh>
    </group>
  );
};

export const Scene3D: React.FC<Scene3DProps> = ({ scrollProgress }) => {
  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <FlowingSilkRibbon scrollProgress={scrollProgress} />
        <OrbitalRings scrollProgress={scrollProgress} />
        <Sparkles
          count={80}
          scale={[11, 7, 5]}
          size={1.7}
          speed={0.28}
          opacity={0.42}
          color="#E8D5B7"
        />
      </Canvas>
    </div>
  );
};
