import Image from "next/image";
import Link from "next/link";
import { Exhibit } from "@/types/exhibit";
import { categoryLabels } from "@/data/exhibits";
import StatusBadge from "@/components/ui/StatusBadge";

interface ExhibitCardProps {
  exhibit: Exhibit;
  featured?: boolean;
}

export default function ExhibitCard({ exhibit, featured = false }: ExhibitCardProps) {
  return (
    <Link
      href={`/exposition/${exhibit.slug}`}
      className="group bg-dark-surface-container-low border border-dark-outline-variant rounded-sm overflow-hidden flex flex-col transition-colors duration-state-change hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <div className={`relative overflow-hidden bg-dark-surface-container ${featured ? "aspect-16/10" : "aspect-16/9"}`}>
        <Image
          src={exhibit.image}
          alt={exhibit.title}
          fill
          className="object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className={`flex flex-col gap-gutter-sm ${featured ? "p-gutter-xl" : "p-gutter-lg"}`}>
        <div className="flex items-center justify-between gap-gutter-md">
          <span className="font-label text-label-md text-dark-primary uppercase tabular-nums">
            {exhibit.year} · {categoryLabels[exhibit.category]}
          </span>
          <StatusBadge status={exhibit.status} />
        </div>
        <h3
          className={`font-headline text-dark-on-surface group-hover:text-dark-primary transition-colors duration-state-change ${
            featured ? "text-headline-md" : "text-headline-sm"
          }`}
        >
          {exhibit.title}
        </h3>
        <p className="font-body text-body-md text-dark-on-surface-variant text-pretty line-clamp-3">
          {exhibit.description}
        </p>
      </div>
    </Link>
  );
}
