import type { Metadata } from "next";
import HallTabs from "@/components/museum/HallTabs";
import { halls } from "@/data/exhibits";

export const metadata: Metadata = {
  title: "Salles thématiques",
  description: "Six galeries thématiques pour comprendre les grandes réussites humaines de 2006 à 2046.",
};

export default function SallesPage() {
  return (
    <>
      <header className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-section-sm border-b border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <span className="font-label text-label-md text-dark-primary uppercase">
            Salles thématiques
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-ivory text-balance">
            Six collections, six manières de lire notre siècle
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            Chaque galerie réunit trois œuvres emblématiques, des archives vérifiées aux
            projections prospectives de 2046.
          </p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
        <HallTabs halls={halls} />
      </section>
    </>
  );
}
