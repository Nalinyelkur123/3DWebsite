export interface GallerySlide {
  id: string;
  label: string;
  caption: string;
  mode: "vessel" | "closeup" | "texture" | "actives" | "ritual";
}

export interface ProductIngredientNote {
  id: string;
  name: string;
  concentration: string;
  role: string;
  description: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  brand: string;
  category: "Serums" | "Moisturizers" | "Cleansers";
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  size: string;
  price: number;
  formattedPrice: string;
  rating: number;
  reviewCount: number;
  keyActives: string[];
  ingredientNotes: ProductIngredientNote[];
  ingredientsList: string;
  howToUse: string[];
  accentTone: string;
  liquidTone: string;
  featured?: boolean;
  isFlagship?: boolean;
  gallery: GallerySlide[];
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "vitamin-c-serum",
    slug: "vitamin-c-brightening-serum",
    brand: "LUMORA",
    category: "Serums",
    name: "Vitamin C Brightening Serum",
    tagline: "15% Vitamin C Complex · Hyaluronic + Ferulic",
    shortDescription:
      "A concentrated daily formula designed to visibly brighten, smooth and revive tired-looking skin.",
    fullDescription:
      "Engineered in a UV-shielded frosted glass vessel, LUMORA Vitamin C Brightening Serum pairs 15% stabilized Vitamin C with multi-weight Hyaluronic Acid, Vitamin E, and Ferulic Acid. The weightless fluid absorbs cleanly without tackiness, leaving skin balanced and luminous.",
    size: "30ml",
    price: 1899,
    formattedPrice: "₹1,899",
    rating: 4.9,
    reviewCount: 128,
    keyActives: [
      "15% Vitamin C Complex",
      "Hyaluronic Acid",
      "Vitamin E",
      "Ferulic Acid",
    ],
    ingredientNotes: [
      {
        id: "vit-c",
        name: "Vitamin C",
        concentration: "15.0%",
        role: "Radiance & Tone",
        description:
          "Stabilized L-ascorbic complex that helps improve the appearance of dullness and uneven tone.",
      },
      {
        id: "hyaluronic",
        name: "Hyaluronic Acid",
        concentration: "2.0%",
        role: "Surface Hydration",
        description:
          "Multi-weight humectant that draws in moisture to support plump, supple-looking skin.",
      },
      {
        id: "vit-e",
        name: "Vitamin E",
        concentration: "1.0%",
        role: "Barrier Support",
        description:
          "Lipid-soluble antioxidant that helps support the skin's natural moisture barrier.",
      },
      {
        id: "ferulic",
        name: "Ferulic Acid",
        concentration: "0.5%",
        role: "Formula Stability",
        description:
          "Plant-derived antioxidant that complements Vitamin C & E performance.",
      },
    ],
    ingredientsList:
      "Aqua, 3-O-Ethyl Ascorbic Acid (15%), Propanediol, Sodium Hyaluronate, Tocopherol (Vitamin E), Ferulic Acid, Glycerin, Panthenol, Xanthan Gum, Phenoxyethanol.",
    howToUse: [
      "Cleanse face and neck thoroughly and pat dry.",
      "Dispense 2–3 drops onto fingertips and press gently into skin.",
      "Follow with moisturizer and broad-spectrum SPF in the morning.",
    ],
    accentTone: "#D9822B",
    liquidTone: "#D97B24",
    featured: true,
    isFlagship: true,
    gallery: [
      { id: "g1", label: "Front Bottle", caption: "UV-shielded 30ml frosted glass dropper", mode: "vessel" },
      { id: "g2", label: "Close-Up", caption: "Precision glass pipette & brushed collar", mode: "closeup" },
      { id: "g3", label: "Texture", caption: "Weightless amber fluid, fast absorption", mode: "texture" },
      { id: "g4", label: "Ingredients", caption: "15% Vitamin C + Hyaluronic + Ferulic", mode: "actives" },
      { id: "g5", label: "Ritual", caption: "2–3 drops morning & evening", mode: "ritual" },
    ],
  },
  {
    id: "hyaluronic-cloud-serum",
    slug: "hyaluronic-cloud-serum",
    brand: "LUMORA",
    category: "Serums",
    name: "Hyaluronic Cloud Serum",
    tagline: "Multi-Molecular Hydration · B5",
    shortDescription:
      "A cushiony, water-light serum formulated to deeply hydrate and visibly plump parched skin.",
    fullDescription:
      "Blending three molecular weights of Hyaluronic Acid with soothing Panthenol (Pro-Vitamin B5), Hyaluronic Cloud Serum delivers layered hydration without heaviness, preparing skin for effortless morning or evening layering.",
    size: "30ml",
    price: 1699,
    formattedPrice: "₹1,699",
    rating: 4.8,
    reviewCount: 74,
    keyActives: ["Tri-Weight Hyaluronic", "Panthenol B5", "Beta-Glucan", "Glycerin"],
    ingredientNotes: [
      {
        id: "tri-ha",
        name: "Tri-Weight Hyaluronic",
        concentration: "2.5%",
        role: "Multi-Depth Moisture",
        description:
          "Combines low, medium, and high molecular weights to hydrate across surface layers.",
      },
      {
        id: "b5",
        name: "Panthenol (B5)",
        concentration: "3.0%",
        role: "Skin Comfort",
        description:
          "Helps calm dry, tight-feeling skin and supports soft texture.",
      },
      {
        id: "glucan",
        name: "Beta-Glucan",
        concentration: "1.0%",
        role: "Barrier Calm",
        description:
          "Oat-derived polysaccharide that reinforces moisture retention.",
      },
      {
        id: "gly",
        name: "Botanical Glycerin",
        concentration: "4.0%",
        role: "Humectant Base",
        description:
          "Maintains lasting surface dewiness throughout the day.",
      },
    ],
    ingredientsList:
      "Aqua, Glycerin, Panthenol, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Beta-Glucan, Propanediol, Pentylene Glycol.",
    howToUse: [
      "Apply 2–3 drops onto slightly damp skin after cleansing.",
      "Press gently until absorbed.",
      "Seal with Barrier Repair Cream.",
    ],
    accentTone: "#8FA395",
    liquidTone: "#D8E2DC",
    featured: true,
    gallery: [
      { id: "g1", label: "Front Bottle", caption: "30ml frosted hydration dropper", mode: "vessel" },
      { id: "g2", label: "Close-Up", caption: "Minimal cream paper label detail", mode: "closeup" },
      { id: "g3", label: "Texture", caption: "Silky, cooling cloud-gel fluid", mode: "texture" },
      { id: "g4", label: "Ingredients", caption: "Tri-weight HA + Panthenol B5", mode: "actives" },
      { id: "g5", label: "Ritual", caption: "AM & PM damp-skin application", mode: "ritual" },
    ],
  },
  {
    id: "barrier-repair-cream",
    slug: "barrier-repair-cream",
    brand: "LUMORA",
    category: "Moisturizers",
    name: "Barrier Repair Cream",
    tagline: "Bio-Identical Ceramides · Squalane",
    shortDescription:
      "A rich yet breathable daily moisturizer that seals in serum actives and comforts dry skin.",
    fullDescription:
      "Formulated to complement daily Vitamin C rituals, Barrier Repair Cream combines bio-identical ceramides with plant-derived squalane to lock in hydration and support a calm, supple skin barrier.",
    size: "50ml",
    price: 1599,
    formattedPrice: "₹1,599",
    rating: 4.8,
    reviewCount: 84,
    keyActives: ["Ceramide NP", "Olive Squalane", "Panthenol", "Shea Esters"],
    ingredientNotes: [
      {
        id: "ceramide",
        name: "Ceramide NP",
        concentration: "1.5%",
        role: "Lipid Seal",
        description:
          "Skin-identical lipid that helps reinforce the moisture barrier.",
      },
      {
        id: "squalane",
        name: "Olive Squalane",
        concentration: "5.0%",
        role: "Weightless Emollient",
        description:
          "Softens dry patches without clogging pores or feeling greasy.",
      },
      {
        id: "panthenol",
        name: "Panthenol",
        concentration: "2.0%",
        role: "Soothing Support",
        description: "Comforts reactive or dehydrated skin.",
      },
      {
        id: "shea",
        name: "Refined Shea Esters",
        concentration: "3.0%",
        role: "Velvet Finish",
        description: "Creates a smooth, breathable protective veil.",
      },
    ],
    ingredientsList:
      "Aqua, Squalane, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Glycerin, Ceramide NP, Panthenol, Butyrospermum Parkii Butter, Tocopherol.",
    howToUse: [
      "Apply a pearl-sized amount after your serum.",
      "Smooth evenly over face and neck using upward strokes.",
      "Use morning and evening.",
    ],
    accentTone: "#B89550",
    liquidTone: "#E8DEC8",
    featured: true,
    gallery: [
      { id: "g1", label: "Front Jar", caption: "50ml heavyweight apothecary jar", mode: "vessel" },
      { id: "g2", label: "Close-Up", caption: "Brushed champagne-gold collar", mode: "closeup" },
      { id: "g3", label: "Texture", caption: "Whipped, breathable ceramide cream", mode: "texture" },
      { id: "g4", label: "Ingredients", caption: "Ceramide NP + Olive Squalane", mode: "actives" },
      { id: "g5", label: "Ritual", caption: "Final evening moisture seal", mode: "ritual" },
    ],
  },
  {
    id: "daily-glow-cleanser",
    slug: "daily-glow-cleanser",
    brand: "LUMORA",
    category: "Cleansers",
    name: "Daily Glow Cleanser",
    tagline: "pH-Balanced · Green Tea + Amino Acids",
    shortDescription:
      "A gentle, non-stripping gel cleanser that prepares skin for active Vitamin C absorption.",
    fullDescription:
      "A low-foam amino acid gel cleanser infused with green tea extract and oat amino acids. Removes daily buildup while respecting the skin's natural moisture balance.",
    size: "100ml",
    price: 999,
    formattedPrice: "₹999",
    rating: 4.7,
    reviewCount: 62,
    keyActives: ["Oat Amino Acids", "Green Tea Extract", "Betaine", "Allantoin"],
    ingredientNotes: [
      {
        id: "oat",
        name: "Oat Amino Acids",
        concentration: "4.0%",
        role: "Gentle Surfactant",
        description:
          "Lifts impurities cleanly while preserving natural skin lipids.",
      },
      {
        id: "greentea",
        name: "Green Tea Extract",
        concentration: "2.0%",
        role: "Antioxidant Prep",
        description:
          "Refreshes tired-looking skin during the morning cleanse.",
      },
      {
        id: "betaine",
        name: "Betaine",
        concentration: "2.5%",
        role: "Osmolyte Balance",
        description: "Prevents post-rinse tightness.",
      },
      {
        id: "allantoin",
        name: "Allantoin",
        concentration: "0.5%",
        role: "Surface Calm",
        description: "Leaves skin soft and ready for active serums.",
      },
    ],
    ingredientsList:
      "Aqua, Sodium Cocoyl Glycinate, Cocamidopropyl Betaine, Glycerin, Camellia Sinensis Leaf Extract, Betaine, Allantoin, Citric Acid.",
    howToUse: [
      "Massage onto damp skin for 30 seconds.",
      "Rinse thoroughly with lukewarm water and pat dry.",
      "Follow immediately with Vitamin C Brightening Serum.",
    ],
    accentTone: "#4E5D4E",
    liquidTone: "#8E9E89",
    featured: false,
    gallery: [
      { id: "g1", label: "Front Bottle", caption: "100ml daily gel cleanser", mode: "vessel" },
      { id: "g2", label: "Close-Up", caption: "Matte dispenser & botanical tint", mode: "closeup" },
      { id: "g3", label: "Texture", caption: "Cushioning low-foam gel", mode: "texture" },
      { id: "g4", label: "Ingredients", caption: "Green Tea + Oat Amino Acids", mode: "actives" },
      { id: "g5", label: "Ritual", caption: "Step 01 of your daily routine", mode: "ritual" },
    ],
  },
];

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return CATALOG_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): CatalogProduct | undefined {
  return CATALOG_PRODUCTS.find((p) => p.id === id);
}
