"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Exhibit } from "@/types/exhibit";
import { categoryLabels } from "@/data/exhibits";
import StatusBadge from "@/components/ui/StatusBadge";

export default function GuidedTour({ steps }: { steps: Exhibit[] }) {
  const [index, setIndex] = useState(0);
  const total = steps.length;
  const current = steps[index];
  const isFirst = index === 0;
  const isLast = index === total - 1;

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-gutter-md">
        <span className="font-label text-label-md text-dark-primary uppercase tabular-nums">
          Station {index + 1} sur {total}
        </span>
        <div className="flex items-center gap-gutter-sm">
          {steps.map((step, i) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index}
              aria-label={`Aller à l'étape ${i + 1} : ${step.title}`}
              className={`h-2 flex-1 rounded-full transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                i === index
                  ? "bg-dark-primary"
                  : i < index
                    ? "bg-dark-outline"
                    : "bg-dark-surface-container-high"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl bg-dark-surface-container-low border border-dark-outline-variant rounded-sm overflow-hidden">
        <div className="lg:col-span-5 relative aspect-4/3 lg:aspect-auto">
          <Image src={current.image} alt={current.title} fill className="object-cover" sizes="50vw" />
        </div>
        <div className="lg:col-span-7 p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md flex-wrap">
            <span className="font-label text-label-md text-dark-primary uppercase tabular-nums">
              {String(index + 1).padStart(2, "0")} · {current.year} · {categoryLabels[current.category]}
            </span>
            <StatusBadge status={current.status} />
          </div>
          <h2 className="font-headline text-headline-lg text-dark-on-surface text-balance">
            {current.title}
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            {current.description}
          </p>
          <Link
            href={`/exposition/${current.slug}`}
            className="font-body text-label-lg uppercase text-dark-primary hover:underline w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
          >
            Consulter la fiche complète
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={isFirst}
          className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm border border-dark-outline-variant text-dark-on-surface uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:border-accent hover:text-dark-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span className="font-body text-label-lg">Précédent</span>
        </button>

        {isLast ? (
          <Link
            href="/explorer"
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-dark-primary text-dark-on-primary uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="font-body text-label-lg">Terminer la visite</span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-dark-primary text-dark-on-primary uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="font-body text-label-lg">Suivant</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
