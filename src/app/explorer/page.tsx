import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import ExplorerGrid from "@/components/museum/ExplorerGrid";
import { exhibits } from "@/data/exhibits";

export const metadata: Metadata = {
  title: "Explorer le musée",
  description: "Parcourez, filtrez et recherchez les réussites de l'humanité entre 2006 et 2046.",
};

export default function ExplorerPage() {
  return (
    <>
      <header className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-section-sm border-b border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <span className="font-label text-label-md text-dark-primary uppercase">
            Explorer le musée
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-ivory text-balance">
            Les galeries, à votre rythme
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            Recherchez par mot-clé, filtrez par période ou par thème pour composer votre propre
            parcours à travers quarante ans de réussites humaines.
          </p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
        <ExplorerGrid exhibits={exhibits} />
      </section>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pb-section-lg">
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-xl lg:p-section-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Parcours Curatorial
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              Laissez-vous guider en six étapes
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Pour une première visite, suivez le parcours commenté qui relie les jalons les plus
              marquants de chaque galerie.
            </p>
          </div>
          <Button href="/visite-guidee" variant="primary">
            Suivre la visite guidée
          </Button>
        </div>
      </section>
    </>
  );
}
