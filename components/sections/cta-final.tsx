import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { StatusDot } from "@/components/primitives/status-dot";
import { FadeUp } from "@/components/motion/fade-up";

export function CtaFinal() {
  return (
    <section className="relative isolate overflow-hidden py-28 md:py-36">
      {/* Background : subtle dot grid + accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 70% at 50% 50%, black 30%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse 60% 70% at 50% 50%, black 30%, transparent 78%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <FadeUp>
            <StatusDot label="Disponible pour 2 projets en mars" />
          </FadeUp>

          <FadeUp delay={0.08}>
            <h2 className="mt-6 max-w-[20ch] font-display text-4xl leading-[1.05] tracking-tightest sm:text-5xl md:text-6xl">
              Et si on en parlait quinze minutes ?
            </h2>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted md:text-[18px]">
              Un appel sans engagement. J'évalue votre situation, je vous
              dis franchement si je peux vous aider — et combien ça vous
              coûterait.
            </p>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary" size="lg">
                Réserver un appel
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="lg">
                Écrire un email
              </Button>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
