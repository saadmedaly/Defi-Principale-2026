import { Exhibit, Hall } from "@/types/exhibit";

export const exhibits: Exhibit[] = [
  {
    id: "communs-numeriques",
    slug: "communs-numeriques-libres",
    title: "Les communs du savoir libre",
    year: 2006,
    category: "progres-humain",
    description:
      "Consolidation des communs numériques libres : encyclopédies collaboratives, logiciels ouverts et licences Creative Commons installent un nouveau rapport au savoir partagé.",
    image: "/images/exhibits/exhibit-communs-numeriques.jpg",
    status: "verifiee",
  },
  {
    id: "crispr-cas9",
    slug: "crispr-cas9",
    title: "Ciseaux moléculaires CRISPR-Cas9",
    year: 2012,
    category: "medecine",
    description:
      "Emmanuelle Charpentier et Jennifer Doudna ouvrent la voie au traitement ciblé des maladies génétiques héréditaires grâce à l'édition précise du génome.",
    image: "/images/exhibits/exhibit-crispr-cas9.jpg",
    creators: ["Emmanuelle Charpentier", "Jennifer Doudna"],
    status: "verifiee",
  },
  {
    id: "transformer",
    slug: "architecture-transformer",
    title: "Architecture Transformer",
    year: 2017,
    category: "ia",
    description:
      "La publication de l'architecture Transformer bouleverse le traitement automatique du langage et pose les fondations des modèles de langage contemporains.",
    image: "/images/exhibits/exhibit-transformer.jpg",
    status: "verifiee",
  },
  {
    id: "accord-paris",
    slug: "accord-de-paris",
    title: "L'Accord de Paris",
    year: 2015,
    category: "environnement",
    description:
      "195 parties s'engagent à contenir le réchauffement climatique bien en deçà de 2°C, posant un cadre diplomatique inédit pour l'action climatique mondiale.",
    image: "/images/exhibits/galerie-environnement.jpg",
    status: "verifiee",
  },
  {
    id: "ondes-gravitationnelles",
    slug: "ondes-gravitationnelles",
    title: "Détection des ondes gravitationnelles",
    year: 2015,
    category: "espace",
    description:
      "L'observatoire LIGO détecte pour la première fois les ondes gravitationnelles prédites par Einstein, un siècle plus tôt, ouvrant une nouvelle fenêtre d'observation de l'univers.",
    image: "/images/exhibits/exhibit-ondes-gravitationnelles.jpg",
    status: "verifiee",
  },
  {
    id: "photovoltaique",
    slug: "essor-photovoltaique",
    title: "Essor du photovoltaïque mondial",
    year: 2010,
    category: "energie",
    description:
      "La chute rapide des coûts du photovoltaïque transforme le solaire en source d'énergie compétitive à l'échelle mondiale.",
    image: "/images/exhibits/exhibit-photovoltaique.jpg",
    status: "verifiee",
  },
  {
    id: "vaccins-arnm",
    slug: "vaccins-arnm",
    title: "Vaccins ARNm",
    year: 2020,
    category: "medecine",
    description:
      "Le déploiement à grande échelle des vaccins à ARN messager démontre la rapidité et la souplesse de cette plateforme face à une crise sanitaire mondiale.",
    image: "/images/exhibits/exhibit-vaccins-arnm.jpg",
    status: "verifiee",
  },
  {
    id: "alphafold2",
    slug: "alphafold-2",
    title: "AlphaFold 2 et la biologie",
    year: 2020,
    category: "ia",
    description:
      "AlphaFold 2 résout en grande partie le problème du repliement des protéines, accélérant la recherche biomédicale et la conception de nouveaux traitements.",
    image: "/images/exhibits/exhibit-alphafold2.jpg",
    status: "verifiee",
  },
  {
    id: "science-ouverte-unesco",
    slug: "recommandation-unesco-science-ouverte",
    title: "Recommandation UNESCO sur la science ouverte",
    year: 2021,
    category: "progres-humain",
    description:
      "L'UNESCO adopte un cadre normatif mondial pour la science ouverte, encourageant le partage des données et des publications scientifiques.",
    image: "/images/exhibits/exhibit-science-ouverte-unesco.jpg",
    status: "verifiee",
  },
  {
    id: "james-webb",
    slug: "telescope-james-webb",
    title: "Télescope spatial James-Webb : l'aube cosmique révélée",
    year: 2022,
    category: "espace",
    description:
      "Déployé à 1,5 million de kilomètres de la Terre, son miroir d'or et de béryllium capte la lumière des premières galaxies et analyse l'atmosphère d'exoplanètes lointaines.",
    image: "/images/exhibits/hero-seuil-musee.jpg",
    status: "verifiee",
  },
  {
    id: "fusion-nif",
    slug: "gain-net-fusion-nif",
    title: "Premier gain net de fusion (NIF)",
    year: 2022,
    category: "energie",
    description:
      "Le National Ignition Facility obtient pour la première fois un gain net d'énergie lors d'une réaction de fusion, un jalon majeur vers une énergie de fusion viable.",
    image: "/images/exhibits/exhibit-fusion-nif.jpg",
    status: "verifiee",
  },
  {
    id: "traite-haute-mer",
    slug: "traite-haute-mer",
    title: "Traité sur la Haute Mer",
    year: 2023,
    category: "environnement",
    description:
      "Un accord international inédit encadre la protection de la biodiversité dans les eaux internationales, au-delà des juridictions nationales.",
    image: "/images/exhibits/exhibit-traite-haute-mer.jpg",
    status: "verifiee",
  },
  {
    id: "ouverture-musee",
    slug: "ouverture-du-musee",
    title: "Ouverture du Musée des Réussites de l'Humanité",
    year: 2026,
    category: "progres-humain",
    description:
      "L'équipe CodeNuit inaugure le musée numérique lors de La Nuit de l'Info, point de bascule entre la mémoire vérifiée et la prospective scientifique.",
    image: "/images/exhibits/exhibit-ouverture-musee.jpg",
    status: "verifiee",
  },
  {
    id: "reseaux-stockage-mineral",
    slug: "reseaux-stockage-mineral",
    title: "Réseaux électriques à stockage minéral",
    year: 2034,
    category: "energie",
    description:
      "Des réseaux électriques s'appuient sur des technologies de stockage à base de minéraux abondants pour stabiliser l'intégration massive des énergies renouvelables.",
    image: "/images/exhibits/exhibit-reseaux-stockage-mineral.jpg",
    status: "prospective",
    ancrage:
      "S'appuie sur les progrès actuels du stockage par batteries et sur la recherche en matériaux abondants et peu coûteux.",
  },
  {
    id: "informatique-frugale",
    slug: "informatique-frugale-ia",
    title: "Informatique frugale et réseaux propres",
    year: 2046,
    category: "ia",
    description:
      "Une intelligence artificielle scientifique frugale et auditable fonctionne sur des infrastructures énergétiquement sobres, réduisant drastiquement son empreinte carbone.",
    image: "/images/exhibits/exhibit-informatique-frugale.jpg",
    status: "prospective",
    ancrage:
      "Prolonge les recherches actuelles sur la sobriété computationnelle et l'explicabilité des modèles d'intelligence artificielle.",
  },
  {
    id: "bio-impression",
    slug: "bio-impression-tissulaire",
    title: "Bio-impression tissulaire clinique",
    year: 2040,
    category: "medecine",
    description:
      "La bio-impression de tissus fonctionnels devient une pratique clinique courante, ouvrant la voie à des greffons personnalisés produits à la demande.",
    image: "/images/exhibits/exhibit-bio-impression.jpg",
    status: "prospective",
    ancrage:
      "Fait suite aux avancées actuelles en ingénierie tissulaire et en impression 3D de biomatériaux.",
  },
  {
    id: "observatoire-lunaire",
    slug: "observatoire-lunaire-cooperatif",
    title: "Observatoire lunaire coopératif",
    year: 2046,
    category: "espace",
    description:
      "Un observatoire international installé sur la face cachée de la Lune profite de son silence radioélectrique pour sonder les confins de l'univers.",
    image: "/images/exhibits/exhibit-observatoire-lunaire.jpg",
    status: "prospective",
    ancrage:
      "S'inscrit dans la continuité des programmes lunaires internationaux et des projets d'astronomie radio actuels.",
  },
  {
    id: "reseaux-symbiotiques",
    slug: "reseaux-symbiotiques-urbains",
    title: "Réseaux symbiotiques urbains",
    year: 2046,
    category: "environnement",
    description:
      "Des façades vivantes minérales et algales qui séquestrent le carbone et rafraîchissent les métropoles méditerranéennes, hybrides entre architecture et biologie.",
    image: "/images/exhibits/hero-futur-2046.jpg",
    status: "prospective",
    ancrage:
      "Prolonge les recherches actuelles en biomimétisme architectural et en matériaux de construction biosourcés.",
  },
];

export const halls: Hall[] = [
  {
    id: "medecine",
    roman: "I",
    eyebrow: "Galerie I · Génome & Soin",
    title: "Médecine & Vivant",
    description:
      "Des ciseaux moléculaires aux greffons bio-imprimés, une traversée du soin guidé par la précision génétique.",
    image: "/images/exhibits/galerie-medecine.jpg",
    periode: "2012 — 2046",
    exhibitIds: ["crispr-cas9", "vaccins-arnm", "bio-impression"],
  },
  {
    id: "ia",
    roman: "II",
    eyebrow: "Galerie II · Calcul & Science",
    title: "Intelligence Artificielle",
    description:
      "De l'architecture Transformer à une intelligence scientifique frugale, le récit d'un esprit augmenté par le calcul.",
    image: "/images/exhibits/galerie-ia.jpg",
    periode: "2017 — 2046",
    exhibitIds: ["transformer", "alphafold2", "informatique-frugale"],
  },
  {
    id: "environnement",
    roman: "III",
    eyebrow: "Galerie III · Biosphère & Climat",
    title: "Environnement & Biosphère",
    description:
      "Des traités climatiques aux réseaux symbiotiques urbains, une biosphère et une diplomatie qui s'adaptent de concert.",
    image: "/images/exhibits/galerie-environnement.jpg",
    periode: "2015 — 2046",
    exhibitIds: ["accord-paris", "traite-haute-mer", "reseaux-symbiotiques"],
  },
  {
    id: "energie",
    roman: "IV",
    eyebrow: "Galerie IV · Fusion & Solaire",
    title: "Énergie & Matière",
    description:
      "Du photovoltaïque compétitif au premier gain net de fusion, la maîtrise progressive de la lumière et de la matière.",
    image: "/images/exhibits/galerie-energie.jpg",
    periode: "2010 — 2046",
    exhibitIds: ["photovoltaique", "fusion-nif", "reseaux-stockage-mineral"],
  },
  {
    id: "espace",
    roman: "V",
    eyebrow: "Galerie V · Astrophysique",
    title: "Exploration Spatiale",
    description:
      "Des ondes gravitationnelles à l'observatoire lunaire coopératif, un regard sans cesse élargi sur le cosmos.",
    image: "/images/exhibits/galerie-espace.jpg",
    periode: "2015 — 2046",
    exhibitIds: ["ondes-gravitationnelles", "james-webb", "observatoire-lunaire"],
  },
  {
    id: "progres-humain",
    roman: "VI",
    eyebrow: "Galerie VI · Savoirs Ouverts",
    title: "Progrès Humain",
    description:
      "Des communs numériques libres à l'ouverture du musée, le récit d'un savoir rendu accessible à toutes et tous.",
    image: "/images/exhibits/galerie-progres-humain.jpg",
    periode: "2006 — 2046",
    exhibitIds: ["communs-numeriques", "science-ouverte-unesco", "ouverture-musee"],
  },
];

export const tourExhibitIds = [
  "communs-numeriques",
  "crispr-cas9",
  "accord-paris",
  "alphafold2",
  "james-webb",
  "reseaux-symbiotiques",
];

export const timelineYears = [2006, 2012, 2015, 2020, 2022, 2026, 2034, 2040, 2046];

export function getExhibitById(id: string): Exhibit | undefined {
  return exhibits.find((e) => e.id === id);
}

export function getExhibitBySlug(slug: string): Exhibit | undefined {
  return exhibits.find((e) => e.slug === slug);
}

export function getHallById(id: string): Hall | undefined {
  return halls.find((h) => h.id === id);
}

export function getExhibitsForHall(hallId: string): Exhibit[] {
  const hall = getHallById(hallId);
  if (!hall) return [];
  return hall.exhibitIds
    .map((id) => getExhibitById(id))
    .filter((e): e is Exhibit => Boolean(e));
}

export function getExhibitsForYear(year: number): Exhibit[] {
  return exhibits.filter((e) => e.year === year);
}

export const categoryLabels: Record<string, string> = {
  medecine: "Médecine",
  ia: "Intelligence Artificielle",
  environnement: "Environnement",
  energie: "Énergie",
  espace: "Espace",
  "progres-humain": "Progrès Humain",
};
