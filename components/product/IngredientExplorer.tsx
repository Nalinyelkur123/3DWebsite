"use client";

import { useState } from "react";
import type { ProductIngredientNote } from "@/data/catalog";

interface IngredientExplorerProps {
  notes: ProductIngredientNote[];
}

export function IngredientExplorer({ notes }: IngredientExplorerProps) {
  const [selectedId, setSelectedId] = useState(notes[0]?.id ?? "");
  const active = notes.find((n) => n.id === selectedId) ?? notes[0];

  if (!active) return null;

  return (
    <div className="mt-8 border border-[#1B1A17]/12 bg-[#F1ECE1]/55 p-6">
      <div className="flex items-center justify-between">
        <span className="meta-label text-[#B89550]">
          FORMULA / 0{notes.length}
        </span>
        <span className="meta-label text-[#5C574F]">INGREDIENT EXPLORER</span>
      </div>

      <div
        className="mt-4 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Explore formula ingredients"
      >
        {notes.map((note) => {
          const isSelected = note.id === active.id;
          return (
            <button
              key={note.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(note.id)}
              className={`meta-label border px-3 py-1.5 transition-colors ${
                isSelected
                  ? "border-[#1B1A17] bg-[#1B1A17] text-[#F8F5EF]"
                  : "border-[#1B1A17]/20 bg-[#F8F5EF] text-[#1B1A17] hover:border-[#B89550]"
              }`}
            >
              {note.name}
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        className="lumora-fade-up mt-5 border-t border-[#1B1A17]/10 pt-4"
      >
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-editorial text-2xl font-light text-[#1B1A17]">
            {active.name}
          </h3>
          <span className="meta-label text-[#B89550]">
            {active.concentration} · {active.role}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[#5C574F]">
          {active.description}
        </p>
      </div>
    </div>
  );
}
