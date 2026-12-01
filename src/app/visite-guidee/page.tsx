import type { Metadata } from "next";
import GuidedTour from "@/components/museum/GuidedTour";
import { tourExhibitIds, getExhibitById } from "@/data/exhibits";
import { Exhibit } from "@/types/exhibit";

export const metadata: Metadata = {
  title: "Visite guidée en 6 étapes",
  description: "Un parcours commenté en six stations à travers les jalons les plus marquants du musée.",
};

export default function VisiteGuideePage() {
  const steps = tourExhibitIds
    .map((id) => getExhibitById(id))
    .filter((e): e is Exhibit => Boolean(e));

  return (
    <>
      <header className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-section-sm border-b border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <span className="font-label text-label-md text-dark-primary uppercase">
            Visite guidée · 6 étapes
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-ivory text-balance">
            Un parcours commenté à travers le musée
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            Laissez-vous conduire d&#39;une station à l&#39;autre, des communs numériques de 2006 aux
            réseaux symbiotiques urbains imaginés pour 2046.
          </p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
        <GuidedTour steps={steps} />
      </section>
    </>
  );
}
