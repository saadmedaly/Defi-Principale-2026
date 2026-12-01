export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "/", label: "Accueil" },
  { href: "/explorer", label: "Explorer" },
  { href: "/salles", label: "Salles" },
  { href: "/chronologie", label: "Chronologie" },
  { href: "/visite-guidee", label: "Visite guidée" },
  { href: "/futur-2046", label: "Futur 2046" },
  { href: "/a-propos", label: "À propos" },
];
