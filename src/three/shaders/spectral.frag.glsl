uniform sampler2D uNoiseMap;
uniform vec2 uTilt;
uniform float uTime;
uniform float uFinish; // 0.0 = Spectrum, 1.0 = Slate, 2.0 = Frost

varying vec3 vWorldNormal;
varying vec3 vWorldPosition;
varying vec2 vUv;

// Cosine dispersion palette matching the spectrum tokens
vec3 spectrumPalette(float t) {
  vec3 a = vec3(0.56, 0.54, 0.58);
  vec3 b = vec3(0.44, 0.42, 0.40);
  vec3 c = vec3(1.00, 1.00, 1.00);
  vec3 d = vec3(0.76, 0.14, 0.42);
  return clamp(a + b * cos(6.28318 * (c * t + d)), 0.0, 1.0);
}

void main() {
  vec3 normal = normalize(vWorldNormal);
  vec3 viewDir = normalize(cameraPosition - vWorldPosition);

  vec2 grooveUv = vec2(vUv.x * 2.0, vUv.y * 28.0);
  float grooveNoise = texture2D(uNoiseMap, grooveUv).r;
  float fineLine = sin(vUv.y * 320.0 + grooveNoise * 2.2) * 0.5 + 0.5;

  float ndv = clamp(dot(normal, viewDir), 0.0, 1.0);
  float t = ndv * 1.45 + vUv.x * 0.42 + vUv.y * 0.34 + grooveNoise * 0.18 + uTilt.x * 0.65 + uTilt.y * 0.48 + uTime * 0.02;

  vec3 spectralPrimary = spectrumPalette(t);
  vec3 spectralHarmonic = spectrumPalette(t + 0.18 + vUv.x * 0.15);
  vec3 spectralColor = mix(spectralPrimary, spectralHarmonic, 0.35);

  vec3 keyLightDir = normalize(vec3(0.45 + uTilt.x * 0.65, 0.72 + uTilt.y * 0.45, 0.85));
  vec3 halfVec = normalize(keyLightDir + viewDir);
  float ndh = max(dot(normal, halfVec), 0.0);

  float anisoBand = exp(-pow((vUv.y - 0.5 - uTilt.y * 0.22) * 3.8, 2.0));
  float grooveSpecular = pow(ndh, mix(26.0, 12.0, step(0.5, uFinish) * 0.5)) * (0.45 + 0.55 * fineLine);
  float crispHighlight = pow(ndh, 96.0) * 0.55;

  float fresnel = pow(1.0 - ndv, 3.2);

  float isSlate = smoothstep(0.5, 1.0, uFinish) * (1.0 - smoothstep(1.5, 2.0, uFinish));
  float isFrost = smoothstep(1.5, 2.0, uFinish);
  float isSpectrum = clamp(1.0 - isSlate - isFrost, 0.0, 1.0);

  vec3 spectrumBase = mix(vec3(0.14, 0.16, 0.19), spectralColor, 0.72 + 0.18 * fresnel);
  spectrumBase += spectralColor * anisoBand * 0.22;
  spectrumBase += vec3(0.96, 0.98, 1.0) * (grooveSpecular * 0.32 + crispHighlight);

  vec3 slateBase = vec3(0.16, 0.18, 0.21);
  vec3 slateDesaturated = mix(vec3(dot(spectralColor, vec3(0.3, 0.59, 0.11))), spectralColor, 0.22);
  slateBase = mix(slateBase, slateDesaturated * 0.42, 0.25 + 0.35 * fresnel);
  slateBase += vec3(0.78, 0.82, 0.86) * (grooveSpecular * 0.18 + anisoBand * 0.06);

  vec3 frostBase = vec3(0.84, 0.86, 0.89);
  vec3 frostTint = mix(vec3(0.86, 0.88, 0.91), spectralColor, 0.24);
  frostBase = mix(frostBase, frostTint, 0.45 + 0.25 * fresnel);
  frostBase += vec3(1.0) * (grooveSpecular * 0.26 + crispHighlight * 0.4 + anisoBand * 0.08);

  vec3 finalColor =
    spectrumBase * isSpectrum +
    slateBase * isSlate +
    frostBase * isFrost;

  finalColor += vec3(0.9, 0.93, 0.96) * fresnel * mix(0.22, 0.1, isFrost);

  gl_FragColor = vec4(clamp(finalColor, 0.0, 1.0), 1.0);
}
