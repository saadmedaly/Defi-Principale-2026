import type { Metadata } from "next";
import { Crimson_Pro, Lato, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteTitle = "Musée des Réussites de l'Humanité · 2006–2046";
const siteDescription =
  "Un musée numérique immersif présentant les réussites vérifiées de l'humanité entre 2006 et 2026, et des scénarios prospectifs crédibles pour 2046. Projet CodeNuit — La Nuit de l'Info 2026.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s · Musée des Réussites de l'Humanité",
  },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`dark ${crimsonPro.variable} ${lato.variable} ${sourceCodePro.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body selection:bg-accent selection:text-dark-on-primary">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
