"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/primitives/section-title";
import { FadeUp } from "@/components/motion/fade-up";

const steps = [
  {
    num: "01",
    title: "Brief",
    body: "Un appel de 15 minutes. On parle de votre métier, vos clients, vos zones, vos objectifs concrets.",
  },
  {
    num: "02",
    title: "Maquette en 48h",
    body: "Vous validez la direction visuelle et la structure du contenu avant qu'on développe quoi que ce soit.",
  },
  {
    num: "03",
    title: "Développement",
    body: "Code propre, mobile-first, performances réelles. Mise en ligne sur votre nom de domaine.",
  },
  {
    num: "04",
    title: "Suivi mensuel",
    body: "Modifications incluses, maintenance, accompagnement. Vous n'y pensez plus, je m'en occupe.",
  },
];

export function Process() {
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: desktopProgress } = useScroll({
    target: desktopRef,
    offset: ["start 75%", "end 30%"],
  });
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileRef,
    offset: ["start 80%", "end 30%"],
  });

  const desktopScaleX = useTransform(desktopProgress, [0, 1], [0, 1]);
  const mobileScaleY = useTransform(mobileProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionTitle
            eyebrow="Le déroulé"
            title="Quatre étapes, sept jours."
            description="Un cadre clair, sans surprise. Vous voyez où on en est à chaque instant."
          />
        </FadeUp>

        {/* Desktop : horizontal */}
        <div ref={desktopRef} className="relative mt-16 hidden md:block">
          {/* Track */}
          <div className="absolute left-0 right-0 top-[34px] h-px bg-border" />
          {/* Animated progress line */}
          <motion.div
            aria-hidden
            style={{ scaleX: desktopScaleX, originX: 0 }}
            className="absolute left-0 right-0 top-[34px] h-px bg-gradient-to-r from-accent via-accent/70 to-transparent"
          />

          <div className="grid grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <FadeUp key={s.num} delay={i * 0.08}>
                <div className="relative">
                  {/* Dot on the line */}
                  <div className="absolute left-0 top-[34px] -translate-y-1/2">
                    <div className="h-2.5 w-2.5 rounded-full bg-background ring-1 ring-border" />
                  </div>
                  <div className="absolute left-[3px] top-[34px] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent" />

                  <div className="pl-7">
                    <span className="font-display text-[68px] leading-none tracking-tightest text-subtle">
                      {s.num}
                    </span>
                    <h3 className="mt-6 font-display text-xl tracking-tighter">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">
                      {s.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Mobile : vertical */}
        <div ref={mobileRef} className="relative mt-12 md:hidden">
          {/* Track */}
          <div className="absolute bottom-2 left-3 top-2 w-px bg-border" />
          {/* Animated progress line */}
          <motion.div
            aria-hidden
            style={{ scaleY: mobileScaleY, originY: 0 }}
            className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-accent via-accent/70 to-transparent"
          />

          <div className="space-y-10">
            {steps.map((s, i) => (
              <FadeUp key={s.num} delay={i * 0.08}>
                <div className="relative pl-12">
                  {/* Dot */}
                  <div className="absolute left-3 top-2 -translate-x-1/2">
                    <div className="h-3 w-3 rounded-full bg-background ring-1 ring-border" />
                  </div>
                  <div className="absolute left-3 top-2 h-1.5 w-1.5 -translate-x-1/2 translate-y-[3px] rounded-full bg-accent" />

                  <span className="font-display text-5xl leading-none tracking-tightest text-subtle">
                    {s.num}
                  </span>
                  <h3 className="mt-4 font-display text-xl tracking-tighter">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {s.body}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
