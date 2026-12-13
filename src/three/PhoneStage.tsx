import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import type { FinishId, ModelId } from '../content/brand';
import type { TiltVector } from '../hooks/usePointerTilt';
import { useInView } from '../hooks/useInView';
import { PhoneModel } from './PhoneModel';

interface PhoneStageProps {
  model: ModelId;
  finish: FinishId;
  tilt: TiltVector;
  baseRotationY?: number;
  baseRotationX?: number;
  continuous?: boolean;
  cameraZ?: number;
  className?: string;
}

export default function PhoneStage({
  model,
  finish,
  tilt,
  baseRotationY = -0.32,
  baseRotationX = 0.08,
  continuous = false,
  cameraZ = 2.55,
  className,
}: PhoneStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, '120px 0px');

  const frameloop = !inView ? 'never' : continuous ? 'always' : 'demand';

  return (
    <div ref={containerRef} className={className} style={{ width: '100%', height: '100%' }}>
      <Canvas
        dpr={[1, 2]}
        frameloop={frameloop}
        camera={{ position: [0, 0, cameraZ], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ touchAction: 'pan-y' }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[2.5, 3.2, 3.4]} intensity={1.35} />
        <directionalLight position={[-2.2, -1.6, 2.0]} intensity={0.45} />
        <Environment resolution={64} environmentIntensity={0.5}>
          <Lightformer form="rect" intensity={2.2} position={[2, 2, 3]} scale={[3, 4, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={1.1} position={[-3, -1, 2]} scale={[3, 3, 1]} color="#dce3ea" />
          <Lightformer form="ring" intensity={0.8} position={[0, 3, -2]} scale={2} color="#eef2f6" />
        </Environment>
        <PhoneModel
          model={model}
          finish={finish}
          tilt={tilt}
          baseRotationY={baseRotationY}
          baseRotationX={baseRotationX}
          idleSpin={continuous}
        />
      </Canvas>
    </div>
  );
}
