import { ArrowUpRight, Hammer, Wrench, Car } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/primitives/section-title";
import { FadeUp } from "@/components/motion/fade-up";
import { cn } from "@/lib/utils";

interface Concept {
  sector: string;
  name: string;
  description: string;
  icon: LucideIcon;
  /** Tailwind gradient classes for the visual */
  gradient: string;
  /** Accent ring color shown behind the icon */
  accent: string;
}

const concepts: Concept[] = [
  {
    sector: "Couverture",
    name: "Toits & Co",
    description: "Un site qui rassure : photos de chantiers, garanties, devis en 24h.",
    icon: Hammer,
    gradient:
      "bg-[radial-gradient(circle_at_30%_30%,rgba(59,91,253,0.30),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(99,102,241,0.18),transparent_55%),linear-gradient(160deg,#0F1726,#0A0A0B)]",
    accent: "text-blue-300",
  },
  {
    sector: "Plomberie",
    name: "AquaPlomb",
    description: "Présence rapide, urgence visible, devis clair. Conçu pour appeler.",
    icon: Wrench,
    gradient:
      "bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.24),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(59,91,253,0.20),transparent_55%),linear-gradient(160deg,#081820,#0A0A0B)]",
    accent: "text-cyan-300",
  },
  {
    sector: "Mécanique",
    name: "Garage Lévêque",
    description: "Prise de RDV simple, prestations lisibles, avis clients mis en avant.",
    icon: Car,
    gradient:
      "bg-[radial-gradient(circle_at_30%_30%,rgba(245,158,11,0.22),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(239,68,68,0.16),transparent_55%),linear-gradient(160deg,#1A1206,#0A0A0B)]",
    accent: "text-amber-300",
  },
];

export function Work() {
  return (
    <section id="work" className="py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionTitle
            eyebrow="Aperçus"
            title="Trois concepts, trois métiers."
            description="Aucune commande encore livrée pour l'instant — voici à quoi je veux que ressemble un site quand on me le confie. Concepts assumés, pas de fausse vitrine."
          />
        </FadeUp>

        <div className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {concepts.map((c, i) => {
            const Icon = c.icon;
            return (
              <FadeUp key={c.name} delay={(i % 3) * 0.08}>
                <a
                  href="#contact"
                  className="group block h-full overflow-hidden rounded-lg border border-border bg-surface/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
                >
                  {/* Visual */}
                  <div
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden border-b border-border",
                      c.gradient,
                    )}
                  >
                    {/* Subtle dot grid overlay */}
                    <div
                      aria-hidden
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                      }}
                    />
                    <div className="absolute inset-0 flex flex-col items-start justify-end p-6">
                      <div
                        className={cn(
                          "grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.04] backdrop-blur-sm",
                          c.accent,
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                      <span className="mt-4 font-display text-2xl tracking-tighter text-foreground">
                        {c.sector}
                      </span>
                    </div>
                    {/* Concept badge */}
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-2.5 py-1 text-[11px] font-medium text-muted backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-faint" />
                      Concept
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-lg tracking-tighter md:text-xl">
                        {c.name}
                      </h3>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted transition-colors duration-300 group-hover:border-border-strong group-hover:text-foreground">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">
                      {c.description}
                    </p>
                    <span className="mt-4 inline-flex text-sm text-subtle transition-colors duration-300 group-hover:text-accent">
                      Voir le concept →
                    </span>
                  </div>
                </a>
              </FadeUp>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
