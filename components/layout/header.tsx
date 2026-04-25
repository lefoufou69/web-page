import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { StatusDot } from "@/components/primitives/status-dot";

const NAV_ITEMS = [
  { href: "#work", label: "Aperçus" },
  { href: "#difference", label: "Différence" },
  { href: "#offer", label: "Offre" },
  { href: "#process", label: "Déroulé" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-[15px] tracking-tighter"
        >
          <span aria-hidden className="text-accent">
            ◇
          </span>
          <span>Studio</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <StatusDot
            label="Disponible pour 2 projets en mars"
            className="hidden lg:inline-flex"
          />
          <StatusDot className="lg:hidden" />
          <Button variant="secondary" size="sm">
            Discuter
          </Button>
        </div>
      </Container>
    </header>
  );
}
