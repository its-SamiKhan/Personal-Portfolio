import React, { useMemo } from 'react';
import * as THREE from 'three';

const LUNAR_CRATERS = [
  { x: -160, z: -120, radius: 45, depth: 6.8 },
  { x: 180, z: 160, radius: 50, depth: 7.5 },
  { x: -320, z: 220, radius: 40, depth: 5.5 },
  { x: 280, z: -280, radius: 60, depth: 8.5 },
  { x: -450, z: -350, radius: 48, depth: 6.2 },
  { x: 480, z: 320, radius: 42, depth: 5.8 }
];

export function getTerrainHeight(x: number, z: number): number {
  let h = Math.sin(x * 0.012) * Math.cos(z * 0.012) * 5.2 + Math.sin(x * 0.035 + 1.2) * Math.sin(z * 0.035) * 3.2;

  LUNAR_CRATERS.forEach((c) => {
    const dx = x - c.x;
    const dz = z - c.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    if (dist < c.radius) {
      const normDist = dist / c.radius;
      if (normDist < 0.72) {
        h -= (1 - Math.pow(normDist / 0.72, 2)) * c.depth;
      } else {
        const rimFactor = (normDist - 0.72) / 0.28;
        h += Math.sin(rimFactor * Math.PI) * (c.depth * 0.38);
      }
    }
  });

  const mDist = Math.hypot(x, z - (-480));
  if (mDist < 98) {
    h += 38.0;
  } else if (mDist < 260) {
    const slopeFactor = (mDist - 98) / (260 - 98);
    h += Math.cos(slopeFactor * (Math.PI / 2)) * 38.0;
  }

  return h;
}

export interface RockData {
  x: number;
  y: number;
  z: number;
  scale: number;
}

function generateRockData(): RockData[] {
  const rockData: RockData[] = [];
  let seed = 123456789;
  const lcg = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const cityCheckList = [
    { x: 0, z: 0 }, { x: 300, z: 260 }, { x: 420, z: -100 },
    { x: 0, z: -480 }, { x: -420, z: -100 }, { x: -300, z: 260 }
  ];

  for (let r = 0; r < 85; r++) {
    const rx = (lcg() - 0.5) * 1250;
    const rz = (lcg() - 0.5) * 1250;

    let insideCity = false;
    for (let c of cityCheckList) {
      if (Math.hypot(rx - c.x, rz - c.z) < 115) {
        insideCity = true;
        break;
      }
    }
    if (insideCity) continue;

    const ry = getTerrainHeight(rx, rz);
    const scale = lcg() * 2.2 + 0.8;
    rockData.push({ x: rx, y: ry + scale * 0.4, z: rz, scale });
  }
  return rockData;
}

export const ROCK_COLLIDERS = generateRockData();

export const LunarTerrain: React.FC = () => {
  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1600, 1600, 200, 200);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      pos.setY(i, getTerrainHeight(vx, vz));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group>
      <mesh geometry={terrainGeo} receiveShadow>
        <meshStandardMaterial color="#47515c" roughness={0.96} metalness={0.04} flatShading />
      </mesh>

      <mesh geometry={terrainGeo} position={[0, 0.06, 0]}>
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.08} />
      </mesh>

      {ROCK_COLLIDERS.map((rk, idx) => (
        <mesh key={idx} position={[rk.x, rk.y, rk.z]} scale={[rk.scale, rk.scale * 0.8, rk.scale]} castShadow receiveShadow>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#2e353e" roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
};
