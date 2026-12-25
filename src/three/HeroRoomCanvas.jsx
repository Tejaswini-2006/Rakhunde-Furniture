import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { ALUMINIUM_FINISHES, FABRIC_FINISHES, WOOD_FINISHES } from '../data/shopData';
import {
  AluminiumGlassDoorModel,
  DiningTableModel,
  MaharajaSofaModel,
  SlidingWindowModel,
} from './models';
import { getFloorTileTexture } from './textures';
import { HeroStaticFallback } from '../components/WebGLFallback';

/** Warm showroom room containing sofa, dining table, aluminium window & glass door */
function HeroRoomScene({ scrollProgressRef }) {
  const { camera } = useThree();
  const groupRef = useRef();

  const floorTex = useMemo(() => getFloorTileTexture(), []);
  const wallMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#F6EBD4', roughness: 0.92 }), []);
  const dadoMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6E1420', roughness: 0.78 }), []);
  const goldTrimMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#D4A024', metalness: 0.72, roughness: 0.3 }), []);
  const rugMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7A131C', roughness: 0.95 }), []);
  const ceilingLightMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#FFF6D6' }), []);

  const teak = WOOD_FINISHES[0];
  const velvetMaroon = FABRIC_FINISHES[0];
  const champagne = ALUMINIUM_FINISHES[0];
  const matteBlack = ALUMINIUM_FINISHES[2];

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = scrollProgressRef?.current ?? 0;
    const t = state.clock.getElapsedTime();

    // Gentle camera drift driven by GSAP ScrollTrigger progress + subtle ambient sway
    const targetX = THREE.MathUtils.lerp(-1.1, 1.35, p) + Math.sin(t * 0.25) * 0.14;
    const targetY = THREE.MathUtils.lerp(2.25, 1.65, p);
    const targetZ = THREE.MathUtils.lerp(6.4, 4.95, p);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, dt * 3.5);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, dt * 3.5);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, dt * 3.5);
    camera.lookAt(0.05, 0.95, -0.5);
  });

  return (
    <group ref={groupRef}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial map={floorTex} roughness={0.35} metalness={0.05} />
      </mesh>

      {/* Warm cream back wall */}
      <mesh position={[0, 2.2, -3.0]} receiveShadow material={wallMat}>
        <planeGeometry args={[12, 4.4]} />
      </mesh>
      {/* Side walls */}
      <mesh position={[-5.0, 2.2, 1.2]} rotation={[0, Math.PI / 2, 0]} material={wallMat}>
        <planeGeometry args={[9, 4.4]} />
      </mesh>
      <mesh position={[5.0, 2.2, 1.2]} rotation={[0, -Math.PI / 2, 0]} material={wallMat}>
        <planeGeometry args={[9, 4.4]} />
      </mesh>

      {/* Visiting-card maroon wainscot band & gold moulding along back wall */}
      <mesh position={[0, 0.36, -2.97]} material={dadoMat}>
        <boxGeometry args={[10.5, 0.72, 0.05]} />
      </mesh>
      <mesh position={[0, 0.73, -2.94]} material={goldTrimMat}>
        <boxGeometry args={[10.5, 0.05, 0.05]} />
      </mesh>

      {/* Sky glow backdrop behind aluminium window so glass reads clearly */}
      <mesh position={[-2.1, 1.8, -3.08]}>
        <planeGeometry args={[2.1, 1.55]} />
        <meshBasicMaterial color="#CFEAF6" />
      </mesh>

      {/* Decorative area rug under sofa */}
      <mesh position={[-1.35, 0.01, -0.65]} rotation={[-Math.PI / 2, 0, 0]} material={rugMat}>
        <planeGeometry args={[3.1, 2.0]} />
      </mesh>
      <mesh position={[-1.35, 0.013, -0.65]} rotation={[-Math.PI / 2, 0, 0]} material={goldTrimMat}>
        <ringGeometry args={[0.85, 0.9, 32]} />
      </mesh>

      {/* Ceiling pendant glow accents */}
      {[-1.5, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 3.6, -0.5]} material={ceilingLightMat}>
          <sphereGeometry args={[0.12, 12, 12]} />
        </mesh>
      ))}

      {/* 1. Aluminium Sliding Window on back-left wall */}
      <SlidingWindowModel
        aluFinish={matteBlack}
        variant="domal"
        position={[-2.1, 0.8, -2.92]}
        scale={1.05}
      />

      {/* 2. Aluminium Glass Door on back-right wall */}
      <AluminiumGlassDoorModel
        aluFinish={champagne}
        position={[2.55, 0, -2.9]}
        scale={1.12}
      />

      {/* 3. Maharaja Sofa */}
      <MaharajaSofaModel
        woodFinish={teak}
        fabricFinish={velvetMaroon}
        position={[-1.4, 0, -1.0]}
        rotation={[0, 0.25, 0]}
        scale={0.98}
      />

      {/* 4. Dining Table Set */}
      <DiningTableModel
        woodFinish={teak}
        fabricFinish={velvetMaroon}
        position={[1.5, 0, -0.35]}
        rotation={[0, -0.28, 0]}
        scale={0.88}
      />
    </group>
  );
}

export default function HeroRoomCanvas({ scrollProgressRef, active = true, lang = 'mr' }) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <HeroStaticFallback lang={lang} />;
  }

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'demand'}
      camera={{ position: [-1.1, 2.25, 6.4], fov: 44, near: 0.2, far: 30 }}
      gl={{ antialias: true, powerPreference: 'default', alpha: false }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          setContextLost(true);
        });
      }}
    >
      <color attach="background" args={['#F2E2C4']} />
      <fog attach="fog" args={['#F2E2C4', 8, 17]} />

      {/* Lightweight local lighting — zero external HDR fetch */}
      <ambientLight intensity={0.62} color="#FFF4E0" />
      <directionalLight
        position={[3.5, 6, 4.5]}
        intensity={1.35}
        color="#FFF2D6"
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={4}
        shadow-camera-bottom={-3}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-bias={-0.001}
      />
      <directionalLight position={[-4, 3, -1]} intensity={0.42} color="#CFE9FF" />

      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2.2} position={[0, 5, 2]} scale={[8, 4, 1]} color="#FFF4DC" />
        <Lightformer intensity={1.1} position={[-5, 2, 1]} rotation={[0, Math.PI / 2, 0]} scale={[6, 3, 1]} color="#CBE8F7" />
        <Lightformer intensity={0.9} position={[5, 2, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 3, 1]} color="#FDE3B2" />
      </Environment>

      <HeroRoomScene scrollProgressRef={scrollProgressRef} />
    </Canvas>
  );
}
