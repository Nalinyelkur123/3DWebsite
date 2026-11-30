export type ProductLayerKey = "front" | "angle" | "droplet" | "detail";

export interface ProductKeyframe {
  domId: string;
  progress: number;
  xVw: number;
  yVh: number;
  scale: number;
  rotation: number;
  bgColor: string;
  isDark: boolean;
  layer: ProductLayerKey;
  auraOpacity: number;
}

export interface ProductAnimationState {
  xVw: number;
  yVh: number;
  scale: number;
  rotation: number;
  bgColor: string;
  isDark: boolean;
  auraOpacity: number;
  weights: Record<ProductLayerKey, number>;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerpHexColor(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `rgb(${r}, ${g}, ${b})`;
}

export function buildBaseKeyframes(
  isMobile: boolean,
  isTablet: boolean
): ProductKeyframe[] {
  if (isMobile) {
    return [
      { domId: "hero", progress: 0, xVw: 0, yVh: 16, scale: 1, rotation: 0, bgColor: "#F8F5EF", isDark: false, layer: "front", auraOpacity: 0.28 },
      { domId: "formula", progress: 0.14, xVw: 0, yVh: 2, scale: 0.9, rotation: -3, bgColor: "#F4EFE4", isDark: false, layer: "angle", auraOpacity: 0.25 },
      { domId: "ingredients", progress: 0.3, xVw: 0, yVh: -10, scale: 0.86, rotation: 3, bgColor: "#F8F5EF", isDark: false, layer: "droplet", auraOpacity: 0.3 },
      { domId: "benefits", progress: 0.48, xVw: 0, yVh: -10, scale: 0.84, rotation: -2, bgColor: "#EFE8DA", isDark: false, layer: "detail", auraOpacity: 0.28 },
      { domId: "cinematic-moment", progress: 0.65, xVw: 0, yVh: 0, scale: 1.04, rotation: 0, bgColor: "#151412", isDark: true, layer: "front", auraOpacity: 0.72 },
      { domId: "ritual", progress: 0.8, xVw: 0, yVh: -12, scale: 0.84, rotation: -3, bgColor: "#F8F5EF", isDark: false, layer: "angle", auraOpacity: 0.25 },
      { domId: "purchase", progress: 0.91, xVw: 0, yVh: -12, scale: 0.9, rotation: 0, bgColor: "#F1ECE1", isDark: false, layer: "front", auraOpacity: 0.3 },
      { domId: "final-cta", progress: 1, xVw: 0, yVh: -14, scale: 0.88, rotation: 0, bgColor: "#151412", isDark: true, layer: "front", auraOpacity: 0.68 },
    ];
  }

  const xShift = isTablet ? 20 : 23;
  return [
    { domId: "hero", progress: 0, xVw: isTablet ? 20 : 22, yVh: 0, scale: 1, rotation: 0, bgColor: "#F8F5EF", isDark: false, layer: "front", auraOpacity: 0.3 },
    { domId: "formula", progress: 0.14, xVw: 0, yVh: 0, scale: 0.9, rotation: -4, bgColor: "#F4EFE4", isDark: false, layer: "angle", auraOpacity: 0.28 },
    { domId: "ingredients", progress: 0.3, xVw: -xShift, yVh: 2, scale: 0.86, rotation: 3.5, bgColor: "#F8F5EF", isDark: false, layer: "droplet", auraOpacity: 0.32 },
    { domId: "benefits", progress: 0.48, xVw: xShift, yVh: 0, scale: 0.82, rotation: -3, bgColor: "#EFE8DA", isDark: false, layer: "detail", auraOpacity: 0.28 },
    { domId: "cinematic-moment", progress: 0.65, xVw: 0, yVh: 2, scale: 1.06, rotation: 0, bgColor: "#151412", isDark: true, layer: "front", auraOpacity: 0.75 },
    { domId: "ritual", progress: 0.8, xVw: -xShift + 2, yVh: 2, scale: 0.86, rotation: -3.5, bgColor: "#F8F5EF", isDark: false, layer: "angle", auraOpacity: 0.28 },
    { domId: "purchase", progress: 0.91, xVw: 0, yVh: 0, scale: 0.94, rotation: 0, bgColor: "#F1ECE1", isDark: false, layer: "front", auraOpacity: 0.32 },
    { domId: "final-cta", progress: 1, xVw: 0, yVh: -12, scale: 0.88, rotation: 0, bgColor: "#151412", isDark: true, layer: "front", auraOpacity: 0.7 },
  ];
}

/**
 * Pure deterministic mapper: given normalized scroll progress [0..1] and measured
 * keyframes, returns the exact product transform, background, and layer opacities.
 */
export function evaluateProductState(
  rawProgress: number,
  keyframes: ProductKeyframe[]
): ProductAnimationState {
  const p = Math.min(1, Math.max(0, rawProgress));
  if (keyframes.length === 0) {
    return {
      xVw: 0,
      yVh: 0,
      scale: 1,
      rotation: 0,
      bgColor: "#F8F5EF",
      isDark: false,
      auraOpacity: 0.3,
      weights: { front: 1, angle: 0, droplet: 0, detail: 0 },
    };
  }

  let a = keyframes[0];
  let b = keyframes[keyframes.length - 1];

  for (let i = 0; i < keyframes.length - 1; i++) {
    if (p >= keyframes[i].progress && p <= keyframes[i + 1].progress) {
      a = keyframes[i];
      b = keyframes[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, b.progress - a.progress);
  const localT = smoothstep((p - a.progress) / span);

  const weights: Record<ProductLayerKey, number> = {
    front: 0,
    angle: 0,
    droplet: 0,
    detail: 0,
  };

  if (a.layer === b.layer) {
    weights[a.layer] = 1;
  } else {
    weights[a.layer] = 1 - localT;
    weights[b.layer] = localT;
  }

  return {
    xVw: lerp(a.xVw, b.xVw, localT),
    yVh: lerp(a.yVh, b.yVh, localT),
    scale: lerp(a.scale, b.scale, localT),
    rotation: lerp(a.rotation, b.rotation, localT),
    bgColor: lerpHexColor(a.bgColor, b.bgColor, localT),
    isDark: localT < 0.5 ? a.isDark : b.isDark,
    auraOpacity: lerp(a.auraOpacity, b.auraOpacity, localT),
    weights,
  };
}
