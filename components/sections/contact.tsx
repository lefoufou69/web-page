import { Calendar, Mail, ArrowUpRight, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/primitives/section-title";
import { FadeUp } from "@/components/motion/fade-up";

const methods = [
  {
    icon: Calendar,
    label: "Réserver un appel",
    description: "Quinze minutes, calendrier en ligne. Sans engagement.",
    cta: "Voir mes créneaux",
    href: "https://cal.com",
  },
  {
    icon: Mail,
    label: "Écrire un email",
    description: "Décrivez votre projet, je réponds sous 24h ouvrées.",
    cta: "hello@studio.fr",
    href: "mailto:hello@studio.fr",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionTitle
            eyebrow="Contact"
            title="Comment me joindre."
            description="Pas de formulaire générique, pas de chatbot. Le canal le plus court possible vers une vraie conversation."
            align="center"
          />
        </FadeUp>

        <div className="mx-auto mt-14 grid max-w-3xl gap-4 md:mt-16 md:grid-cols-2">
          {methods.map((m, i) => {
            const Icon = m.icon;
            return (
              <FadeUp key={m.label} delay={i * 0.08}>
                <a
                  href={m.href}
                  className="group flex h-full flex-col rounded-lg border border-border bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-11 w-11 place-items-center rounded-md border border-border bg-white/[0.03] text-foreground transition-colors duration-300 group-hover:text-accent">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-subtle transition-colors duration-300 group-hover:text-foreground" />
                  </div>
                  <h3 className="mt-6 font-display text-xl tracking-tighter">
                    {m.label}
                  </h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">
                    {m.description}
                  </p>
                  <span className="mt-5 inline-flex text-sm text-foreground transition-colors duration-300 group-hover:text-accent">
                    {m.cta} →
                  </span>
                </a>
              </FadeUp>
            );
          })}
        </div>

        <FadeUp delay={0.24}>
          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
              Lyon · partout en France
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.8} />
              Réponse sous 24h ouvrées
            </span>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
