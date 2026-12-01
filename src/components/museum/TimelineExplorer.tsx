"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Exhibit, ExhibitCategory } from "@/types/exhibit";
import { categoryLabels } from "@/data/exhibits";
import StatusBadge from "@/components/ui/StatusBadge";

interface TimelineExplorerProps {
  years: number[];
  exhibitsByYear: Record<number, Exhibit[]>;
}

export default function TimelineExplorer({ years, exhibitsByYear }: TimelineExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<ExhibitCategory | "tous">("tous");
  const [activeYear, setActiveYear] = useState(years[0]);
  const buttonsRef = useRef<Record<number, HTMLButtonElement | null>>({});

  const visibleYears = useMemo(() => {
    if (activeCategory === "tous") return years;
    return years.filter((y) => exhibitsByYear[y].some((e) => e.category === activeCategory));
  }, [years, activeCategory, exhibitsByYear]);

  const currentYear = visibleYears.includes(activeYear) ? activeYear : visibleYears[0];
  const currentExhibits = exhibitsByYear[currentYear] ?? [];
  const mainExhibit = currentExhibits[0];

  const selectYear = (year: number) => setActiveYear(year);

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = Math.min(Math.max(index + delta, 0), visibleYears.length - 1);
    const nextYear = visibleYears[nextIndex];
    selectYear(nextYear);
    buttonsRef.current[nextYear]?.focus();
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-wrap items-center gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-dark-primary" aria-hidden="true" />
          <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">
            Archive vérifiée
          </span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-dark-tertiary" aria-hidden="true" />
          <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">
            Prospective 2046
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm">
        <button
          type="button"
          onClick={() => setActiveCategory("tous")}
          className={`px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
            activeCategory === "tous"
              ? "border-accent bg-dark-surface-container-high text-dark-primary"
              : "border-dark-outline-variant text-dark-on-surface-variant hover:border-accent"
          }`}
        >
          Tous les thèmes
        </button>
        {Object.entries(categoryLabels).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setActiveCategory(value as ExhibitCategory)}
            className={`px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
              activeCategory === value
                ? "border-accent bg-dark-surface-container-high text-dark-primary"
                : "border-dark-outline-variant text-dark-on-surface-variant hover:border-accent"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        role="tablist"
        aria-label="Chronologie 2006 à 2046"
        className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-sm"
      >
        {visibleYears.map((year, index) => {
          const isActive = year === currentYear;
          const hasProspective = exhibitsByYear[year].some((e) => e.status === "prospective");
          return (
            <button
              key={year}
              ref={(el) => {
                buttonsRef.current[year] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectYear(year)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`shrink-0 px-gutter-lg py-gutter-sm rounded-sm border font-label text-label-md tabular-nums transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                isActive
                  ? "border-accent bg-dark-surface-container-high text-dark-primary"
                  : "border-dark-outline-variant text-dark-on-surface-variant hover:border-accent"
              } ${hasProspective ? "border-dashed" : ""}`}
            >
              {year}
            </button>
          );
        })}
      </div>

      {mainExhibit && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl bg-dark-surface-container-low border border-dark-outline-variant rounded-sm overflow-hidden">
          <div className="lg:col-span-5 relative aspect-4/3 lg:aspect-auto">
            <Image src={mainExhibit.image} alt={mainExhibit.title} fill className="object-cover" sizes="50vw" />
          </div>
          <div className="lg:col-span-7 p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md flex-wrap">
              <span className="font-label text-label-md text-dark-primary uppercase tabular-nums">
                {mainExhibit.year} · {categoryLabels[mainExhibit.category]}
              </span>
              <StatusBadge status={mainExhibit.status} />
            </div>
            <h2 className="font-headline text-headline-lg text-dark-on-surface text-balance">
              {mainExhibit.title}
            </h2>
            {mainExhibit.creators && (
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                {mainExhibit.creators.join(" · ")}
              </p>
            )}
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              {mainExhibit.description}
            </p>
            <Link
              href={`/exposition/${mainExhibit.slug}`}
              className="inline-flex items-center gap-gutter-xs text-dark-primary uppercase tracking-wider hover:underline w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
            >
              <span className="font-body text-label-lg">Consulter la fiche</span>
            </Link>

            {currentExhibits.length > 1 && (
              <div className="pt-gutter-md border-t border-dark-outline-variant flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-dark-outline uppercase">
                  Également en {currentYear}
                </span>
                <div className="flex flex-wrap gap-gutter-sm">
                  {currentExhibits.slice(1).map((e) => (
                    <Link
                      key={e.id}
                      href={`/exposition/${e.slug}`}
                      className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
                    >
                      {e.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
