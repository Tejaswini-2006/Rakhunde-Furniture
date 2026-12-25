import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import {
  AlmirahModel,
  AluminiumGlassDoorModel,
  BedModel,
  ChemicalPvcDoorModel,
  DiningTableModel,
  EtchedGlassModel,
  MaharajaSofaModel,
  ShowcaseModel,
  SlidingWindowModel,
  WoodenDoorModel,
} from './models';
import { ShowroomStaticFallback } from '../components/WebGLFallback';

function SelectedProduct({ itemId, woodFinish, aluFinish, fabricFinish, isOpen, onToggleOpen }) {
  switch (itemId) {
    case 'maharaja-sofa':
      return <MaharajaSofaModel woodFinish={woodFinish} fabricFinish={fabricFinish} />;
    case 'dining-table':
      return <DiningTableModel woodFinish={woodFinish} fabricFinish={fabricFinish} scale={0.92} />;
    case 'bed':
      return <BedModel woodFinish={woodFinish} fabricFinish={fabricFinish} />;
    case 'almirah':
      return <AlmirahModel woodFinish={woodFinish} isOpen={isOpen} onToggle={onToggleOpen} />;
    case 'showcase':
      return <ShowcaseModel woodFinish={woodFinish} isOpen={isOpen} onToggle={onToggleOpen} />;
    case 'domal-window':
      return <SlidingWindowModel aluFinish={aluFinish} variant="domal" isOpen={isOpen} onToggle={onToggleOpen} />;
    case 'alu-window':
      return <SlidingWindowModel aluFinish={aluFinish} variant="standard" isOpen={isOpen} onToggle={onToggleOpen} />;
    case 'wooden-door':
      return <WoodenDoorModel woodFinish={woodFinish} isOpen={isOpen} onToggle={onToggleOpen} />;
    case 'alu-glass-door':
      return <AluminiumGlassDoorModel aluFinish={aluFinish} isOpen={isOpen} onToggle={onToggleOpen} />;
    case 'pvc-door':
      return <ChemicalPvcDoorModel woodFinish={woodFinish} isOpen={isOpen} onToggle={onToggleOpen} />;
    case 'etched-glass':
      return <EtchedGlassModel aluFinish={aluFinish} />;
    default:
      return <MaharajaSofaModel woodFinish={woodFinish} fabricFinish={fabricFinish} />;
  }
}

/** Smoothly resets OrbitControls when selected product or resetCounter changes */
function CameraRig({ cameraPos, target, resetCounter }) {
  const controlsRef = useRef();

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.object.position.set(cameraPos[0], cameraPos[1], cameraPos[2]);
    controls.target.set(target[0], target[1], target[2]);
    controls.update();
  }, [cameraPos, target, resetCounter]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      minDistance={1.9}
      maxDistance={6.2}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI / 2 - 0.04}
    />
  );
}

/** Subtle circular showroom plinth */
function ShowroomPlinth() {
  return (
    <group position={[0, -0.04, 0]}>
      <mesh>
        <cylinderGeometry args={[1.95, 2.02, 0.08, 36]} />
        <meshStandardMaterial color="#EFE2C6" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.041, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.86, 1.94, 48]} />
        <meshStandardMaterial color="#C89214" metalness={0.78} roughness={0.28} />
      </mesh>
    </group>
  );
}

export default function ShowroomCanvas({
  item,
  woodFinish,
  aluFinish,
  fabricFinish,
  isOpen,
  onToggleOpen,
  resetCounter,
  active = true,
  lang = 'mr',
}) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <ShowroomStaticFallback lang={lang} itemName={item?.name?.[lang]} />;
  }

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'demand'}
      camera={{ position: item.cameraPos, fov: 42, near: 0.15, far: 25 }}
      gl={{ antialias: true, powerPreference: 'default', alpha: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          setContextLost(true);
        });
      }}
    >
      <color attach="background" args={['#FBF2E1']} />

      {/* Warm studio lighting without heavy per-frame dynamic shadow maps */}
      <ambientLight intensity={0.68} color="#FFF6E5" />
      <directionalLight position={[4, 6, 4]} intensity={1.3} color="#FFF1D4" />
      <directionalLight position={[-4, 3, -3]} intensity={0.55} color="#D7ECFA" />

      {/* Local Lightformers for realistic metal & glass reflections offline */}
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2.4} position={[0, 6, 2]} scale={[8, 4, 1]} color="#FFF8E8" />
        <Lightformer intensity={1.4} position={[-5, 2, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 4, 1]} color="#D2EBFA" />
        <Lightformer intensity={1.2} position={[5, 2, -1]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 4, 1]} color="#FCE2B6" />
        <Lightformer intensity={0.8} position={[0, 1, -5]} scale={[6, 3, 1]} color="#FFFFFF" />
      </Environment>

      <SelectedProduct
        itemId={item.id}
        woodFinish={woodFinish}
        aluFinish={aluFinish}
        fabricFinish={fabricFinish}
        isOpen={isOpen}
        onToggleOpen={onToggleOpen}
      />

      <ShowroomPlinth />
      <ContactShadows
        position={[0, 0.004, 0]}
        opacity={0.34}
        scale={4.8}
        blur={2.2}
        far={3.0}
        resolution={256}
        frames={1}
        color="#3D1A10"
      />

      <CameraRig
        cameraPos={item.cameraPos}
        target={item.target}
        resetCounter={resetCounter}
      />
    </Canvas>
  );
}
