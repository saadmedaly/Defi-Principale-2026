import type { Metadata } from "next";
import TimelineExplorer from "@/components/museum/TimelineExplorer";
import { timelineYears, getExhibitsForYear } from "@/data/exhibits";

export const metadata: Metadata = {
  title: "Frise chronologique 2006–2046",
  description: "Remontez le fil de quarante ans de réussites humaines, des archives vérifiées aux projections 2046.",
};

export default function ChronologiePage() {
  const exhibitsByYear = Object.fromEntries(
    timelineYears.map((year) => [year, getExhibitsForYear(year)])
  );

  return (
    <>
      <header className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-section-sm border-b border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-md max-w-3xl">
          <span className="font-label text-label-md text-dark-primary uppercase tabular-nums">
            Frise Interactive · 2006 — 2046
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-ivory text-balance">
            Quarante ans d&#39;inventions, un seul fil
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            Naviguez d&#39;année en année avec les flèches du clavier ou en cliquant sur la frise.
            Les années en pointillé annoncent une projection prospective.
          </p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
        <TimelineExplorer years={timelineYears} exhibitsByYear={exhibitsByYear} />
      </section>
    </>
  );
}
