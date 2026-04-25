import { Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/primitives/section-title";
import { FadeUp } from "@/components/motion/fade-up";
import { Button } from "@/components/ui/button";
import { StatusDot } from "@/components/primitives/status-dot";

const inclusions = [
  "Création du site sur-mesure",
  "Hébergement et nom de domaine gérés",
  "Modifications incluses chaque mois",
  "Maintenance et mises à jour",
  "Un interlocuteur, pas de ticket support",
];

export function Offer() {
  return (
    <section id="offer" className="py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionTitle
            eyebrow="Comment ça marche"
            title="Une offre. Tout est dedans."
            description="Pas de palier, pas d'option cachée. Vous payez votre site et son suivi, sur un format prévisible."
          />
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="relative mt-14 overflow-hidden rounded-2xl border border-border bg-surface md:mt-16">
            {/* Subtle inner glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 100% 0%, rgba(59,91,253,0.12), transparent 60%)",
              }}
            />

            <div className="relative grid gap-10 p-8 md:grid-cols-[1.4fr_1fr] md:p-12 lg:gap-16 lg:p-14">
              {/* Inclusions */}
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
                  Formule unique
                </span>
                <h3 className="mt-3 font-display text-2xl leading-[1.1] tracking-tighter md:text-3xl">
                  Site, hébergement, suivi mensuel.
                </h3>
                <ul className="mt-7 space-y-3.5">
                  {inclusions.map((item, i) => (
                    <FadeUp key={item} delay={0.16 + i * 0.08}>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-border bg-accent-soft text-accent">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                        <span className="text-[15px] leading-relaxed text-foreground">
                          {item}
                        </span>
                      </li>
                    </FadeUp>
                  ))}
                </ul>
              </div>

              {/* Price + CTA */}
              <div className="flex flex-col justify-between gap-8 md:border-l md:border-border md:pl-10 lg:pl-14">
                <div>
                  <span className="text-sm text-muted">À partir de</span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-5xl tracking-tightest md:text-6xl">
                      49€
                    </span>
                    <span className="text-muted">/ mois</span>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">
                    Engagement 12 mois, puis libre. Frais de mise en route
                    annoncés clairement après le brief.
                  </p>
                </div>

                <div className="space-y-3">
                  <Button variant="primary" size="lg" className="w-full">
                    Réserver un appel de 15 min
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <StatusDot
                    label="Réponse sous 24h ouvrées"
                    className="justify-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
