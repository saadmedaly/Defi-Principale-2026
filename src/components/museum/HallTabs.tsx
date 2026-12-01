"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hall } from "@/types/exhibit";
import { getExhibitsForHall } from "@/data/exhibits";
import ExhibitCard from "@/components/museum/ExhibitCard";

export default function HallTabs({ halls }: { halls: Hall[] }) {
  const [activeId, setActiveId] = useState(halls[0].id);
  const activeHall = halls.find((h) => h.id === activeId) ?? halls[0];
  const hallExhibits = getExhibitsForHall(activeHall.id);

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div role="tablist" aria-label="Choisir une salle" className="flex flex-wrap gap-gutter-sm">
        {halls.map((hall) => (
          <button
            key={hall.id}
            id={hall.id}
            type="button"
            role="tab"
            aria-selected={activeHall.id === hall.id}
            onClick={() => setActiveId(hall.id)}
            className={`px-gutter-md py-gutter-sm rounded-sm border font-label text-label-sm uppercase transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
              activeHall.id === hall.id
                ? "border-accent bg-dark-surface-container-high text-dark-primary"
                : "border-dark-outline-variant text-dark-on-surface-variant hover:border-accent"
            }`}
          >
            Galerie {hall.roman}
          </button>
        ))}
      </div>

      <div className="relative rounded-sm overflow-hidden border border-dark-outline-variant min-h-[320px] flex items-end">
        <Image
          src={activeHall.image}
          alt={activeHall.title}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/70 to-dark-surface/10" />
        <div className="relative z-10 p-gutter-xl flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-dark-primary uppercase">{activeHall.eyebrow}</span>
          <h2 className="font-display text-display-lg-mobile text-ivory text-balance">{activeHall.title}</h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            {activeHall.description}
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <span className="font-label text-label-sm text-dark-outline uppercase tabular-nums">
              {activeHall.periode}
            </span>
            <Link
              href="/explorer"
              className="inline-flex items-center gap-gutter-xs text-dark-primary uppercase tracking-wider hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
            >
              <span className="font-body text-label-lg">Explorer toute la galerie</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {hallExhibits.map((exhibit) => (
          <ExhibitCard key={exhibit.id} exhibit={exhibit} />
        ))}
      </div>
    </div>
  );
}
