"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Exhibit, ExhibitCategory, ExhibitStatus } from "@/types/exhibit";
import { categoryLabels } from "@/data/exhibits";
import ExhibitCard from "@/components/museum/ExhibitCard";

interface ExplorerGridProps {
  exhibits: Exhibit[];
}

type PeriodFilter = "tous" | ExhibitStatus;

const categories = Object.entries(categoryLabels) as [ExhibitCategory, string][];

export default function ExplorerGrid({ exhibits }: ExplorerGridProps) {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<PeriodFilter>("tous");
  const [activeCategories, setActiveCategories] = useState<ExhibitCategory[]>([]);

  const toggleCategory = (cat: ExhibitCategory) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const resetFilters = () => {
    setQuery("");
    setPeriod("tous");
    setActiveCategories([]);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exhibits.filter((e) => {
      if (period !== "tous" && e.status !== period) return false;
      if (activeCategories.length > 0 && !activeCategories.includes(e.category)) return false;
      if (q && !`${e.title} ${e.description} ${categoryLabels[e.category]}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [exhibits, query, period, activeCategories]);

  return (
    <div id="recherche" className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-gutter-lg">
        <div className="relative">
          <Search
            className="absolute left-gutter-md top-1/2 -translate-y-1/2 w-5 h-5 text-dark-outline"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une découverte, une année, un thème…"
            aria-label="Rechercher dans les collections"
            className="w-full bg-dark-surface-container-low border border-dark-outline-variant rounded-sm pl-12 pr-gutter-lg py-gutter-md font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-accent"
          />
        </div>

        <div role="tablist" aria-label="Filtrer par période" className="flex items-center gap-gutter-sm">
          {(
            [
              ["tous", "Toutes les périodes"],
              ["verifiee", "Archives vérifiées"],
              ["prospective", "Prospective 2046"],
            ] as [PeriodFilter, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={period === value}
              onClick={() => setPeriod(value)}
              className={`px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm uppercase transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                period === value
                  ? "border-accent bg-dark-surface-container-high text-dark-primary"
                  : "border-dark-outline-variant text-dark-on-surface-variant hover:border-accent"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          {categories.map(([value, label]) => {
            const active = activeCategories.includes(value);
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => toggleCategory(value)}
                className={`px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm uppercase transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                  active
                    ? "border-accent bg-dark-surface-container-high text-dark-primary"
                    : "border-dark-outline-variant text-dark-on-surface-variant hover:border-accent"
                }`}
              >
                {label}
              </button>
            );
          })}
          {(query || period !== "tous" || activeCategories.length > 0) && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant text-dark-outline font-label text-label-sm uppercase hover:text-dark-primary hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-gutter-md py-section-lg text-center border border-dark-outline-variant rounded-sm bg-dark-surface-container-low">
          <p className="font-headline text-headline-sm text-dark-on-surface">
            Aucune découverte ne correspond à ces filtres
          </p>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
            Essayez d&#39;élargir votre recherche ou de réinitialiser les filtres actifs.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="font-body text-label-lg uppercase text-dark-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {filtered.map((exhibit) => (
            <ExhibitCard key={exhibit.id} exhibit={exhibit} />
          ))}
        </div>
      )}
    </div>
  );
}
