import type {
  BenefitItem,
  IngredientHotspot,
  RitualStep,
  SerumProduct,
} from "@/types/product";

export const SERUM_PRODUCT: SerumProduct = {
  id: "vitamin-c-serum",
  brand: "LUMORA",
  collection: "VITAMIN C COLLECTION",
  name: "Vitamin C Brightening Serum",
  subtitle: "Concentrated Daily Radiance Formula",
  size: "30ml / 1.01 FL OZ",
  sizeMetric: "30 ML",
  price: 1899,
  currency: "INR",
  formattedPrice: "₹1,899",
  description:
    "A concentrated daily formula designed to help visibly brighten, smooth and revive the appearance of tired skin with a weightless, fast-absorbing finish.",
  trustNotes: [
    "Complimentary express shipping",
    "Encrypted checkout",
    "30-day effortless returns",
  ],
  stats: [
    {
      value: "15%",
      label: "Vitamin C Complex",
      note: "Stabilized L-ascorbic blend",
    },
    {
      value: "30 ML",
      label: "Concentrated Formula",
      note: "UV-shielded frosted glass",
    },
    {
      value: "AM / PM",
      label: "Daily Ritual",
      note: "Layers cleanly under SPF",
    },
  ],
  specs: [
    { label: "Texture", value: "Silky, weightless fluid" },
    { label: "Absorption", value: "Fast-absorbing, non-tacky finish" },
    { label: "Routine", value: "Daily morning & evening use" },
    { label: "Volume", value: "30ml / 1.01 fl oz" },
    { label: "Vessel", value: "Frosted amber-tint glass dropper" },
  ],
};

export const INGREDIENTS: IngredientHotspot[] = [
  {
    id: "vitamin-c",
    index: "01",
    name: "15% Vitamin C Complex",
    concentration: "15.0%",
    shortLabel: "Vitamin C",
    description:
      "Helps improve the appearance of dullness and uneven tone for a noticeably clearer, more luminous complexion.",
    anchor: [0.58, 0.36, 0.45],
    focusRotationY: 0.35,
  },
  {
    id: "hyaluronic-acid",
    index: "02",
    name: "Hyaluronic Acid",
    concentration: "2.0%",
    shortLabel: "Hyaluronic Acid",
    description:
      "Multi-weight humectant complex that binds moisture to the surface, supporting hydrated, plump-looking skin.",
    anchor: [-0.6, 0.05, 0.42],
    focusRotationY: -0.75,
  },
  {
    id: "vitamin-e",
    index: "03",
    name: "Vitamin E",
    concentration: "1.0%",
    shortLabel: "Vitamin E",
    description:
      "Lipid-soluble antioxidant that helps support the skin's natural barrier and antioxidant defense.",
    anchor: [0.55, -0.35, 0.42],
    focusRotationY: 0.85,
  },
  {
    id: "ferulic-acid",
    index: "04",
    name: "Ferulic Acid",
    concentration: "0.5%",
    shortLabel: "Ferulic Acid",
    description:
      "Plant-derived stabilizer that complements antioxidant performance and preserves formula potency.",
    anchor: [-0.52, -0.62, 0.45],
    focusRotationY: -0.35,
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: "brighter",
    index: "01",
    title: "BRIGHTER",
    description: "Helps improve the appearance of dull, tired skin.",
    detail: "Visibly revives lackluster tone",
  },
  {
    id: "smoother",
    index: "02",
    title: "SMOOTHER",
    description: "Supports a smoother-looking skin texture.",
    detail: "Refines surface feel over time",
  },
  {
    id: "hydrated",
    index: "03",
    title: "HYDRATED",
    description: "Helps maintain a fresh, plump appearance.",
    detail: "Weightless moisture retention",
  },
  {
    id: "radiant",
    index: "04",
    title: "RADIANT",
    description: "Supports a naturally luminous-looking finish.",
    detail: "Balanced glow without residue",
  },
];

export const RITUAL_STEPS: RitualStep[] = [
  {
    step: "01",
    title: "CLEANSE",
    instruction: "Start with clean, dry skin.",
    timing: "PREP — 30 SEC",
  },
  {
    step: "02",
    title: "APPLY",
    instruction: "Apply 2–3 drops of serum to face and neck.",
    timing: "TREAT — PRESS GENTLY",
  },
  {
    step: "03",
    title: "SEAL",
    instruction: "Follow with your favorite moisturizer and SPF during the day.",
    timing: "PROTECT — AM / PM",
  },
];
