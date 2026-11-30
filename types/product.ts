export interface IngredientHotspot {
  id: string;
  index: string;
  name: string;
  concentration: string;
  shortLabel: string;
  description: string;
  /** Position relative to the bottle center in 3D space */
  anchor: [number, number, number];
  /** Target Y rotation (radians) when user focuses this ingredient */
  focusRotationY: number;
}

export interface BenefitItem {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
}

export interface RitualStep {
  step: string;
  title: string;
  instruction: string;
  timing: string;
}

export interface ProductStat {
  value: string;
  label: string;
  note: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface SerumProduct {
  id: string;
  brand: string;
  collection: string;
  name: string;
  subtitle: string;
  size: string;
  sizeMetric: string;
  price: number;
  currency: string;
  formattedPrice: string;
  description: string;
  trustNotes: string[];
  stats: ProductStat[];
  specs: ProductSpec[];
}

export interface CartItem {
  id: string;
  name: string;
  size: string;
  price: number;
  formattedPrice: string;
  quantity: number;
}
