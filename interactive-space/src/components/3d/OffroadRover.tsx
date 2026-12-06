import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getTerrainHeight, ROCK_COLLIDERS } from './LunarTerrain';
import { CITIES_CONFIG } from './LunarCityScene';
import { useGameStore } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

const BUILDING_COLLIDERS = [
  // City 1: City Hall (0, 0)
  { type: 'box' as const, x: -10, z: -10, hw: 5.5, hd: 5.5 },
  { type: 'box' as const, x: 10, z: -10, hw: 5.0, hd: 5.0 },
  { type: 'box' as const, x: -10, z: 10, hw: 4.5, hd: 4.5 },
  { type: 'box' as const, x: 10, z: 10, hw: 4.5, hd: 4.5 },
  // City 2: Academic District (90, 80)
  { type: 'box' as const, x: 80, z: 70, hw: 7.5, hd: 6.5 },
  { type: 'box' as const, x: 100, z: 70, hw: 4.5, hd: 4.5 },
  { type: 'box' as const, x: 80, z: 90, hw: 4.5, hd: 4.5 },
  { type: 'box' as const, x: 100, z: 90, hw: 4.5, hd: 4.5 },
  // City 3: Industrial Tech Park (130, -30)
  { type: 'box' as const, x: 120, z: -40, hw: 5.0, hd: 5.0 },
  { type: 'box' as const, x: 140, z: -40, hw: 5.0, hd: 5.0 },
  { type: 'box' as const, x: 120, z: -20, hw: 5.0, hd: 5.0 },
  { type: 'box' as const, x: 140, z: -20, hw: 4.5, hd: 4.5 },
  // City 4: Mountain Experience Peak (0, -160)
  { type: 'box' as const, x: -11, z: -171, hw: 6.0, hd: 6.0 },
  { type: 'circle' as const, x: 11, z: -171, radius: 3.4 },
  { type: 'box' as const, x: -11, z: -149, hw: 5.5, hd: 5.5 },
  { type: 'circle' as const, x: 11, z: -149, radius: 5.8 },
  // City 5: Innovation R&D District (-130, -30)
  { type: 'circle' as const, x: -140, z: -40, radius: 5.8 },
  { type: 'circle' as const, x: -120, z: -40, radius: 5.8 },
  { type: 'circle' as const, x: -140, z: -20, radius: 5.8 },
  { type: 'circle' as const, x: -120, z: -20, radius: 5.8 },
  // City 6: Certification Archive (-90, 80)
  { type: 'circle' as const, x: -100, z: 70, radius: 5.8 },
  { type: 'circle' as const, x: -80, z: 70, radius: 5.8 },
  { type: 'circle' as const, x: -100, z: 90, radius: 5.8 },
  { type: 'circle' as const, x: -80, z: 90, radius: 6.8 }
];

function resolveRoverCollisions(nextX: number, nextZ: number, carRadius = 2.2) {
  let resolvedX = nextX;
  let resolvedZ = nextZ;
  let collided = false;

  for (let iter = 0; iter < 2; iter++) {
    // Rocks
    for (let i = 0; i < ROCK_COLLIDERS.length; i++) {
      const r = ROCK_COLLIDERS[i];
      const dx = resolvedX - r.x;
      const dz = resolvedZ - r.z;
      const distSq = dx * dx + dz * dz;
      const minDist = carRadius + r.scale * 0.9;
      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq) || 0.001;
        const overlap = minDist - dist;
        resolvedX += (dx / dist) * overlap;
        resolvedZ += (dz / dist) * overlap;
        collided = true;
      }
    }

    // Buildings
    for (let i = 0; i < BUILDING_COLLIDERS.length; i++) {
      const b = BUILDING_COLLIDERS[i];
      if (b.type === 'circle') {
        const dx = resolvedX - b.x;
        const dz = resolvedZ - b.z;
        const distSq = dx * dx + dz * dz;
        const minDist = carRadius + b.radius!;
        if (distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq) || 0.001;
          const overlap = minDist - dist;
          resolvedX += (dx / dist) * overlap;
          resolvedZ += (dz / dist) * overlap;
          collided = true;
        }
      } else {
        const closestX = Math.max(b.x - b.hw!, Math.min(b.x + b.hw!, resolvedX));
        const closestZ = Math.max(b.z - b.hd!, Math.min(b.z + b.hd!, resolvedZ));
        const dx = resolvedX - closestX;
        const dz = resolvedZ - closestZ;
        const distSq = dx * dx + dz * dz;
        const minDist = carRadius;
        if (distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const overlap = minDist - dist;
            resolvedX += (dx / dist) * overlap;
            resolvedZ += (dz / dist) * overlap;
          } else {
            const distLeft = Math.abs(resolvedX - (b.x - b.hw!));
            const distRight = Math.abs((b.x + b.hw!) - resolvedX);
            const distTop = Math.abs(resolvedZ - (b.z - b.hd!));
            const distBottom = Math.abs((b.z + b.hd!) - resolvedZ);
            const minEdge = Math.min(distLeft, distRight, distTop, distBottom);
            if (minEdge === distLeft) resolvedX = b.x - b.hw! - minDist;
            else if (minEdge === distRight) resolvedX = b.x + b.hw! + minDist;
            else if (minEdge === distTop) resolvedZ = b.z - b.hd! - minDist;
            else resolvedZ = b.z + b.hd! + minDist;
          }
          collided = true;
        }
      }
    }
  }

  return { x: resolvedX, z: resolvedZ, collided };
}

export const OffroadRover: React.FC = () => {
  const { camera } = useThree();
  const roverGroupRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Mesh[]>([]);
  const keysRef = useRef<Record<string, boolean>>({});

  const { setSpeed, setActiveSector, setActiveStationId, soundEnabled } = useGameStore();

  const vehicleState = useRef({
    x: 0,
    z: 24,
    y: 0,
    speed: 0,
    angle: 0,
    pitch: 0,
    roll: 0,
    maxSpeed: 0.9,
    acceleration: 0.035,
    deceleration: 0.015,
    reverseMax: -0.38,
    maxSteering: 0.05
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      soundEngine.init();
      keysRef.current[e.key.toLowerCase()] = true;
      keysRef.current[e.code] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
      keysRef.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    if (!roverGroupRef.current) return;

    const v = vehicleState.current;
    const keys = keysRef.current;

    // Acceleration & Braking
    if (keys['w'] || keys['arrowup']) {
      v.speed = Math.min(v.speed + v.acceleration, v.maxSpeed);
    } else if (keys['s'] || keys['arrowdown']) {
      v.speed = Math.max(v.speed - v.acceleration, v.reverseMax);
    } else {
      if (v.speed > 0) v.speed = Math.max(0, v.speed - v.deceleration);
      if (v.speed < 0) v.speed = Math.min(0, v.speed + v.deceleration);
    }

    // Steering
    if (keys['a'] || keys['arrowleft']) {
      v.angle += v.maxSteering * (v.speed >= 0 ? 1 : -1);
    }
    if (keys['d'] || keys['arrowright']) {
      v.angle -= v.maxSteering * (v.speed >= 0 ? 1 : -1);
    }

    if (keys[' ']) {
      v.speed *= 0.82;
    }

    // Raw Step Positions (X, Z)
    const rawNextX = v.x + Math.sin(v.angle) * v.speed;
    const rawNextZ = v.z + Math.cos(v.angle) * v.speed;

    const boundedX = Math.max(-230, Math.min(230, rawNextX));
    const boundedZ = Math.max(-230, Math.min(230, rawNextZ));

    const collision = resolveRoverCollisions(boundedX, boundedZ, 2.2);
    if (collision.collided) {
      if (Math.abs(v.speed) > 0.15) {
        v.speed *= -0.25;
      } else {
        v.speed *= 0.05;
      }
    }

    v.x = collision.x;
    v.z = collision.z;

    // 4-Wheel Raycast Terrain Height Sampling (Zero Clipping)
    const cosA = Math.cos(v.angle);
    const sinA = Math.sin(v.angle);

    const wheelOffsets = [
      { x: -2.25, z: 2.0 },  // FL
      { x: 2.25, z: 2.0 },   // FR
      { x: -2.25, z: -2.0 }, // RL
      { x: 2.25, z: -2.0 }   // RR
    ];

    const groundY = wheelOffsets.map(w => {
      const wx = v.x + (w.x * cosA + w.z * sinA);
      const wz = v.z + (-w.x * sinA + w.z * cosA);
      return getTerrainHeight(wx, wz);
    });

    const groundY_FL = groundY[0];
    const groundY_FR = groundY[1];
    const groundY_RL = groundY[2];
    const groundY_RR = groundY[3];

    const frontAvg = (groundY_FL + groundY_FR) * 0.5;
    const rearAvg = (groundY_RL + groundY_RR) * 0.5;
    const leftAvg = (groundY_FL + groundY_RL) * 0.5;
    const rightAvg = (groundY_FR + groundY_RR) * 0.5;

    const targetPitch = Math.atan2(frontAvg - rearAvg, 4.0);
    const targetRoll = Math.atan2(rightAvg - leftAvg, 4.5);

    v.pitch += (targetPitch - v.pitch) * 0.22;
    v.roll += (targetRoll - v.roll) * 0.22;

    const avgGroundY = (groundY_FL + groundY_FR + groundY_RL + groundY_RR) * 0.25;
    const targetChassisY = avgGroundY + 1.25;
    v.y += (targetChassisY - v.y) * 0.3;

    roverGroupRef.current.position.set(v.x, v.y, v.z);
    roverGroupRef.current.rotation.set(0, v.angle, 0);
    roverGroupRef.current.rotation.x = v.pitch;
    roverGroupRef.current.rotation.z = -v.roll;

    // Rotate Wheels & Animate Suspension Travel (Zero Floating Surface Contact)
    wheelsRef.current.forEach((w, i) => {
      if (w) {
        w.rotation.x += v.speed * 0.8;
        const exactLocalY = groundY[i] - avgGroundY;
        const clampedWheelY = Math.max(-0.65, Math.min(0.65, exactLocalY));
        w.position.y += (clampedWheelY - w.position.y) * 0.35;
      }
    });

    // Smooth Camera Follow
    const cameraOffset = new THREE.Vector3(
      v.x - Math.sin(v.angle) * 26,
      v.y + 16,
      v.z - Math.cos(v.angle) * 26
    );
    camera.position.lerp(cameraOffset, 0.1);
    camera.lookAt(v.x, v.y + 3, v.z);

    // Update Store Telemetry
    const speedKmh = Math.round(Math.abs(v.speed) * 90);
    setSpeed(speedKmh);
    soundEngine.updateEngine(Math.abs(v.speed) / v.maxSpeed, soundEnabled);

    // Proximity Radar Check for Cities
    let closestCity: (typeof CITIES_CONFIG)[0] | null = null;
    let minDist = Infinity;

    CITIES_CONFIG.forEach((c) => {
      const dx = v.x - c.x;
      const dz = v.z - c.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < c.radius + 2 && dist < minDist) {
        minDist = dist;
        closestCity = c;
      }
    });

    if (closestCity) {
      const cityObj = closestCity as (typeof CITIES_CONFIG)[0];
      setActiveStationId(cityObj.id);
      setActiveSector(cityObj.name.toUpperCase());
    } else {
      setActiveStationId(null);
      if (v.z < -100) {
        setActiveSector('MOUNTAIN PASS');
      } else {
        setActiveSector('SURFACE 01');
      }
    }
  });

  return (
    <group ref={roverGroupRef}>
      {/* Heavy Chassis */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <boxGeometry args={[3.6, 1.4, 5.8]} />
        <meshStandardMaterial color="#0284c7" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Cabin Glass */}
      <mesh position={[0, 2.6, 0.3]}>
        <boxGeometry args={[3.0, 1.2, 2.6]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.7} roughness={0.1} />
      </mesh>

      {/* 4 Wheels */}
      {[
        [-2.2, 1.1, 2.0],
        [2.2, 1.1, 2.0],
        [-2.2, 1.1, -2.0],
        [2.2, 1.1, -2.0]
      ].map((pos, idx) => (
        <mesh
          key={idx}
          ref={(el) => { if (el) wheelsRef.current[idx] = el; }}
          position={pos as [number, number, number]}
          rotation-z={Math.PI / 2}
          castShadow
        >
          <cylinderGeometry args={[1.1, 1.1, 1.0, 18]} />
          <meshStandardMaterial color="#0f172a" roughness={0.9} />
        </mesh>
      ))}

      {/* Spotlights */}
      {[-1.2, 1.2].map((dir, idx) => (
        <spotLight
          key={idx}
          position={[dir, 2.0, 2.8]}
          color="#00f0ff"
          intensity={5}
          distance={45}
          angle={Math.PI / 5}
          penumbra={0.4}
        />
      ))}
    </group>
  );
};
