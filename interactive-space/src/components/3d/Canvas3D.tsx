import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { LunarTerrain } from './LunarTerrain';
import { LunarCityScene } from './LunarCityScene';
import { OffroadRover } from './OffroadRover';

export const Canvas3D: React.FC = () => {
  return (
    <Canvas
      id="game-canvas"
      camera={{ position: [0, 20, 30], fov: 60, near: 0.1, far: 1400 }}
      shadows
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={['#050814']} />
      <fog attach="fog" args={['#050814', 0.003]} />

      <ambientLight intensity={1.5} color="#1e293b" />
      <directionalLight
        position={[150, 220, 120]}
        intensity={1.8}
        color="#00f0ff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <Stars radius={300} depth={60} count={4000} factor={4} saturation={0} fade speed={1} />

      <LunarTerrain />
      <LunarCityScene />
      <OffroadRover />
    </Canvas>
  );
};
