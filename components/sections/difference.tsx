import {
  Target,
  Smartphone,
  Rocket,
  Wrench,
  MessageCircle,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/primitives/section-title";
import { FadeUp } from "@/components/motion/fade-up";

interface Feature {
  icon: LucideIcon;
  title: string;
  body: string;
}

const features: Feature[] = [
  {
    icon: Target,
    title: "Design pensé pour convertir",
    body: "Chaque écran a un objectif : faire passer à l'action, pas juste « faire joli ».",
  },
  {
    icon: Smartphone,
    title: "Mobile-first, vraiment",
    body: "Conçu d'abord pour les pouces et les écrans étroits. Le desktop suit, jamais l'inverse.",
  },
  {
    icon: Rocket,
    title: "Mise en ligne en 7 jours",
    body: "Un cadre clair, des décisions rapides. Vous êtes en ligne avant la fin de la semaine suivante.",
  },
  {
    icon: Wrench,
    title: "Maintenance incluse",
    body: "Mises à jour, sécurité, ajustements de contenu. Vous ne pensez plus à votre site.",
  },
  {
    icon: MessageCircle,
    title: "Un seul interlocuteur",
    body: "Pas de chef de projet, pas de ticket support. Vous m'écrivez, je réponds.",
  },
  {
    icon: Gauge,
    title: "Code propre, performances réelles",
    body: "Pages qui chargent en moins d'une seconde, accessibles, indexées proprement.",
  },
];

export function Difference() {
  return (
    <section id="difference" className="py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionTitle
            eyebrow="Ce qui change"
            title="Six raisons de me confier votre site."
            description="Pas une promesse marketing : la liste de ce que je fais différemment d'un freelance générique ou d'une agence."
          />
        </FadeUp>

        <div className="mt-14 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, body }, i) => (
            <FadeUp key={title} delay={(i % 3) * 0.08}>
              <div className="group relative h-full rounded-lg border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface md:p-7">
                <div className="grid h-10 w-10 place-items-center rounded-md border border-border bg-white/[0.03] text-foreground transition-colors duration-300 group-hover:border-border-strong group-hover:text-accent">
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
