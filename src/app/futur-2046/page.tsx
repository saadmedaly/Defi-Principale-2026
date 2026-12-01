import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { exhibits, categoryLabels } from "@/data/exhibits";

export const metadata: Metadata = {
  title: "Futur 2046 · Prospective",
  description: "Quatre scénarios prospectifs crédibles imaginés pour 2046, clairement distingués des faits vérifiés.",
};

export default function Futur2046Page() {
  const prospective = exhibits.filter((e) => e.status === "prospective");

  return (
    <>
      <section className="relative min-h-[420px] flex items-end border-b border-dark-outline-variant overflow-hidden">
        <Image
          src="/images/exhibits/hero-futur-2046.jpg"
          alt="Dômes biosphériques évoquant le pavillon prospectif du musée en 2046"
          fill
          priority
          loading="eager"
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/80 to-dark-surface/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-sm w-full">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container border border-dark-tertiary text-dark-tertiary uppercase font-label text-label-sm w-fit"
            >
              Prospective · Horizon 2046
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-ivory text-balance">
              Le pavillon du futur
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Quatre scénarios imaginés à partir des recherches actuelles — toujours signalés comme
              des hypothèses, jamais comme des faits établis.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {prospective.map((exhibit) => (
            <article
              key={exhibit.id}
              className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm overflow-hidden flex flex-col"
            >
              <div className="relative aspect-16/9">
                <Image src={exhibit.image} alt={exhibit.title} fill className="object-cover" sizes="50vw" />
              </div>
              <div className="p-gutter-xl flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-dark-tertiary uppercase tabular-nums">
                  {exhibit.year} · {categoryLabels[exhibit.category]}
                </span>
                <h2 className="font-headline text-headline-sm text-dark-on-surface">
                  {exhibit.title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {exhibit.description}
                </p>
                {exhibit.ancrage && (
                  <p className="font-body text-body-sm text-dark-on-surface-variant border-l-2 border-dark-tertiary pl-gutter-md pt-gutter-xs">
                    <span className="font-label text-label-sm text-dark-tertiary uppercase">
                      Ancrage actuel ·{" "}
                    </span>
                    {exhibit.ancrage}
                  </p>
                )}
                <Link
                  href={`/exposition/${exhibit.slug}`}
                  className="font-body text-label-lg uppercase text-dark-primary hover:underline w-fit pt-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
                >
                  Consulter la fiche
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
