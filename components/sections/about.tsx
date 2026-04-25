import { Container } from "@/components/ui/container";
import { FadeUp } from "@/components/motion/fade-up";

const stats = [
  { value: "10 ans", label: "Design produit + dev front" },
  { value: "7 jours", label: "Du brief à la mise en ligne" },
  { value: "1", label: "Interlocuteur, pas une équipe" },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <FadeUp>
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
                À propos
              </span>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-3 max-w-[20ch] font-display text-3xl leading-[1.05] tracking-tightest sm:text-4xl md:text-[44px]">
                Le studio derrière le site.
              </h2>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted md:text-[18px]">
                Je suis Mathieu, freelance basé à Lyon. Dix ans de design
                produit, cinq de développement front. Je préfère travailler
                avec une poignée d'artisans par an plutôt que dix projets
                gérés à moitié — pour que chaque site reflète vraiment le
                sérieux du métier qu'il représente.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-5">
            {stats.map((s, i) => (
              <FadeUp key={s.label} delay={0.16 + i * 0.08}>
                <div className="flex h-full flex-col rounded-lg border border-border bg-surface/60 p-5 md:p-6">
                  <span className="font-display text-2xl tracking-tighter md:text-3xl">
                    {s.value}
                  </span>
                  <span className="mt-3 text-[13px] leading-snug text-muted">
                    {s.label}
                  </span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
