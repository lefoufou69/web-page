import Link from "next/link";
import { Container } from "@/components/ui/container";
import { StatusDot } from "@/components/primitives/status-dot";

const COLUMNS = [
  {
    title: "Site",
    links: [
      { href: "#work", label: "Aperçus" },
      { href: "#difference", label: "Différence" },
      { href: "#offer", label: "Offre" },
      { href: "#process", label: "Déroulé" },
    ],
  },
  {
    title: "Plus",
    links: [
      { href: "#about", label: "À propos" },
      { href: "#faq", label: "FAQ" },
      { href: "#contact", label: "Contact" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/confidentialite", label: "Confidentialité" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-background">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 font-display text-base tracking-tighter"
            >
              <span aria-hidden className="text-accent">
                ◇
              </span>
              <span>Studio</span>
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
              Sites clairs, rapides et crédibles pour les artisans, garages
              et petites structures de services.
            </p>
            <StatusDot
              label="Disponible pour 2 projets en mars"
              className="mt-6"
            />
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-sm text-subtle md:flex-row md:items-center">
          <span>© {year} Studio. Tous droits réservés.</span>
          <span>Conçu et développé à Lyon, à la main.</span>
        </div>
      </Container>
    </footer>
  );
}
