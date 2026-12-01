# Musée des Réussites de l'Humanité

Musée numérique immersif présentant les réussites vérifiées de l'humanité entre 2006 et 2026, et des scénarios prospectifs crédibles pour 2046. Projet réalisé pour **CodeNuit — La Nuit de l'Info 2026**, à partir d'une maquette générée avec Google Stitch et convertie en application Next.js fonctionnelle.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- lucide-react (icônes)
- Déployable gratuitement sur Vercel, sans API payante

## Structure du projet

```
src/
  app/
    page.tsx                 Accueil / entrée du musée
    explorer/                Explorer le musée (recherche + filtres)
    salles/                  Salles thématiques (6 galeries, onglets)
    chronologie/             Frise chronologique 2006–2046
    visite-guidee/           Visite guidée en 6 étapes
    futur-2046/              Pavillon prospectif
    a-propos/                À propos de CodeNuit
    exposition/[slug]/       Fiche détaillée d'une exposition (18 pages statiques)
  components/
    layout/                  Header, Footer
    museum/                  ExhibitCard, ExplorerGrid, HallTabs, TimelineExplorer, GuidedTour
    ui/                      Button, StatusBadge
  data/exhibits.ts           Modèle de données canonique (expositions, salles, parcours, chronologie)
  types/exhibit.ts           Types TypeScript du modèle
  lib/nav.ts                 Liens de navigation partagés

public/images/exhibits/      Visuels sous licence libre (voir CREDITS.md)
```

## Pages implémentées (8/8)

1. **Accueil** (`/`) — hero monumental, manifeste curatorial, pièces maîtresses, index des 6 salles, appel à la frise.
2. **Explorer** (`/explorer`) — recherche texte en direct, filtres par période et par thème, grille responsive, état vide.
3. **Salles thématiques** (`/salles`) — sélecteur à onglets entre les 6 galeries, bannière illustrée, grille d'expositions.
4. **Chronologie** (`/chronologie`) — frise 2006–2046 navigable au clavier (flèches gauche/droite), filtre par thème.
5. **Visite guidée** (`/visite-guidee`) — parcours en 6 étapes avec navigation précédent/suivant et indicateurs cliquables.
6. **Futur 2046** (`/futur-2046`) — 4 scénarios prospectifs, chacun avec son "ancrage actuel".
7. **À propos** (`/a-propos`) — présentation du projet CodeNuit et de la stack technique.
8. **Fiche d'exposition** (`/exposition/[slug]`) — 18 pages statiques générées, dont CRISPR-Cas9.

## Interactions fonctionnelles

- Recherche et filtrage en direct sur la page Explorer (texte + période + thèmes combinables).
- Navigation par onglets entre les 6 salles thématiques.
- Frise chronologique interactive avec navigation clavier et filtre thématique.
- Visite guidée avec stepper, boutons précédent/suivant désactivés aux bornes, indicateurs cliquables.
- Navigation desktop et mobile (menu repliable), état actif affiché (`aria-current`).
- Pages d'exposition reliées entre elles (expositions "en résonance").

## Modèle de données

Toutes les expositions (18) et salles (6) vivent dans `src/data/exhibits.ts`, avec une distinction stricte entre :

- `status: "verifiee"` — fait historique sourcé (2006–2026).
- `status: "prospective"` — scénario spéculatif pour 2046, toujours accompagné d'un champ `ancrage` qui relie l'hypothèse à la recherche actuelle.

## Images

Les visuels générés par Google Stitch nécessitent une session Google authentifiée et n'ont pas pu être téléchargés de façon autonome (voir `CREDITS.md` pour le détail). Ils ont été remplacés par des photographies réelles sous licence libre (NASA domaine public, Wikimedia Commons CC BY-SA), choisies pour leur proximité thématique avec chaque exposition, téléchargées et optimisées localement (redimensionnement à 1600px, compression JPEG). Licences et crédits complets dans [`CREDITS.md`](./CREDITS.md).

## Export Stitch original

L'export Stitch original est conservé intact, non modifié, à deux emplacements au-dessus de ce dossier :

- `../stitch_mus_e_des_r_ussites_de_l_humanit/` — export de travail
- `../stitch_export_BACKUP/` — copie de sauvegarde

Aucun fichier de cet export n'a été supprimé.

## Commandes

```bash
npm install       # installer les dépendances
npm run dev        # serveur de développement (http://localhost:3000)
npm run lint       # ESLint
npm run build      # build de production
npm run start      # servir le build de production
```

## Tests effectués

- `npx tsc --noEmit` — aucune erreur.
- `npm run lint` — aucune erreur, aucun avertissement.
- `npm run build` — build de production réussi (29 pages générées, dont 18 fiches d'exposition statiques).
- Serveur de développement démarré et chacune des 8 routes vérifiée (code HTTP 200, absence d'erreur serveur, présence des classes de thème dark/or).
- Toutes les images locales vérifiées (code HTTP 200).

**Limite de test connue** : cet environnement ne dispose d'aucun outil de navigateur automatisé (Playwright, extension Chrome ou contrôle d'écran) pour capturer des captures d'écran visuelles ou pour simuler des clics réels. Les interactions (filtres, onglets, frise, visite guidée) ont été vérifiées par lecture du code et par inspection du HTML servi, mais pas par un clic réel dans un navigateur piloté automatiquement. Une vérification visuelle manuelle dans un navigateur est recommandée avant la présentation finale.

## Déploiement sur Vercel (gratuit)

1. Créer un dépôt Git pour `musee-reussites/` (ou pousser ce dossier vers un dépôt existant).
2. Sur [vercel.com](https://vercel.com), importer le dépôt.
3. Vercel détecte automatiquement Next.js : aucune configuration supplémentaire n'est nécessaire.
4. Déployer — aucune variable d'environnement, aucune base de données, aucune carte bancaire requise.

## Limitations connues

- Les images sont des photographies documentaires réelles choisies pour leur proximité thématique, pas les visuels exacts générés par Stitch (impossibles à récupérer sans session authentifiée).
- Aucune vérification visuelle automatisée (captures d'écran de navigateur) n'a pu être effectuée dans cet environnement ; une relecture visuelle manuelle est recommandée.
- Le contenu scientifique est rédigé avec soin mais reste une synthèse pédagogique, non une publication académique sourcée au niveau d'un article scientifique.
