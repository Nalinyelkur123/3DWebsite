# LUMORA — Vitamin C Brightening Serum (30ml)

A luxury D2C skincare digital flagship experience built with Next.js, React Three Fiber, Three.js, GSAP ScrollTrigger, and Lenis.

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **3D Rendering:** Three.js, React Three Fiber, `@react-three/drei`
- **Animation & Scroll:** GSAP, ScrollTrigger, Lenis
- **Styling & Icons:** Tailwind CSS v4, Lucide React

## Features

- **Interactive 3D Serum Vessel:** Sculpted frosted-glass apothecary bottle with internal amber serum meniscus, suspended micro-bubbles, glass pipette, brushed champagne-gold collar, matte dropper bulb, and procedural cream paper label.
- **Scroll-Driven 3D Storytelling:** Continuous GSAP ScrollTrigger timeline orchestrating bottle position, rotation, scale, and subtle camera zoom across every section.
- **Interactive Ingredient Exploration:** Click or hover active ingredient markers (`15% Vitamin C Complex`, `Hyaluronic Acid`, `Vitamin E`, `Ferulic Acid`) to smoothly rotate the bottle and inspect formula details.
- **Editorial Skincare Design System:** Warm ivory, soft cream, muted champagne, deep charcoal, subtle gold, and obsidian dark-mode transitions paired with Cormorant Garamond and Manrope typography.
- **Tactile Purchase & Cart Drawer:** Quantity selector, flying droplet add-to-bag micro-interaction, and an accessible native `<dialog>` cart drawer with light-dismiss and `Esc` support.
- **Performance & Accessibility:** Adaptive DPR (`[1, 1.25]` mobile, `[1, 1.75]` desktop), procedural studio `<Lightformer>` environment (zero external HDRI latency), WebGL fallback render, keyboard focus rings, and `prefers-reduced-motion` support.

## Development Notes

### 3D Architecture
The 30ml serum bottle in `components/3d/SerumModel.tsx` is constructed from multi-part `LatheGeometry` and `CylinderGeometry` meshes using `MeshPhysicalMaterial` (`transmission`, `roughness`, `ior`, `thickness`, `attenuationColor`) for realistic frosted glass and amber liquid refraction. The label is generated via an offscreen `CanvasTexture` with subtle paper grain. Studio lighting uses procedural `<Lightformer>` panels inside `<Environment>` so reflections load instantaneously without external HDRI requests.

### Animation
GSAP `ScrollTrigger` is synchronized with `Lenis` in `components/LumoraExperience.tsx`. Scroll progress writes directly to a mutable `scrollStateRef` read inside `useFrame`, preventing React re-renders during scroll and allowing user pointer/touch drag offsets and idle rotation to blend smoothly without fighting GSAP.

### Responsive & Mobile Optimization
On viewports under `768px`, the 3D scene lowers DPR (`[1, 1.25]`), disables cast shadow maps, reduces particle count, and adjusts camera distance and bottle scale so typography remains legible and frame rates stay smooth.

### Accessibility
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), single `<h1>`, and a skip-to-content link.
- Native `<dialog>` (`showModal()`) for the cart drawer with `overscroll-behavior: contain` and `Esc` / backdrop dismissal.
- `prefers-reduced-motion` disables Lenis smooth-scroll overrides, continuous idle rotation, and desktop custom cursor effects while keeping all content and purchase flows accessible.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```

## Asset & AI Disclosure

- **Independently Developed:** The UI/UX system, editorial layouts, frontend architecture, procedural Three.js bottle geometry & physical materials, procedural canvas label texture, studio lighting rig, GSAP ScrollTrigger choreography, cart drawer, and responsive behavior were built specifically for this project.
- **External Assets:** Google Fonts (`Cormorant Garamond` and `Manrope`) loaded via `next/font/google`, and icons from `lucide-react`. No external stock images or third-party 3D models were used.
- **AI Assistance:** AI coding assistance was used to accelerate component scaffolding, TypeScript authoring, and fictional brand copy refinement.
