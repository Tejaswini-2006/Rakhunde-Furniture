import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getBrushedMetalTexture,
  getEtchedGlassTexture,
  getFabricTexture,
  getFrostedBandTexture,
  getWoodTexture,
} from './textures';

/** Reusable PBR material builders tuned for smooth low-end Android rendering */
function useDisposedMaterial(factory, deps) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mat = useMemo(factory, deps);
  useEffect(() => () => mat.dispose(), [mat]);
  return mat;
}

function useWoodMat(woodFinish) {
  return useDisposedMaterial(() => {
    const map = getWoodTexture(woodFinish);
    return new THREE.MeshStandardMaterial({
      map,
      roughness: woodFinish.id === 'ivory' ? 0.36 : 0.44,
      metalness: 0.04,
    });
  }, [woodFinish]);
}

function useAluminiumMat(aluFinish) {
  return useDisposedMaterial(() => {
    const map = getBrushedMetalTexture(aluFinish);
    return new THREE.MeshStandardMaterial({
      map,
      metalness: aluFinish.metalness,
      roughness: aluFinish.roughness,
    });
  }, [aluFinish]);
}

function useFabricMat(fabricFinish) {
  return useDisposedMaterial(() => {
    const map = getFabricTexture(fabricFinish);
    return new THREE.MeshStandardMaterial({
      map,
      roughness: 0.86,
      metalness: 0.02,
    });
  }, [fabricFinish]);
}

function useGoldMat() {
  return useDisposedMaterial(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D8A52B',
        metalness: 0.82,
        roughness: 0.24,
      }),
    []
  );
}

function useClearGlassMat() {
  return useDisposedMaterial(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#DCEFF6',
        transparent: true,
        opacity: 0.34,
        roughness: 0.08,
        metalness: 0.05,
        reflectivity: 0.8,
        depthWrite: false,
      }),
    []
  );
}

/* ============================================================================
 * 1. MAHARAJA SOFA — Ornate carved crest, scrolled arms, tufted cushions
 * ============================================================================ */
export function MaharajaSofaModel({ woodFinish, fabricFinish, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const wood = useWoodMat(woodFinish);
  const fabric = useFabricMat(fabricFinish);
  const gold = useGoldMat();
  const cushionAccent = useDisposedMaterial(
    () => new THREE.MeshStandardMaterial({ color: fabricFinish.accent, roughness: 0.72, metalness: 0.1 }),
    [fabricFinish]
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Legs with gold tips */}
      {[
        [-0.95, -0.34],
        [0.95, -0.34],
        [-0.95, 0.34],
        [0.95, 0.34],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.12, 0]} material={wood} castShadow>
            <cylinderGeometry args={[0.045, 0.032, 0.24, 12]} />
          </mesh>
          <mesh position={[0, 0.035, 0]} material={gold}>
            <cylinderGeometry args={[0.036, 0.038, 0.07, 12]} />
          </mesh>
        </group>
      ))}

      {/* Lower wooden apron & gold trim */}
      <mesh position={[0, 0.26, 0]} material={wood} castShadow>
        <boxGeometry args={[2.12, 0.12, 0.82]} />
      </mesh>
      <mesh position={[0, 0.24, 0.415]} material={gold}>
        <boxGeometry args={[2.04, 0.045, 0.025]} />
      </mesh>
      <mesh position={[0, 0.24, -0.415]} material={gold}>
        <boxGeometry args={[2.04, 0.045, 0.025]} />
      </mesh>

      {/* Seat cushions (3 tufted blocks) */}
      {[-0.6, 0, 0.6].map((x, idx) => (
        <mesh key={idx} position={[x, 0.4, 0.03]} material={fabric} castShadow receiveShadow>
          <boxGeometry args={[0.58, 0.16, 0.72]} />
        </mesh>
      ))}

      {/* Backrest panel */}
      <mesh position={[0, 0.82, -0.34]} material={fabric} castShadow>
        <boxGeometry args={[1.92, 0.72, 0.14]} />
      </mesh>
      {/* Carved wood surround behind backrest */}
      <mesh position={[0, 0.84, -0.41]} material={wood} castShadow>
        <boxGeometry args={[2.06, 0.78, 0.08]} />
      </mesh>

      {/* Ornate royal gold crown crest */}
      <mesh position={[0, 1.24, -0.38]} material={gold} castShadow>
        <torusGeometry args={[0.42, 0.045, 10, 24, Math.PI]} />
      </mesh>
      <mesh position={[0, 1.33, -0.36]} material={fabric}>
        <cylinderGeometry args={[0.35, 0.35, 0.09, 20, 1, false, 0, Math.PI]} />
      </mesh>
      <mesh position={[0, 1.66, -0.38]} material={gold}>
        <sphereGeometry args={[0.075, 12, 12]} />
      </mesh>
      {[-0.58, 0.58].map((x, i) => (
        <mesh key={i} position={[x, 1.23, -0.38]} material={gold}>
          <torusGeometry args={[0.18, 0.032, 8, 16, Math.PI]} />
        </mesh>
      ))}

      {/* Scrolled armrests with gold caps */}
      {[-1.02, 1.02].map((x, i) => (
        <group key={i} position={[x, 0.56, 0]}>
          <mesh material={wood} castShadow>
            <boxGeometry args={[0.16, 0.42, 0.82]} />
          </mesh>
          <mesh position={[0, 0.22, 0.01]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
            <cylinderGeometry args={[0.095, 0.095, 0.84, 14]} />
          </mesh>
          <mesh position={[0, 0.22, 0.43]} material={fabric}>
            <sphereGeometry args={[0.085, 12, 12]} />
          </mesh>
        </group>
      ))}

      {/* Accent throw pillows */}
      {[-0.68, 0.68].map((x, i) => (
        <mesh
          key={i}
          position={[x, 0.63, -0.16]}
          rotation={[-0.25, i === 0 ? 0.32 : -0.32, i === 0 ? -0.1 : 0.1]}
          material={cushionAccent}
          castShadow
        >
          <boxGeometry args={[0.32, 0.28, 0.1]} />
        </mesh>
      ))}
    </group>
  );
}

/* ============================================================================
 * 2. DINING TABLE + 4 MATCHING CHAIRS
 * ============================================================================ */
function DiningChair({ position, rotation, wood, fabric, gold }) {
  return (
    <group position={position} rotation={rotation}>
      {/* 4 legs */}
      {[
        [-0.18, -0.18],
        [0.18, -0.18],
        [-0.18, 0.18],
        [0.18, 0.18],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} material={wood} castShadow>
          <boxGeometry args={[0.045, 0.44, 0.045]} />
        </mesh>
      ))}
      {/* Seat */}
      <mesh position={[0, 0.45, 0]} material={wood}>
        <boxGeometry args={[0.42, 0.045, 0.42]} />
      </mesh>
      <mesh position={[0, 0.485, 0]} material={fabric} castShadow>
        <boxGeometry args={[0.39, 0.045, 0.39]} />
      </mesh>
      {/* Backrest posts & upholstered pad */}
      {[-0.18, 0.18].map((x, i) => (
        <mesh key={i} position={[x, 0.72, -0.19]} material={wood} castShadow>
          <boxGeometry args={[0.045, 0.56, 0.045]} />
        </mesh>
      ))}
      <mesh position={[0, 0.78, -0.19]} material={fabric}>
        <boxGeometry args={[0.34, 0.34, 0.045]} />
      </mesh>
      <mesh position={[0, 0.99, -0.19]} material={gold}>
        <boxGeometry args={[0.41, 0.032, 0.05]} />
      </mesh>
    </group>
  );
}

export function DiningTableModel({ woodFinish, fabricFinish, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const wood = useWoodMat(woodFinish);
  const fabric = useFabricMat(fabricFinish);
  const gold = useGoldMat();

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Table legs */}
      {[
        [-0.78, -0.4],
        [0.78, -0.4],
        [-0.78, 0.4],
        [0.78, 0.4],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.36, 0]} material={wood} castShadow>
            <boxGeometry args={[0.085, 0.72, 0.085]} />
          </mesh>
          <mesh position={[0, 0.04, 0]} material={gold}>
            <boxGeometry args={[0.095, 0.06, 0.095]} />
          </mesh>
        </group>
      ))}
      {/* Apron frame */}
      <mesh position={[0, 0.68, 0]} material={wood}>
        <boxGeometry args={[1.66, 0.09, 0.88]} />
      </mesh>
      {/* Solid wood tabletop */}
      <mesh position={[0, 0.75, 0]} material={wood} castShadow receiveShadow>
        <boxGeometry args={[1.88, 0.065, 1.08]} />
      </mesh>
      {/* Thin gold inlay border on top */}
      <mesh position={[0, 0.784, 0]} material={gold}>
        <boxGeometry args={[1.56, 0.008, 0.76]} />
      </mesh>
      <mesh position={[0, 0.787, 0]} material={wood}>
        <boxGeometry args={[1.51, 0.008, 0.71]} />
      </mesh>

      {/* Center decorative brass bowl */}
      <mesh position={[0, 0.825, 0]} material={gold}>
        <cylinderGeometry args={[0.14, 0.08, 0.075, 18]} />
      </mesh>

      {/* 4 Dining chairs */}
      <DiningChair position={[-0.45, 0, 0.62]} rotation={[0, Math.PI, 0]} wood={wood} fabric={fabric} gold={gold} />
      <DiningChair position={[0.45, 0, 0.62]} rotation={[0, Math.PI, 0]} wood={wood} fabric={fabric} gold={gold} />
      <DiningChair position={[-0.45, 0, -0.62]} rotation={[0, 0, 0]} wood={wood} fabric={fabric} gold={gold} />
      <DiningChair position={[0.45, 0, -0.62]} rotation={[0, 0, 0]} wood={wood} fabric={fabric} gold={gold} />
    </group>
  );
}

/* ============================================================================
 * 3. WOODEN DOUBLE BED
 * ============================================================================ */
export function BedModel({ woodFinish, fabricFinish, position = [0, 0, 0] }) {
  const wood = useWoodMat(woodFinish);
  const fabric = useFabricMat(fabricFinish);
  const gold = useGoldMat();
  const sheetMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#FAF2E3', roughness: 0.85 }), []);

  return (
    <group position={position}>
      {/* Legs */}
      {[
        [-0.86, -1.0],
        [0.86, -1.0],
        [-0.86, 1.0],
        [0.86, 1.0],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.1, z]} material={wood} castShadow>
          <boxGeometry args={[0.09, 0.2, 0.09]} />
        </mesh>
      ))}
      {/* Platform base */}
      <mesh position={[0, 0.28, 0]} material={wood} castShadow receiveShadow>
        <boxGeometry args={[1.86, 0.24, 2.12]} />
      </mesh>
      {/* Headboard with cushion & gold inlay */}
      <mesh position={[0, 0.72, -1.04]} material={wood} castShadow>
        <boxGeometry args={[1.92, 1.12, 0.1]} />
      </mesh>
      <mesh position={[0, 0.82, -0.975]} material={fabric}>
        <boxGeometry args={[1.6, 0.56, 0.06]} />
      </mesh>
      <mesh position={[0, 1.24, -0.985]} material={gold}>
        <boxGeometry args={[1.84, 0.04, 0.03]} />
      </mesh>
      {/* Low footboard */}
      <mesh position={[0, 0.38, 1.05]} material={wood} castShadow>
        <boxGeometry args={[1.88, 0.42, 0.08]} />
      </mesh>
      {/* Mattress */}
      <mesh position={[0, 0.48, 0.02]} material={sheetMat} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.22, 1.96]} />
      </mesh>
      {/* Maroon bed runner */}
      <mesh position={[0, 0.595, 0.52]} material={fabric}>
        <boxGeometry args={[1.72, 0.025, 0.62]} />
      </mesh>
      {/* Pillows */}
      {[-0.44, 0.44].map((x, i) => (
        <mesh key={i} position={[x, 0.64, -0.7]} material={sheetMat} castShadow>
          <boxGeometry args={[0.62, 0.12, 0.36]} />
        </mesh>
      ))}
    </group>
  );
}

/* ============================================================================
 * 4. WOODEN ALMIRAH (Double doors swing open on tap)
 * ============================================================================ */
export function AlmirahModel({ woodFinish, isOpen = false, onToggle }) {
  const wood = useWoodMat(woodFinish);
  const gold = useGoldMat();
  const interiorMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4A2B18', roughness: 0.72 }), []);
  const leftPivot = useRef();
  const rightPivot = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetLeft = isOpen ? -Math.PI * 0.58 : 0;
    const targetRight = isOpen ? Math.PI * 0.58 : 0;
    if (leftPivot.current) leftPivot.current.rotation.y = THREE.MathUtils.lerp(leftPivot.current.rotation.y, targetLeft, dt * 6);
    if (rightPivot.current) rightPivot.current.rotation.y = THREE.MathUtils.lerp(rightPivot.current.rotation.y, targetRight, dt * 6);
  });

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onToggle?.();
      }}
    >
      {/* Base plinth */}
      <mesh position={[0, 0.06, 0]} material={wood} castShadow>
        <boxGeometry args={[1.38, 0.12, 0.58]} />
      </mesh>
      {/* Back panel */}
      <mesh position={[0, 1.02, -0.25]} material={interiorMat} castShadow>
        <boxGeometry args={[1.34, 1.84, 0.04]} />
      </mesh>
      {/* Side panels */}
      {[-0.65, 0.65].map((x, i) => (
        <mesh key={i} position={[x, 1.02, 0]} material={wood} castShadow>
          <boxGeometry args={[0.06, 1.84, 0.54]} />
        </mesh>
      ))}
      {/* Top panel & crown cornice */}
      <mesh position={[0, 1.94, 0]} material={wood} castShadow>
        <boxGeometry args={[1.36, 0.06, 0.56]} />
      </mesh>
      <mesh position={[0, 2.0, 0.02]} material={wood} castShadow>
        <boxGeometry args={[1.44, 0.08, 0.62]} />
      </mesh>
      <mesh position={[0, 1.99, 0.335]} material={gold}>
        <boxGeometry args={[1.42, 0.025, 0.015]} />
      </mesh>

      {/* Interior shelves visible when opened */}
      {[0.5, 0.95, 1.4].map((y, i) => (
        <mesh key={i} position={[0, y, -0.02]} material={wood}>
          <boxGeometry args={[1.24, 0.04, 0.44]} />
        </mesh>
      ))}
      {/* Hanging rod */}
      <mesh position={[0, 1.72, 0.02]} rotation={[0, 0, Math.PI / 2]} material={gold}>
        <cylinderGeometry args={[0.018, 0.018, 1.24, 10]} />
      </mesh>

      {/* Left hinged door */}
      <group ref={leftPivot} position={[-0.63, 1.02, 0.25]}>
        <mesh position={[0.31, 0, 0]} material={wood} castShadow>
          <boxGeometry args={[0.62, 1.78, 0.045]} />
        </mesh>
        <mesh position={[0.31, 0.38, 0.026]} material={gold}>
          <boxGeometry args={[0.42, 0.64, 0.01]} />
        </mesh>
        <mesh position={[0.31, 0.38, 0.032]} material={wood}>
          <boxGeometry args={[0.38, 0.6, 0.01]} />
        </mesh>
        {/* Brass handle */}
        <mesh position={[0.55, 0, 0.045]} material={gold}>
          <cylinderGeometry args={[0.014, 0.014, 0.22, 8]} />
        </mesh>
      </group>

      {/* Right hinged door */}
      <group ref={rightPivot} position={[0.63, 1.02, 0.25]}>
        <mesh position={[-0.31, 0, 0]} material={wood} castShadow>
          <boxGeometry args={[0.62, 1.78, 0.045]} />
        </mesh>
        <mesh position={[-0.31, 0.38, 0.026]} material={gold}>
          <boxGeometry args={[0.42, 0.64, 0.01]} />
        </mesh>
        <mesh position={[-0.31, 0.38, 0.032]} material={wood}>
          <boxGeometry args={[0.38, 0.6, 0.01]} />
        </mesh>
        <mesh position={[-0.55, 0, 0.045]} material={gold}>
          <cylinderGeometry args={[0.014, 0.014, 0.22, 8]} />
        </mesh>
      </group>
    </group>
  );
}

/* ============================================================================
 * 5. SHOWCASE (Glass doors swing open on tap)
 * ============================================================================ */
export function ShowcaseModel({ woodFinish, isOpen = false, onToggle }) {
  const wood = useWoodMat(woodFinish);
  const gold = useGoldMat();
  const glass = useClearGlassMat();
  const vaseMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8B151B', roughness: 0.28, metalness: 0.15 }), []);
  const leftPivot = useRef();
  const rightPivot = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetLeft = isOpen ? -Math.PI * 0.56 : 0;
    const targetRight = isOpen ? Math.PI * 0.56 : 0;
    if (leftPivot.current) leftPivot.current.rotation.y = THREE.MathUtils.lerp(leftPivot.current.rotation.y, targetLeft, dt * 6);
    if (rightPivot.current) rightPivot.current.rotation.y = THREE.MathUtils.lerp(rightPivot.current.rotation.y, targetRight, dt * 6);
  });

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onToggle?.();
      }}
    >
      {/* Lower wooden cabinet */}
      <mesh position={[0, 0.35, 0]} material={wood} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.7, 0.48]} />
      </mesh>
      {/* Drawer fronts + gold pulls */}
      {[-0.34, 0.34].map((x, i) => (
        <group key={i} position={[x, 0.38, 0.25]}>
          <mesh material={wood}>
            <boxGeometry args={[0.6, 0.26, 0.03]} />
          </mesh>
          <mesh position={[0, 0, 0.03]} rotation={[0, 0, Math.PI / 2]} material={gold}>
            <cylinderGeometry args={[0.012, 0.012, 0.14, 8]} />
          </mesh>
        </group>
      ))}
      {/* Back & sides of upper display */}
      <mesh position={[0, 1.32, -0.21]} material={wood}>
        <boxGeometry args={[1.34, 1.24, 0.04]} />
      </mesh>
      {[-0.65, 0.65].map((x, i) => (
        <mesh key={i} position={[x, 1.32, 0]} material={wood} castShadow>
          <boxGeometry args={[0.06, 1.24, 0.44]} />
        </mesh>
      ))}
      {/* Crown top */}
      <mesh position={[0, 1.98, 0.02]} material={wood} castShadow>
        <boxGeometry args={[1.44, 0.09, 0.5]} />
      </mesh>
      {/* Display shelves + simple decorative objects */}
      {[1.1, 1.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} material={glass}>
          <boxGeometry args={[1.24, 0.025, 0.36]} />
        </mesh>
      ))}
      <mesh position={[-0.32, 1.26, 0]} material={gold}>
        <cylinderGeometry args={[0.07, 0.1, 0.28, 12]} />
      </mesh>
      <mesh position={[0.28, 1.24, 0]} material={vaseMat}>
        <sphereGeometry args={[0.11, 14, 14]} />
      </mesh>
      <mesh position={[0, 1.66, 0]} material={vaseMat}>
        <cylinderGeometry args={[0.06, 0.09, 0.26, 12]} />
      </mesh>

      {/* Left glass door */}
      <group ref={leftPivot} position={[-0.63, 1.32, 0.21]}>
        <mesh position={[0.31, 0, 0]} material={glass}>
          <boxGeometry args={[0.56, 1.16, 0.02]} />
        </mesh>
        {/* Frame edges */}
        <mesh position={[0.03, 0, 0]} material={wood}>
          <boxGeometry args={[0.055, 1.22, 0.04]} />
        </mesh>
        <mesh position={[0.59, 0, 0]} material={wood}>
          <boxGeometry args={[0.055, 1.22, 0.04]} />
        </mesh>
        <mesh position={[0.31, 0.59, 0]} material={wood}>
          <boxGeometry args={[0.62, 0.05, 0.04]} />
        </mesh>
        <mesh position={[0.31, -0.59, 0]} material={wood}>
          <boxGeometry args={[0.62, 0.05, 0.04]} />
        </mesh>
        <mesh position={[0.56, 0, 0.035]} material={gold}>
          <sphereGeometry args={[0.024, 10, 10]} />
        </mesh>
      </group>

      {/* Right glass door */}
      <group ref={rightPivot} position={[0.63, 1.32, 0.21]}>
        <mesh position={[-0.31, 0, 0]} material={glass}>
          <boxGeometry args={[0.56, 1.16, 0.02]} />
        </mesh>
        <mesh position={[-0.03, 0, 0]} material={wood}>
          <boxGeometry args={[0.055, 1.22, 0.04]} />
        </mesh>
        <mesh position={[-0.59, 0, 0]} material={wood}>
          <boxGeometry args={[0.055, 1.22, 0.04]} />
        </mesh>
        <mesh position={[-0.31, 0.59, 0]} material={wood}>
          <boxGeometry args={[0.62, 0.05, 0.04]} />
        </mesh>
        <mesh position={[-0.31, -0.59, 0]} material={wood}>
          <boxGeometry args={[0.62, 0.05, 0.04]} />
        </mesh>
        <mesh position={[-0.56, 0, 0.035]} material={gold}>
          <sphereGeometry args={[0.024, 10, 10]} />
        </mesh>
      </group>
    </group>
  );
}

/* ============================================================================
 * 6 & 7. DOMAL & ALUMINIUM SLIDING WINDOWS (Slide open/close on tap)
 * ============================================================================ */
export function SlidingWindowModel({
  aluFinish,
  variant = 'domal',
  isOpen = false,
  onToggle,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) {
  const alu = useAluminiumMat(aluFinish);
  const gold = useGoldMat();
  const glass = useClearGlassMat();
  const sashRef = useRef();
  const isDomal = variant === 'domal';
  const frameDepth = isDomal ? 0.14 : 0.095;
  const frameThick = isDomal ? 0.08 : 0.058;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetX = isOpen ? -0.34 : 0.43;
    if (sashRef.current) {
      sashRef.current.position.x = THREE.MathUtils.lerp(sashRef.current.position.x, targetX, dt * 6);
    }
  });

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        if (!onToggle) return;
        e.stopPropagation();
        onToggle();
      }}
    >
      {/* Outer frame */}
      <mesh position={[0, 1.72, 0]} material={alu} castShadow>
        <boxGeometry args={[1.92, frameThick, frameDepth]} />
      </mesh>
      <mesh position={[0, 0.42, 0]} material={alu} castShadow>
        <boxGeometry args={[1.92, frameThick, frameDepth]} />
      </mesh>
      <mesh position={[-0.92, 1.07, 0]} material={alu} castShadow>
        <boxGeometry args={[frameThick, 1.38, frameDepth]} />
      </mesh>
      <mesh position={[0.92, 1.07, 0]} material={alu} castShadow>
        <boxGeometry args={[frameThick, 1.38, frameDepth]} />
      </mesh>

      {/* Fixed left sash */}
      <group position={[-0.43, 1.07, -0.022]}>
        <mesh material={glass}>
          <boxGeometry args={[0.84, 1.16, 0.015]} />
        </mesh>
        <mesh position={[0, 0.59, 0]} material={alu}><boxGeometry args={[0.9, 0.048, 0.04]} /></mesh>
        <mesh position={[0, -0.59, 0]} material={alu}><boxGeometry args={[0.9, 0.048, 0.04]} /></mesh>
        <mesh position={[-0.43, 0, 0]} material={alu}><boxGeometry args={[0.048, 1.22, 0.04]} /></mesh>
        <mesh position={[0.43, 0, 0]} material={alu}><boxGeometry args={[0.048, 1.22, 0.04]} /></mesh>
        {/* Subtle security bar only on standard aluminium variant */}
        {!isDomal && (
          <>
            <mesh position={[0, 0.2, -0.04]} material={alu}><boxGeometry args={[1.76, 0.018, 0.018]} /></mesh>
            <mesh position={[0, -0.2, -0.04]} material={alu}><boxGeometry args={[1.76, 0.018, 0.018]} /></mesh>
          </>
        )}
      </group>

      {/* Sliding right sash */}
      <group ref={sashRef} position={[0.43, 1.07, 0.025]}>
        <mesh material={glass}>
          <boxGeometry args={[0.84, 1.16, 0.015]} />
        </mesh>
        <mesh position={[0, 0.59, 0]} material={alu}><boxGeometry args={[0.9, 0.048, 0.04]} /></mesh>
        <mesh position={[0, -0.59, 0]} material={alu}><boxGeometry args={[0.9, 0.048, 0.04]} /></mesh>
        <mesh position={[-0.43, 0, 0]} material={alu}><boxGeometry args={[0.048, 1.22, 0.04]} /></mesh>
        <mesh position={[0.43, 0, 0]} material={alu}><boxGeometry args={[0.048, 1.22, 0.04]} /></mesh>
        {/* Handle lock */}
        <mesh position={[0.37, 0, 0.032]} material={gold}>
          <boxGeometry args={[0.03, 0.16, 0.03]} />
        </mesh>
      </group>

      {/* Support pedestal bar only for showroom visual balance */}
      {isDomal && (
        <mesh position={[0, 0.36, 0]} material={alu}>
          <boxGeometry args={[2.0, 0.04, 0.18]} />
        </mesh>
      )}
    </group>
  );
}

/* ============================================================================
 * 8. WOODEN DOOR (Swings open/close on tap)
 * ============================================================================ */
export function WoodenDoorModel({ woodFinish, isOpen = false, onToggle }) {
  const wood = useWoodMat(woodFinish);
  const gold = useGoldMat();
  const pivotRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = isOpen ? -Math.PI * 0.42 : 0;
    if (pivotRef.current) {
      pivotRef.current.rotation.y = THREE.MathUtils.lerp(pivotRef.current.rotation.y, target, dt * 6);
    }
  });

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onToggle?.();
      }}
    >
      {/* Door frame */}
      <mesh position={[-0.53, 1.07, 0]} material={wood} castShadow><boxGeometry args={[0.09, 2.14, 0.14]} /></mesh>
      <mesh position={[0.53, 1.07, 0]} material={wood} castShadow><boxGeometry args={[0.09, 2.14, 0.14]} /></mesh>
      <mesh position={[0, 2.12, 0]} material={wood} castShadow><boxGeometry args={[1.15, 0.09, 0.14]} /></mesh>

      {/* Hinged door leaf */}
      <group ref={pivotRef} position={[-0.48, 1.04, 0]}>
        <mesh position={[0.48, 0, 0]} material={wood} castShadow receiveShadow>
          <boxGeometry args={[0.96, 2.04, 0.06]} />
        </mesh>
        {/* Raised decorative panels */}
        {[0.48, -0.42].map((y, idx) => (
          <group key={idx} position={[0.48, y, 0.036]}>
            <mesh material={gold}>
              <boxGeometry args={[0.64, 0.64, 0.008]} />
            </mesh>
            <mesh position={[0, 0, 0.008]} material={wood}>
              <boxGeometry args={[0.58, 0.58, 0.014]} />
            </mesh>
          </group>
        ))}
        {/* Brass lock plate & lever */}
        <mesh position={[0.86, -0.05, 0.042]} material={gold}>
          <boxGeometry args={[0.045, 0.22, 0.015]} />
        </mesh>
        <mesh position={[0.81, -0.02, 0.075]} rotation={[0, 0, Math.PI / 2]} material={gold}>
          <cylinderGeometry args={[0.014, 0.014, 0.12, 8]} />
        </mesh>
      </group>
    </group>
  );
}

/* ============================================================================
 * 9. ALUMINIUM GLASS DOOR (Swings open/close on tap)
 * ============================================================================ */
export function AluminiumGlassDoorModel({
  aluFinish,
  isOpen = false,
  onToggle,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) {
  const alu = useAluminiumMat(aluFinish);
  const gold = useGoldMat();
  const frostedMat = useMemo(() => {
    const map = getFrostedBandTexture();
    return new THREE.MeshPhysicalMaterial({
      map,
      transparent: true,
      opacity: 0.72,
      roughness: 0.14,
      metalness: 0.05,
      depthWrite: false,
    });
  }, []);
  const pivotRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = isOpen ? -Math.PI * 0.44 : 0;
    if (pivotRef.current) {
      pivotRef.current.rotation.y = THREE.MathUtils.lerp(pivotRef.current.rotation.y, target, dt * 6);
    }
  });

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        if (!onToggle) return;
        e.stopPropagation();
        onToggle();
      }}
    >
      {/* Slim outer frame */}
      <mesh position={[-0.52, 1.07, 0]} material={alu} castShadow><boxGeometry args={[0.07, 2.14, 0.1]} /></mesh>
      <mesh position={[0.52, 1.07, 0]} material={alu} castShadow><boxGeometry args={[0.07, 2.14, 0.1]} /></mesh>
      <mesh position={[0, 2.12, 0]} material={alu} castShadow><boxGeometry args={[1.11, 0.07, 0.1]} /></mesh>

      {/* Hinged glass door leaf */}
      <group ref={pivotRef} position={[-0.48, 1.04, 0]}>
        <mesh position={[0.48, 0, 0]} material={frostedMat}>
          <boxGeometry args={[0.84, 1.9, 0.022]} />
        </mesh>
        {/* Stile & rail aluminium borders */}
        <mesh position={[0.04, 0, 0]} material={alu}><boxGeometry args={[0.075, 2.02, 0.055]} /></mesh>
        <mesh position={[0.92, 0, 0]} material={alu}><boxGeometry args={[0.075, 2.02, 0.055]} /></mesh>
        <mesh position={[0.48, 0.98, 0]} material={alu}><boxGeometry args={[0.95, 0.07, 0.055]} /></mesh>
        <mesh position={[0.48, -0.97, 0]} material={alu}><boxGeometry args={[0.95, 0.11, 0.055]} /></mesh>
        {/* Long push/pull handle */}
        <mesh position={[0.82, 0.02, 0.06]} material={gold}>
          <cylinderGeometry args={[0.015, 0.015, 0.44, 10]} />
        </mesh>
        <mesh position={[0.82, 0.02, -0.06]} material={gold}>
          <cylinderGeometry args={[0.015, 0.015, 0.44, 10]} />
        </mesh>
      </group>
    </group>
  );
}

/* ============================================================================
 * 10. CHEMICAL (PVC/WPC) DOOR (Swings open/close on tap)
 * ============================================================================ */
export function ChemicalPvcDoorModel({ woodFinish, isOpen = false, onToggle }) {
  const wpc = useWoodMat(woodFinish);
  const gold = useGoldMat();
  const grooveMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#C9B390', roughness: 0.32, metalness: 0.55 }), []);
  const pivotRef = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = isOpen ? -Math.PI * 0.42 : 0;
    if (pivotRef.current) {
      pivotRef.current.rotation.y = THREE.MathUtils.lerp(pivotRef.current.rotation.y, target, dt * 6);
    }
  });

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onToggle?.();
      }}
    >
      {/* Frame */}
      <mesh position={[-0.52, 1.07, 0]} material={wpc} castShadow><boxGeometry args={[0.08, 2.14, 0.12]} /></mesh>
      <mesh position={[0.52, 1.07, 0]} material={wpc} castShadow><boxGeometry args={[0.08, 2.14, 0.12]} /></mesh>
      <mesh position={[0, 2.12, 0]} material={wpc} castShadow><boxGeometry args={[1.12, 0.08, 0.12]} /></mesh>

      {/* Hinged waterproof composite door leaf */}
      <group ref={pivotRef} position={[-0.47, 1.04, 0]}>
        <mesh position={[0.47, 0, 0]} material={wpc} castShadow receiveShadow>
          <boxGeometry args={[0.94, 2.02, 0.05]} />
        </mesh>
        {/* Horizontal contemporary groove strips */}
        {[-0.6, -0.3, 0, 0.3, 0.6].map((y, i) => (
          <mesh key={i} position={[0.47, y, 0.029]} material={grooveMat}>
            <boxGeometry args={[0.84, 0.022, 0.008]} />
          </mesh>
        ))}
        {/* Vertical inlay bar */}
        <mesh position={[0.24, 0, 0.03]} material={gold}>
          <boxGeometry args={[0.025, 1.72, 0.008]} />
        </mesh>
        {/* Handle */}
        <mesh position={[0.84, -0.02, 0.055]} rotation={[0, 0, Math.PI / 2]} material={gold}>
          <cylinderGeometry args={[0.013, 0.013, 0.11, 8]} />
        </mesh>
      </group>
    </group>
  );
}

/* ============================================================================
 * 11. ETCHED DESIGN GLASS PANEL
 * ============================================================================ */
export function EtchedGlassModel({ aluFinish }) {
  const alu = useAluminiumMat(aluFinish);
  const etchedMat = useMemo(() => {
    const map = getEtchedGlassTexture();
    return new THREE.MeshPhysicalMaterial({
      map,
      transparent: true,
      opacity: 0.9,
      roughness: 0.22,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
  }, []);

  return (
    <group>
      {/* Stand base */}
      <mesh position={[0, 0.06, 0]} material={alu} castShadow>
        <boxGeometry args={[1.45, 0.12, 0.38]} />
      </mesh>
      {/* Side & top frame */}
      <mesh position={[-0.66, 1.08, 0]} material={alu} castShadow><boxGeometry args={[0.065, 1.98, 0.08]} /></mesh>
      <mesh position={[0.66, 1.08, 0]} material={alu} castShadow><boxGeometry args={[0.065, 1.98, 0.08]} /></mesh>
      <mesh position={[0, 2.04, 0]} material={alu} castShadow><boxGeometry args={[1.38, 0.065, 0.08]} /></mesh>
      {/* Etched decorative glass sheet */}
      <mesh position={[0, 1.06, 0]} material={etchedMat}>
        <planeGeometry args={[1.25, 1.9]} />
      </mesh>
    </group>
  );
}
