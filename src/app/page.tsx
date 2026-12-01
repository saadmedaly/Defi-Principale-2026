import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Timeline } from "lucide-react";
import Button from "@/components/ui/Button";
import ExhibitCard from "@/components/museum/ExhibitCard";
import { getExhibitById, halls } from "@/data/exhibits";

export default function HomePage() {
  const jamesWebb = getExhibitById("james-webb")!;
  const crispr = getExhibitById("crispr-cas9")!;
  const reseaux = getExhibitById("reseaux-symbiotiques")!;

  return (
    <>
      {/* 1. Hero monumental */}
      <section className="relative min-h-[720px] lg:min-h-[820px] flex items-end border-b border-dark-outline-variant overflow-hidden">
        <Image
          src="/images/exhibits/hero-accueil.jpg"
          alt="Atrium monumental d'un musée d'architecture contemporaine, évoquant le seuil d'entrée du musée"
          fill
          priority
          loading="eager"
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/80 to-dark-surface/35" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-sm lg:py-section-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <span
                  role="status"
                  className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface tabular-nums"
                >
                  <span className="font-label text-label-sm">PAVILLON CENTRAL · 2006 — 2046</span>
                </span>
                <span className="font-label text-label-md text-dark-primary bg-dark-surface-container-lowest/90 px-gutter-sm py-gutter-xs rounded-sm border border-dark-outline-variant uppercase">
                  La Nuit de l&#39;Info 2026 · CodeNuit
                </span>
              </div>

              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ivory text-balance">
                Bienvenue dans le musée de 2046 : ce que l&#39;humanité a su bâtir, guérir et rêver.
              </h1>

              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                Franchissez le seuil d&#39;une institution culturelle imaginée depuis le milieu du
                XXIᵉ siècle. Ici dialoguent les découvertes vérifiées de 2006 à 2026 et les avancées
                spéculatives qui pourraient façonner les vingt prochaines années.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <Button href="/explorer" variant="primary">
                  Franchir le seuil du musée
                </Button>
                <Button
                  href="/visite-guidee"
                  variant="with-icon"
                  icon={<ArrowRight className="w-4 h-4 text-dark-primary" aria-hidden="true" />}
                >
                  Suivre la visite guidée
                </Button>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-dark-surface-container-low/95 border border-dark-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-dark-outline-variant pb-gutter-sm">
                <span className="font-label text-label-md text-dark-primary uppercase">Seuil Temporel</span>
                <span className="font-label text-label-md text-dark-outline tabular-nums">40 ANS</span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between py-gutter-xs border-b border-dark-outline-variant/60">
                  <span className="font-label text-label-md text-dark-primary tabular-nums">2006 — 2026</span>
                  <span className="font-body text-body-sm text-ivory">Archives vérifiées</span>
                </div>
                <div className="flex items-center justify-between py-gutter-xs">
                  <span className="font-label text-label-md text-dark-tertiary tabular-nums">2027 — 2046</span>
                  <span className="font-body text-body-sm text-ivory">Prospective scientifique</span>
                </div>
              </div>
              <Link
                href="/chronologie"
                className="inline-flex items-center justify-between pt-gutter-sm border-t border-dark-outline-variant text-dark-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
              >
                <span className="font-body text-label-lg uppercase">Ouvrir la frise chronologique</span>
                <Timeline className="w-5 h-5" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Manifeste curatorial */}
      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg border-b border-dark-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary uppercase">Note du commissariat</span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
              Une mémoire rigoureuse, tournée vers l&#39;horizon.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Né d&#39;une réflexion collective menée par l&#39;équipe CodeNuit pour La Nuit de l&#39;Info
              2026, ce musée propose une traversée lucide des quarante années qui encadrent notre
              époque. Chaque avancée documentée dialogue avec une hypothèse scientifique crédible
              pour 2046.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-gutter-sm">
              <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
                <div>
                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container border border-accent text-dark-primary uppercase font-label text-label-sm"
                  >
                    Archive vérifiée · 2006–2026
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  Découvertes publiées, traités ratifiés et prouesses techniques sourcées par la
                  communauté scientifique internationale.
                </p>
              </div>

              <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
                <div>
                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container border border-dark-tertiary text-dark-tertiary uppercase font-label text-label-sm"
                  >
                    Prospective · Horizon 2046
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  Scénarios prospectifs imaginés à partir des recherches actuelles, toujours signalés
                  comme des projections spéculatives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pièces maîtresses */}
      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg border-b border-dark-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-section-sm">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Sélection du Conservateur
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              Trois jalons d&#39;une traversée humaine
            </h2>
          </div>
          <Link
            href="/explorer"
            className="inline-flex items-center gap-gutter-xs text-dark-primary uppercase tracking-wider hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
          >
            <span className="font-body text-label-lg">Voir toutes les galeries</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-7">
            <ExhibitCard exhibit={jamesWebb} featured />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <ExhibitCard exhibit={crispr} />
            <ExhibitCard exhibit={reseaux} />
          </div>
        </div>
      </section>

      {/* 4. Six salles thématiques */}
      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg border-b border-dark-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Architecture du Musée
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
              Six galeries pour comprendre notre siècle
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Parcourez les salles librement ou suivez notre parcours curatorial en six étapes.
            </p>
            <div className="pt-gutter-sm">
              <Button href="/salles" variant="secondary">
                Explorer les 6 salles
              </Button>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {halls.map((hall) => (
              <Link
                key={hall.id}
                href={`/salles#${hall.id}`}
                className="group bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-lg flex items-center justify-between transition-colors duration-state-change hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-dark-primary uppercase">{hall.eyebrow}</span>
                  <span className="font-headline text-title-lg text-dark-on-surface group-hover:text-dark-primary">
                    {hall.title}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-dark-outline group-hover:text-accent" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Appel frise chronologique */}
      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-xl lg:p-section-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-dark-primary uppercase tabular-nums">
              Frise Interactive · 2006 — 2046
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
              Remonter le fil de quarante ans d&#39;inventions
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              De l&#39;émergence des énergies renouvelables compétitives en 2006 jusqu&#39;aux
              projections de médecine régénérative de 2046, comparez d&#39;un regard faits établis
              et hypothèses d&#39;avenir.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <Button href="/chronologie" variant="primary">
              Ouvrir l&#39;exploration
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
