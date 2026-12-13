import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { FINISHES, MODELS, type FinishId, type ModelId } from '../content/brand';
import type { TiltVector } from '../hooks/usePointerTilt';
import { createGrooveNoiseTexture, createSpectralShaderMaterial } from './SpectralMaterial';

interface PhoneModelProps {
  model: ModelId;
  finish: FinishId;
  tilt: TiltVector;
  // 0 = back, PI = front
  baseRotationY?: number;
  baseRotationX?: number;
  idleSpin?: boolean;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  return shape;
}

export function PhoneModel({
  model,
  finish,
  tilt,
  baseRotationY = -0.32,
  baseRotationX = 0.08,
  idleSpin = false,
}: PhoneModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  const spec = MODELS[model];
  const [width, height, depth] = spec.dimensionsRatio;
  const cornerRadius = width * 0.12;

  const noiseTexture = useMemo(() => createGrooveNoiseTexture(128), []);
  const spectralMaterial = useMemo(
    () => createSpectralShaderMaterial(noiseTexture),
    [noiseTexture]
  );

  useEffect(() => {
    return () => {
      noiseTexture.dispose();
      spectralMaterial.dispose();
    };
  }, [noiseTexture, spectralMaterial]);

  const geometries = useMemo(() => {
    const bodyShape = createRoundedRectShape(width, height, cornerRadius);
    const frameGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: depth - 0.01,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 4,
      curveSegments: 20,
    });
    frameGeo.center();

    const backShape = createRoundedRectShape(width - 0.022, height - 0.022, cornerRadius * 0.92);
    const backGeo = new THREE.ShapeGeometry(backShape, 20);

    const screenShape = createRoundedRectShape(width - 0.044, height - 0.044, cornerRadius * 0.85);
    const screenGeo = new THREE.ShapeGeometry(screenShape, 20);

    const islandSize = width * 0.44;
    const islandShape = createRoundedRectShape(islandSize, islandSize, islandSize * 0.18);
    const islandGeo = new THREE.ExtrudeGeometry(islandShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 3,
      curveSegments: 14,
    });
    islandGeo.center();

    return { frameGeo, backGeo, screenGeo, islandGeo, islandSize };
  }, [width, height, depth, cornerRadius]);

  useEffect(() => {
    return () => {
      geometries.frameGeo.dispose();
      geometries.backGeo.dispose();
      geometries.screenGeo.dispose();
      geometries.islandGeo.dispose();
    };
  }, [geometries]);

  const finishIndex = useMemo(() => {
    const found = FINISHES.find((item) => item.id === finish);
    return found ? found.shaderIndex : 0;
  }, [finish]);

  useEffect(() => {
    spectralMaterial.uniforms.uFinish!.value = finishIndex;
    spectralMaterial.uniforms.uTilt!.value.set(tilt.x, tilt.y);
    invalidate();
  }, [finishIndex, tilt.x, tilt.y, spectralMaterial, invalidate]);

  useEffect(() => {
    invalidate();
  }, [baseRotationY, baseRotationX, model, invalidate]);

  useFrame((state) => {
    spectralMaterial.uniforms.uTime!.value = state.clock.getElapsedTime();
    spectralMaterial.uniforms.uTilt!.value.set(tilt.x, tilt.y);

    if (groupRef.current) {
      const targetY =
        baseRotationY +
        tilt.x * 0.24 +
        (idleSpin ? Math.sin(state.clock.getElapsedTime() * 0.45) * 0.08 : 0);
      const targetX = baseRotationX - tilt.y * 0.14;
      const dy = targetY - groupRef.current.rotation.y;
      const dx = targetX - groupRef.current.rotation.x;
      groupRef.current.rotation.y += dy * 0.16;
      groupRef.current.rotation.x += dx * 0.16;

      if (!idleSpin && (Math.abs(dy) > 0.0005 || Math.abs(dx) > 0.0005)) {
        invalidate();
      }
    }
  });

  const backZ = depth / 2 + 0.0035;
  const frontZ = -depth / 2 - 0.0035;
  const islandX = -width / 2 + geometries.islandSize / 2 + 0.065;
  const islandY = height / 2 - geometries.islandSize / 2 - 0.065;
  const lensOffset = geometries.islandSize * 0.22;

  return (
    <group ref={groupRef} rotation={[baseRotationX, baseRotationY, 0]}>
      <mesh geometry={geometries.frameGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#8d959e" metalness={0.86} roughness={0.32} />
      </mesh>

      <mesh geometry={geometries.backGeo} material={spectralMaterial} position={[0, 0, backZ]} />

      <mesh geometry={geometries.islandGeo} position={[islandX, islandY, backZ + 0.01]}>
        <meshStandardMaterial color="#1f252c" metalness={0.55} roughness={0.32} />
      </mesh>

      {[
        [-lensOffset, lensOffset, 0.056],
        [lensOffset, lensOffset, 0.05],
        [-lensOffset, -lensOffset, model === 'prism-1-max' ? 0.06 : 0.052],
      ].map(([lx, ly, radius], index) => (
        <group key={index} position={[islandX + lx!, islandY + ly!, backZ + 0.022]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[radius!, radius!, 0.009, 32]} />
            <meshStandardMaterial color="#96a0aa" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0, 0.0048]}>
            <circleGeometry args={[radius! * 0.78, 28]} />
            <meshStandardMaterial color="#0b0f14" metalness={0.95} roughness={0.08} />
          </mesh>
          <mesh position={[radius! * 0.2, radius! * 0.2, 0.0056]}>
            <circleGeometry args={[radius! * 0.16, 16]} />
            <meshBasicMaterial color="#68889e" />
          </mesh>
        </group>
      ))}

      <mesh position={[islandX + lensOffset, islandY - lensOffset, backZ + 0.022]}>
        <circleGeometry args={[0.025, 18]} />
        <meshBasicMaterial color="#ebe4d2" />
      </mesh>

      <mesh geometry={geometries.screenGeo} position={[0, 0, frontZ]} rotation={[0, Math.PI, 0]}>
        <meshStandardMaterial color="#10151a" metalness={0.25} roughness={0.14} />
      </mesh>

      <mesh position={[0, 0.28, frontZ - 0.002]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.32, 0.018]} />
        <meshBasicMaterial color="#4b5662" />
      </mesh>
      <mesh position={[0, 0.22, frontZ - 0.002]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.2, 0.012]} />
        <meshBasicMaterial color="#343c45" />
      </mesh>

      <mesh position={[0, height / 2 - 0.08, frontZ - 0.002]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.09, 0.007]} />
        <meshStandardMaterial color="#2c333a" metalness={0.4} roughness={0.5} />
      </mesh>

      <mesh position={[width / 2 + 0.006, 0.16, 0]}>
        <boxGeometry args={[0.008, 0.14, 0.024]} />
        <meshStandardMaterial color="#7e868f" metalness={0.85} roughness={0.32} />
      </mesh>
      <mesh position={[-width / 2 - 0.006, 0.22, 0]}>
        <boxGeometry args={[0.008, 0.11, 0.022]} />
        <meshStandardMaterial color="#7e868f" metalness={0.85} roughness={0.32} />
      </mesh>
      <mesh position={[-width / 2 - 0.006, 0.06, 0]}>
        <boxGeometry args={[0.008, 0.11, 0.022]} />
        <meshStandardMaterial color="#7e868f" metalness={0.85} roughness={0.32} />
      </mesh>
    </group>
  );
}
