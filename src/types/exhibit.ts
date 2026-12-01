export type ExhibitStatus = "verifiee" | "prospective";

export type ExhibitCategory =
  | "medecine"
  | "ia"
  | "environnement"
  | "energie"
  | "espace"
  | "progres-humain";

export interface Exhibit {
  id: string;
  slug: string;
  title: string;
  year: number;
  category: ExhibitCategory;
  description: string;
  image: string;
  creators?: string[];
  status: ExhibitStatus;
  ancrage?: string;
  sources?: string[];
}

export interface Hall {
  id: ExhibitCategory;
  roman: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  periode: string;
  exhibitIds: string[];
}

export interface TourStep {
  index: number;
  exhibitId: string;
}
