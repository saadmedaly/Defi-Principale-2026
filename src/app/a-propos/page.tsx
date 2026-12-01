import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos · CodeNuit 2026",
  description: "Le musée des Réussites de l'Humanité, un projet de l'équipe CodeNuit pour La Nuit de l'Info 2026.",
};

export default function AProposPage() {
  return (
    <>
      <header className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-section-sm border-b border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <span className="font-label text-label-md text-dark-primary uppercase">À propos</span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-ivory text-balance">
            Un musée imaginé pour La Nuit de l&#39;Info
          </h1>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg border-b border-dark-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-dark-on-surface">
              Pourquoi ce musée ?
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Le Musée des Réussites de l&#39;Humanité est né d&#39;une conviction simple : face à
              l&#39;actualité souvent anxiogène, il existe une mémoire rigoureuse des progrès
              humains qui mérite d&#39;être racontée avec autant de soin qu&#39;un musée physique.
              Ce projet distingue systématiquement les faits vérifiés (2006–2026) des scénarios
              prospectifs (horizon 2046), sans jamais présenter une hypothèse comme une certitude.
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Chaque contenu du musée est rédigé en français, sans texte factice, et sourcé avec
              rigueur lorsque la nature de l&#39;information l&#39;exige.
            </p>
          </div>

          <div className="lg:col-span-6 bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Équipe &amp; Technologie
            </span>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Projet développé par l&#39;équipe CodeNuit dans le cadre du défi principal de
              La Nuit de l&#39;Info 2026.
            </p>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-dark-on-surface-variant">
              <li className="pb-gutter-sm border-b border-dark-outline-variant/60">
                Next.js (App Router) &amp; React
              </li>
              <li className="pb-gutter-sm border-b border-dark-outline-variant/60">
                TypeScript &amp; Tailwind CSS
              </li>
              <li className="pb-gutter-sm border-b border-dark-outline-variant/60">
                Déployable gratuitement sur Vercel
              </li>
              <li className="pb-gutter-sm border-b border-dark-outline-variant/60">
                Navigation clavier et respect de <code className="font-label">prefers-reduced-motion</code>
              </li>
              <li>Contraste conforme aux critères WCAG AA</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-dark-primary uppercase">
              Méthode éditoriale
            </span>
            <h2 className="font-headline text-headline-md text-dark-on-surface text-balance">
              Rigueur des sources, transparence des hypothèses
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-dark-primary uppercase">
                Archives vérifiées
              </span>
              <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                Les avancées datées de 2006 à 2026 correspondent à des faits publiquement
                documentés — publications scientifiques, traités internationaux ratifiés ou
                annonces officielles des institutions concernées.
              </p>
            </div>
            <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-dark-tertiary uppercase">
                Scénarios prospectifs
              </span>
              <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                Les scénarios situés entre 2027 et 2046 sont des extrapolations pédagogiques,
                chacune reliée à une recherche actuelle réelle via son encart « Ancrage actuel ».
                Elles ne constituent jamais des prédictions certaines.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-section-sm pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-dark-on-surface-variant max-w-xl text-pretty">
            Crédits et licences des images utilisées dans ce musée : voir le fichier{" "}
            <code className="font-label text-label-sm">CREDITS.md</code> du dépôt du projet.
          </p>
          <Link
            href="/explorer"
            className="font-body text-label-lg uppercase text-dark-primary hover:underline w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
          >
            Retourner à l&#39;exploration
          </Link>
        </div>
      </section>
    </>
  );
}
