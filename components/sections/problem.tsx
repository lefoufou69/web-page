import { EyeOff, Smartphone, HelpCircle, MailX } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/primitives/section-title";
import { FadeUp } from "@/components/motion/fade-up";

const items = [
  {
    icon: EyeOff,
    title: "Pas de site, ou un site qui fait peur",
    body: "Sans présence en ligne crédible, le prospect passe son chemin et appelle un concurrent.",
  },
  {
    icon: Smartphone,
    title: "Illisible sur mobile",
    body: "80 % des visiteurs viennent de leur téléphone et abandonnent au premier zoom.",
  },
  {
    icon: HelpCircle,
    title: "Aucune information pour rassurer",
    body: "Zones d'intervention, garanties, tarifs : rien de clair pour aider à décider d'appeler.",
  },
  {
    icon: MailX,
    title: "Un formulaire qui ne convertit personne",
    body: "Trop long, mal placé, ou inexistant. Le visiteur repart sans laisser ses coordonnées.",
  },
];

export function Problem() {
  return (
    <section id="problem" className="py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionTitle
            eyebrow="Le constat"
            title="Ce que je vois chez 9 entreprises locales sur 10."
            description="Des métiers solides, un bouche-à-oreille qui fonctionne, mais une vitrine en ligne qui dessert au lieu de servir."
          />
        </FadeUp>

        <div className="mt-14 grid gap-4 md:mt-16 md:grid-cols-2">
          {items.map(({ icon: Icon, title, body }, i) => (
            <FadeUp key={title} delay={i * 0.08}>
              <div className="group h-full rounded-lg border border-border bg-surface/60 p-6 md:p-7">
                <div className="grid h-10 w-10 place-items-center rounded-md border border-border bg-white/[0.03] text-foreground">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-display text-lg tracking-tighter md:text-xl">
                  {title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {body}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
