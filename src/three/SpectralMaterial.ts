import * as THREE from 'three';
import vertexShader from './shaders/spectral.vert.glsl?raw';
import fragmentShader from './shaders/spectral.frag.glsl?raw';

export function createGrooveNoiseTexture(size = 128): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  let seed = 1337;

  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < size; y++) {
    const rowWave = Math.sin((y / size) * Math.PI * 16) * 0.25 + 0.5;
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const grain = nextRand() * 0.35;
      const ridge = Math.sin((y / size) * Math.PI * 64 + x * 0.08) * 0.2;
      const value = Math.max(0, Math.min(255, Math.round((rowWave + grain + ridge) * 255)));
      data[idx] = value;
      data[idx + 1] = value;
      data[idx + 2] = value;
      data[idx + 3] = 255;
    }
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

export function createSpectralShaderMaterial(noiseTexture: THREE.DataTexture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uNoiseMap: { value: noiseTexture },
      uTilt: { value: new THREE.Vector2(0.12, -0.08) },
      uTime: { value: 0 },
      uFinish: { value: 0 },
    },
  });
}
