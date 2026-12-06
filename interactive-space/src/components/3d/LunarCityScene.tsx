import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getTerrainHeight } from './LunarTerrain';
import { CityConfig } from '../../types/game';

export const CITIES_CONFIG: CityConfig[] = [
  { id: 'city_1_hub', name: 'City 1: City Hall (Central Hub)', x: 0, z: 0, color: '#00f0ff', type: 'city_hall', radius: 95 },
  { id: 'city_2_academic', name: 'City 2: Academic District', x: 300, z: 260, color: '#ffb700', type: 'university', radius: 90 },
  { id: 'city_3_techpark', name: 'City 3: Industrial Tech Park', x: 420, z: -100, color: '#4bb76e', type: 'tech_park', radius: 90 },
  { id: 'city_4_experience', name: 'City 4: Mountain Experience Peak', x: 0, z: -480, color: '#ef4444', type: 'mountain_experience', radius: 95 },
  { id: 'city_5_rnd', name: 'City 5: Innovation R&D District', x: -420, z: -100, color: '#38bdf8', type: 'rnd_domes', radius: 90 },
  { id: 'city_6_certifications', name: 'City 6: Certification Archive', x: -300, z: 260, color: '#b74b9f', type: 'cert_vault', radius: 90 }
];

export const LunarCityScene: React.FC = () => {
  const beaconsRef = useRef<THREE.Group[]>([]);

  useFrame((_, delta) => {
    beaconsRef.current.forEach((beacon) => {
      if (beacon) beacon.rotation.y += delta * 1.5;
    });
  });

  return (
    <group>
      {CITIES_CONFIG.map((c, idx) => {
        const y = getTerrainHeight(c.x, c.z);
        const gateAngle = Math.atan2(-c.z, -c.x);

        return (
          <group key={c.id} position={[c.x, y, c.z]}>
            {/* Perimeter Wall with Entrance Gate */}
            <mesh position={[0, 2.25, 0]}>
              <cylinderGeometry args={[c.radius - 0.2, c.radius - 0.2, 4.5, 48, 1, true, gateAngle + 0.32, Math.PI * 2 - 0.64]} />
              <meshStandardMaterial color={c.color} emissive={c.color} emissiveIntensity={0.35} metalness={0.8} roughness={0.2} transparent opacity={0.75} side={THREE.DoubleSide} />
            </mesh>

            {/* Entrance Gate Pillars */}
            {[-0.32, 0.32].map((sideOffset, pIdx) => {
              const pAngle = gateAngle + sideOffset;
              const px = Math.cos(pAngle) * (c.radius - 0.2);
              const pz = Math.sin(pAngle) * (c.radius - 0.2);
              return (
                <mesh key={pIdx} position={[px, 4.25, pz]}>
                  <boxGeometry args={[2.2, 8.5, 2.2]} />
                  <meshBasicMaterial color={c.color} />
                </mesh>
              );
            })}

            {/* 4 Architectural Buildings per City */}
            {c.type === 'city_hall' && (
              <group>
                <mesh position={[-38, 22, -38]} castShadow>
                  <boxGeometry args={[14, 44, 14]} />
                  <meshStandardMaterial color="#0284c7" metalness={0.9} roughness={0.1} />
                </mesh>
                <mesh position={[-38, 36, -38]}>
                  <cylinderGeometry args={[11, 11, 6, 20, 1, true]} />
                  <meshBasicMaterial color={c.color} side={THREE.DoubleSide} transparent opacity={0.65} />
                </mesh>

                <mesh position={[38, 11, -38]} castShadow>
                  <boxGeometry args={[13, 22, 13]} />
                  <meshStandardMaterial color="#0369a1" metalness={0.7} roughness={0.2} />
                </mesh>

                <mesh position={[-38, 9, 38]} castShadow>
                  <boxGeometry args={[12, 18, 12]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.8} />
                </mesh>

                <mesh position={[38, 8, 38]} castShadow>
                  <boxGeometry args={[12, 16, 12]} />
                  <meshStandardMaterial color="#38bdf8" metalness={0.8} />
                </mesh>
              </group>
            )}

            {c.type === 'university' && (
              <group>
                <mesh position={[-35, 12, -35]} castShadow>
                  <boxGeometry args={[18, 24, 16]} />
                  <meshStandardMaterial color="#ffb700" metalness={0.7} />
                </mesh>
                <mesh position={[35, 8, -35]} castShadow>
                  <boxGeometry args={[14, 16, 14]} />
                  <meshStandardMaterial color="#475569" />
                </mesh>
                <mesh position={[-35, 8, 35]} castShadow>
                  <boxGeometry args={[14, 16, 14]} />
                  <meshStandardMaterial color="#334155" />
                </mesh>
                <mesh position={[35, 10, 35]} castShadow>
                  <boxGeometry args={[14, 20, 14]} />
                  <meshStandardMaterial color="#f59e0b" metalness={0.8} />
                </mesh>
              </group>
            )}

            {c.type === 'tech_park' && (
              <group>
                <mesh position={[-35, 10, -35]} castShadow>
                  <boxGeometry args={[15, 20, 15]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.8} />
                </mesh>
                <mesh position={[35, 9, -35]} castShadow>
                  <boxGeometry args={[15, 18, 15]} />
                  <meshStandardMaterial color="#1e293b" metalness={0.8} />
                </mesh>
                <mesh position={[-35, 12, 35]} castShadow>
                  <boxGeometry args={[16, 24, 16]} />
                  <meshStandardMaterial color="#22c55e" metalness={0.7} />
                </mesh>
                <mesh position={[35, 8, 35]} castShadow>
                  <boxGeometry args={[14, 16, 14]} />
                  <meshStandardMaterial color="#15803d" metalness={0.8} />
                </mesh>
              </group>
            )}

            {c.type === 'mountain_experience' && (
              <group>
                <mesh position={[-38, 24, -38]} castShadow>
                  <boxGeometry args={[16, 48, 16]} />
                  <meshStandardMaterial color="#ef4444" metalness={0.9} roughness={0.1} />
                </mesh>
                <mesh position={[38, 18, -38]} castShadow>
                  <cylinderGeometry args={[3.5, 4.5, 36, 16]} />
                  <meshStandardMaterial color="#f8fafc" metalness={0.9} />
                </mesh>
                <mesh position={[-38, 8, 38]} castShadow>
                  <boxGeometry args={[16, 16, 16]} />
                  <meshStandardMaterial color="#991b1b" metalness={0.8} />
                </mesh>
                <mesh position={[38, 1, 38]}>
                  <sphereGeometry args={[9.0, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                  <meshStandardMaterial color="#fca5a5" transparent opacity={0.7} />
                </mesh>
              </group>
            )}

            {c.type === 'rnd_domes' && (
              <group>
                {[
                  { x: -35, z: -35 },
                  { x: 35, z: -35 },
                  { x: -35, z: 35 },
                  { x: 35, z: 35 }
                ].map((dp, dIdx) => (
                  <mesh key={dIdx} position={[dp.x, 1, dp.z]}>
                    <sphereGeometry args={[8.5, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                    <meshStandardMaterial color={c.color} transparent opacity={0.65} roughness={0.1} />
                  </mesh>
                ))}
              </group>
            )}

            {c.type === 'cert_vault' && (
              <group>
                <mesh position={[-35, 10, -35]}>
                  <cylinderGeometry args={[7.0, 8.5, 20, 16]} />
                  <meshStandardMaterial color="#b74b9f" wireframe metalness={0.9} />
                </mesh>
                <mesh position={[35, 10, -35]}>
                  <cylinderGeometry args={[7.0, 8.5, 20, 16]} />
                  <meshStandardMaterial color="#8b5cf6" metalness={0.8} />
                </mesh>
                <mesh position={[-35, 9, 35]}>
                  <cylinderGeometry args={[7.0, 8.5, 18, 16]} />
                  <meshStandardMaterial color="#ec4899" metalness={0.8} />
                </mesh>
                <mesh position={[35, 12, 35]}>
                  <cylinderGeometry args={[8.0, 9.5, 24, 16]} />
                  <meshStandardMaterial color="#d946ef" metalness={0.9} />
                </mesh>
              </group>
            )}

            {/* Rotating Hologram Beacon */}
            <group ref={(el) => { if (el) beaconsRef.current[idx] = el; }} position={[0, 36, 0]}>
              <mesh>
                <octahedronGeometry args={[3.5]} />
                <meshBasicMaterial color={c.color} wireframe />
              </mesh>
            </group>

            {/* City Point Light */}
            <pointLight position={[0, 28, 0]} color={c.color} intensity={4.5} distance={120} />
          </group>
        );
      })}
    </group>
  );
};
