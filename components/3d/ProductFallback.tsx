"use client";

import type { SerumProduct } from "@/types/product";

interface ProductFallbackProps {
  product: SerumProduct;
  reason?: "webgl-unsupported" | "error";
}

export function ProductFallback({ product }: ProductFallbackProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center p-8"
      role="img"
      aria-label={`${product.brand} ${product.name} ${product.size} bottle`}
    >
      <div className="relative flex flex-col items-center">
        {/* Soft studio shadow */}
        <div
          className="absolute -bottom-6 h-8 w-44 rounded-full bg-[#1B1A17]/15 blur-xl"
          aria-hidden="true"
        />

        {/* Editorial vector studio render of the 30ml serum bottle */}
        <svg
          viewBox="0 0 240 460"
          className="h-[340px] w-auto drop-shadow-[0_24px_40px_rgba(27,26,23,0.14)] sm:h-[420px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="glassBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EFE9DE" stopOpacity="0.92" />
              <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="65%" stopColor="#E9E0D0" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#D6C9B4" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="amberSerum" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E99A44" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#D4741F" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#A94E0F" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="goldCollar" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9D7D43" />
              <stop offset="32%" stopColor="#E2CA93" />
              <stop offset="68%" stopColor="#B89550" />
              <stop offset="100%" stopColor="#866832" />
            </linearGradient>
            <linearGradient id="dropperBulb" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1D1B18" />
              <stop offset="35%" stopColor="#38342E" />
              <stop offset="100%" stopColor="#151412" />
            </linearGradient>
          </defs>

          {/* Dropper silicone bulb */}
          <path
            d="M100 32 C100 18, 140 18, 140 32 L142 96 L98 96 Z"
            fill="url(#dropperBulb)"
          />

          {/* Brushed gold collar */}
          <rect
            x="88"
            y="94"
            width="64"
            height="32"
            rx="4"
            fill="url(#goldCollar)"
          />
          <line
            x1="88"
            y1="102"
            x2="152"
            y2="102"
            stroke="#735828"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <line
            x1="88"
            y1="120"
            x2="152"
            y2="120"
            stroke="#F4E6C1"
            strokeOpacity="0.5"
            strokeWidth="1"
          />

          {/* Frosted glass shoulder & body */}
          <path
            d="M92 126 L92 142 C92 154, 54 166, 54 196 L54 404 C54 422, 66 432, 84 432 L156 432 C174 432, 186 422, 186 404 L186 196 C186 166, 148 154, 148 142 L148 126 Z"
            fill="url(#glassBody)"
            stroke="#C9BCA6"
            strokeWidth="1.2"
          />

          {/* Inner amber serum */}
          <path
            d="M62 218 C85 224, 155 224, 178 218 L178 398 C178 412, 168 418, 154 418 L86 418 C72 418, 62 412, 62 398 Z"
            fill="url(#amberSerum)"
          />

          {/* Minimal cream paper label */}
          <rect
            x="64"
            y="228"
            width="112"
            height="152"
            rx="2"
            fill="#F7F3EA"
            stroke="#D8CEBC"
            strokeWidth="0.8"
          />
          <rect
            x="70"
            y="234"
            width="100"
            height="140"
            fill="none"
            stroke="#B89550"
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />
          <text
            x="120"
            y="264"
            textAnchor="middle"
            fill="#1B1A17"
            fontSize="13"
            letterSpacing="4"
            fontFamily="Georgia, serif"
          >
            LUMORA
          </text>
          <line
            x1="96"
            y1="276"
            x2="144"
            y2="276"
            stroke="#B89550"
            strokeWidth="0.8"
          />
          <text
            x="120"
            y="302"
            textAnchor="middle"
            fill="#1B1A17"
            fontSize="8.5"
            letterSpacing="1.6"
            fontFamily="sans-serif"
          >
            VITAMIN C
          </text>
          <text
            x="120"
            y="316"
            textAnchor="middle"
            fill="#5C574F"
            fontSize="7"
            letterSpacing="1.4"
            fontFamily="sans-serif"
          >
            BRIGHTENING SERUM
          </text>
          <text
            x="120"
            y="356"
            textAnchor="middle"
            fill="#5C574F"
            fontSize="6.5"
            letterSpacing="1.8"
            fontFamily="sans-serif"
          >
            30 ML · 1.01 FL OZ
          </text>

          {/* Glass highlight */}
          <rect
            x="66"
            y="188"
            width="8"
            height="218"
            rx="4"
            fill="#FFFFFF"
            fillOpacity="0.38"
          />
        </svg>
      </div>
    </div>
  );
}
