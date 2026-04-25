"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { StatusDot } from "@/components/primitives/status-dot";
import { DotGrid } from "@/components/primitives/dot-grid";
import { BrowserMockup } from "@/components/primitives/browser-mockup";

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-28 md:pt-32 md:pb-36">
      <DotGrid />

      <Container className="relative">
        <motion.div {...fadeUp(0)}>
          <StatusDot label="Nouveaux projets · mars 2026" />
        </motion.div>

        <motion.h1
          {...fadeUp(0.05)}
          className="mt-6 max-w-[18ch] font-display text-[44px] leading-[1.02] tracking-tightest sm:text-6xl md:text-[72px]"
        >
          Des sites web qui
          <br />
          donnent envie
          <br />
          de vous appeler.
        </motion.h1>

        <motion.p
          {...fadeUp(0.1)}
          className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted md:text-[18px]"
        >
          Je conçois des sites clairs, rapides et crédibles pour les
          entreprises locales qui veulent enfin une présence en ligne à la
          hauteur de leur travail.
        </motion.p>

        <motion.div
          {...fadeUp(0.15)}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Button variant="primary" size="lg">
            Voir une maquette en 48h
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="lg">
            Voir mes réalisations
          </Button>
        </motion.div>

        <motion.div
          {...fadeUp(0.25)}
          className="relative mt-20 md:mt-24"
        >
          <BrowserMockup />
        </motion.div>
      </Container>
    </section>
  );
}
