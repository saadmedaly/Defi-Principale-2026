import { ExhibitStatus } from "@/types/exhibit";

export default function StatusBadge({ status }: { status: ExhibitStatus }) {
  if (status === "verifiee") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm border border-accent text-dark-primary uppercase font-label text-label-sm"
      >
        Archive vérifiée
      </span>
    );
  }
  return (
    <span
      role="status"
      className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm border border-dark-tertiary text-dark-tertiary uppercase font-label text-label-sm"
    >
      Prospective 2046
    </span>
  );
}
