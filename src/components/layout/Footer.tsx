import Link from "next/link";
import { categoryLabels } from "@/data/exhibits";

export default function Footer() {
  return (
    <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-dark-outline-variant">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-headline text-headline-sm text-dark-on-surface">
              Musée des Réussites de l&#39;Humanité
            </span>
            <p className="font-body text-body-sm text-dark-on-surface-variant max-w-sm text-pretty">
              Institution culturelle numérique imaginée et développée par l&#39;équipe CodeNuit dans le
              cadre de La Nuit de l&#39;Info 2026.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-dark-primary uppercase">Parcours</span>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <Link href="/" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm">
                  Entrée du Musée
                </Link>
              </li>
              <li>
                <Link href="/explorer" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm">
                  Explorer les 6 Salles
                </Link>
              </li>
              <li>
                <Link href="/chronologie" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm">
                  Chronologie 2006–2046
                </Link>
              </li>
              <li>
                <Link href="/visite-guidee" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm">
                  Visite guidée
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-dark-primary uppercase">Collections &amp; Équipe</span>
            <ul className="grid grid-cols-2 gap-gutter-xs">
              {Object.entries(categoryLabels).map(([slug, label]) => (
                <li key={slug}>
                  <Link
                    href="/explorer#recherche"
                    className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <span className="font-label text-label-sm text-dark-outline uppercase">
            © 2026 Équipe CodeNuit · La Nuit de l&#39;Info
          </span>
          <span className="font-label text-label-sm text-dark-outline uppercase">
            Accessibilité · Contraste WCAG AA · Mouvement réduit respecté
          </span>
        </div>
      </div>
    </footer>
  );
}
