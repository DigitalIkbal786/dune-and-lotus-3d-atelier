import React, { useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';

interface Scene3DProps {
  scrollProgress: React.MutableRefObject<number>;
}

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
        s * Math.PI * 1.5 + t * 0.04,
        4,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        0.5 + state.pointer.y * 0.15,
        4,
        delta
      );
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.18 + s * 0.8,
        4,
        delta
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -2.5]}>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.4, 0.008, 16, 120]} />
        <meshBasicMaterial color="#E8D5B7" transparent opacity={0.14} />
      </mesh>
      <mesh rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
        <torusGeometry args={[4.4, 0.006, 16, 120]} />
        <meshBasicMaterial color="#C4714F" transparent opacity={0.12} />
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
        <OrbitalRings scrollProgress={scrollProgress} />
        <Sparkles
          count={65}
          scale={[10, 6, 5]}
          size={1.6}
          speed={0.25}
          opacity={0.4}
          color="#E8D5B7"
        />
      </Canvas>
    </div>
  );
};
