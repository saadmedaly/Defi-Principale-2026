import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { exhibits, getExhibitBySlug, categoryLabels } from "@/data/exhibits";
import StatusBadge from "@/components/ui/StatusBadge";
import ExhibitCard from "@/components/museum/ExhibitCard";

interface ExpositionPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return exhibits.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: ExpositionPageProps) {
  const { slug } = await params;
  const exhibit = getExhibitBySlug(slug);
  if (!exhibit) return {};
  return {
    title: exhibit.title,
    description: exhibit.description,
  };
}

export default async function ExpositionDetailPage({ params }: ExpositionPageProps) {
  const { slug } = await params;
  const exhibit = getExhibitBySlug(slug);
  if (!exhibit) notFound();

  const related = exhibits.filter((e) => e.id !== exhibit.id && e.category === exhibit.category).slice(0, 3);
  const fallbackRelated = exhibits.filter((e) => e.id !== exhibit.id).slice(0, 3);
  const relatedExhibits = related.length > 0 ? related : fallbackRelated;

  return (
    <>
      <nav aria-label="Fil d'Ariane" className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-gutter-lg">
        <ol className="flex items-center gap-gutter-xs font-label text-label-sm text-dark-outline uppercase">
          <li>
            <Link href="/explorer" className="hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm">
              Explorer
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-dark-on-surface-variant">{categoryLabels[exhibit.category]}</li>
        </ol>
      </nav>

      <header className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-gutter-md pb-section-sm">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <div className="flex items-center gap-gutter-md flex-wrap">
            <span className="font-label text-label-md text-dark-primary uppercase tabular-nums">
              {exhibit.year} · {categoryLabels[exhibit.category]}
            </span>
            <StatusBadge status={exhibit.status} />
            {exhibit.creators && (
              <span className="font-label text-label-sm text-dark-outline uppercase">
                Cote {exhibit.category.slice(0, 3).toUpperCase()}-{exhibit.year}
              </span>
            )}
          </div>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-ivory text-balance">
            {exhibit.title}
          </h1>
          {exhibit.creators && (
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {exhibit.creators.join(" · ")}
            </p>
          )}
        </div>
      </header>

      <figure className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pb-section-sm">
        <div className="relative aspect-21/9 rounded-sm overflow-hidden border border-dark-outline-variant">
          <Image
            src={exhibit.image}
            alt={exhibit.title}
            fill
            priority
            loading="eager"
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </figure>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pb-section-lg border-b border-dark-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-dark-on-surface">
              Note curatoriale
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              {exhibit.description}
            </p>
            {exhibit.ancrage && (
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty border-l-2 border-dark-tertiary pl-gutter-md">
                <span className="font-label text-label-sm text-dark-tertiary uppercase">
                  Ancrage actuel ·{" "}
                </span>
                {exhibit.ancrage}
              </p>
            )}
          </div>

          <aside className="lg:col-span-5 bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Impact &amp; Portée
            </span>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-dark-on-surface-variant">
              <li className="pb-gutter-sm border-b border-dark-outline-variant/60">
                Statut :{" "}
                {exhibit.status === "verifiee"
                  ? "Archive vérifiée — fait documenté entre 2006 et 2026"
                  : "Prospective — scénario spéculatif à l'horizon 2046"}
              </li>
              <li className="pb-gutter-sm border-b border-dark-outline-variant/60">
                Thématique : {categoryLabels[exhibit.category]}
              </li>
              <li className={exhibit.creators ? "pb-gutter-sm border-b border-dark-outline-variant/60" : ""}>
                Année de référence : {exhibit.year}
              </li>
              {exhibit.creators && (
                <li>
                  {exhibit.creators.length > 1 ? "Contributrices et contributeurs" : "Contribution"} :{" "}
                  {exhibit.creators.join(" · ")}
                </li>
              )}
            </ul>
            {exhibit.status === "prospective" && (
              <p className="font-body text-body-sm text-dark-on-surface-variant pt-gutter-sm border-t border-dark-outline-variant text-pretty">
                Cette fiche décrit une hypothèse pédagogique, non un fait établi. Consultez l&#39;encart
                « Ancrage actuel » ci-contre pour la recherche réelle qui la motive.
              </p>
            )}
          </aside>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
        <div className="flex items-center justify-between gap-gutter-lg mb-section-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
            À découvrir en résonance
          </h2>
          <Link
            href="/explorer"
            className="hidden sm:inline-flex items-center gap-gutter-xs text-dark-primary uppercase tracking-wider hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
          >
            <span className="font-body text-label-lg">Toutes les galeries</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {relatedExhibits.map((e) => (
            <ExhibitCard key={e.id} exhibit={e} />
          ))}
        </div>
      </section>
    </>
  );
}
