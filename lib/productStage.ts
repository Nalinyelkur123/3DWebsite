export type StageSectionId =
  | "hero"
  | "formula"
  | "ingredients"
  | "benefits"
  | "cinematic"
  | "ritual"
  | "purchase"
  | "finalCta";

export type ViewportTier = "desktop" | "tablet" | "mobile";

export interface CameraSpec {
  fov: number;
  baseZ: number;
}

export const CAMERA_CONFIG: Record<ViewportTier, CameraSpec> = {
  desktop: { fov: 33, baseZ: 6.1 },
  tablet: { fov: 35, baseZ: 6.5 },
  mobile: { fov: 37, baseZ: 7.2 },
};

/**
 * Section-specific product scale multipliers.
 * Tuned so the 30ml bottle remains balanced (~35–50% desktop, ~30–45% tablet, ~45–60% mobile)
 * with comfortable breathing room inside viewport safe zones.
 */
export const PRODUCT_SCALE: Record<StageSectionId, number> = {
  hero: 1.0,
  formula: 0.94,
  ingredients: 0.98,
  benefits: 0.86,
  cinematic: 1.08,
  ritual: 0.9,
  purchase: 1.0,
  finalCta: 0.92,
};

export interface StagePose {
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotX: number;
  scale: number;
  camZ: number;
  bgColor: string;
  isDark: boolean;
}

export function getViewportTier(
  isMobile: boolean,
  isTablet: boolean
): ViewportTier {
  if (isMobile) return "mobile";
  if (isTablet) return "tablet";
  return "desktop";
}

export function getStagePose(
  section: StageSectionId,
  tier: ViewportTier
): StagePose {
  const cam = CAMERA_CONFIG[tier];
  const baseScale =
    tier === "mobile" ? 0.6 : tier === "tablet" ? 0.74 : 0.84;

  const scale = baseScale * PRODUCT_SCALE[section];

  switch (section) {
    case "hero":
      return {
        x: tier === "mobile" ? 0 : tier === "tablet" ? 0.82 : 1.12,
        y: tier === "mobile" ? -0.58 : -0.02,
        z: 0,
        rotY: -0.18,
        rotX: 0.05,
        scale,
        camZ: cam.baseZ,
        bgColor: "#F8F5EF",
        isDark: false,
      };

    case "formula":
      return {
        x: tier === "mobile" ? 0 : 0.04,
        y: tier === "mobile" ? 0.08 : -0.02,
        z: 0,
        rotY: Math.PI * 0.35,
        rotX: 0.04,
        scale,
        camZ: cam.baseZ - 0.12,
        bgColor: "#F4EFE4",
        isDark: false,
      };

    case "ingredients":
      return {
        x: tier === "mobile" ? 0 : tier === "tablet" ? -0.82 : -1.12,
        y: tier === "mobile" ? 0.2 : 0.0,
        z: 0,
        rotY: Math.PI * 0.85,
        rotX: 0.06,
        scale,
        camZ: cam.baseZ - 0.28,
        bgColor: "#F8F5EF",
        isDark: false,
      };

    case "benefits":
      return {
        x: tier === "mobile" ? 0 : tier === "tablet" ? 0.88 : 1.18,
        y: tier === "mobile" ? 0.24 : 0.02,
        z: 0,
        rotY: Math.PI * 1.35,
        rotX: 0.02,
        scale,
        camZ: cam.baseZ + 0.15,
        bgColor: "#EFE8DA",
        isDark: false,
      };

    case "cinematic":
      return {
        x: 0,
        y: tier === "mobile" ? 0.04 : 0.0,
        z: 0,
        rotY: Math.PI * 2.0,
        rotX: -0.03,
        scale,
        camZ: cam.baseZ - 0.55,
        bgColor: "#151412",
        isDark: true,
      };

    case "ritual":
      return {
        x: tier === "mobile" ? 0 : tier === "tablet" ? -0.78 : -1.0,
        y: tier === "mobile" ? 0.22 : -0.03,
        z: 0,
        rotY: Math.PI * 2.5,
        rotX: 0.05,
        scale,
        camZ: cam.baseZ - 0.08,
        bgColor: "#F8F5EF",
        isDark: false,
      };

    case "purchase":
      return {
        x: 0,
        y: tier === "mobile" ? 0.18 : -0.02,
        z: 0,
        rotY: Math.PI * 3.0,
        rotX: 0.04,
        scale,
        camZ: cam.baseZ - 0.2,
        bgColor: "#F1ECE1",
        isDark: false,
      };

    case "finalCta":
      return {
        x: 0,
        y: tier === "mobile" ? 0.22 : 0.12,
        z: 0,
        rotY: Math.PI * 3.5,
        rotX: -0.02,
        scale,
        camZ: cam.baseZ - 0.1,
        bgColor: "#151412",
        isDark: true,
      };
  }
}
