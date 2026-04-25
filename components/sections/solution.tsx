"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/components/motion/fade-up";
import { BrowserMockup } from "@/components/primitives/browser-mockup";
import { MobileMockup } from "@/components/primitives/mobile-mockup";

const ease = [0.16, 1, 0.3, 1] as const;

export function Solution() {
  return (
    <section
      id="solution"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-14 lg:gap-20">
          {/* Texte */}
          <div>
            <FadeUp delay={0}>
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
                Ce que je fais
              </span>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-3 max-w-[18ch] font-display text-3xl leading-[1.05] tracking-tightest sm:text-4xl md:text-[44px]">
                Un site clair, rapide,
                <br />
                pensé pour faire sonner
                <br />
                votre téléphone.
              </h2>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted md:text-[18px]">
                Je conçois et développe votre site, du brief à la mise en
                ligne. Pas de jargon, pas de devis interminable. En sept
                jours, vous avez un site qui répond aux vraies questions de
                vos clients — et qui s'adapte naturellement à un téléphone
                comme à un grand écran.
              </p>
            </FadeUp>
          </div>

          {/* Visuel : desktop + mobile en composition */}
          <FadeUp delay={0.24}>
            <div className="relative mx-auto w-full max-w-[560px]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.32, ease }}
                className="md:pr-16 lg:pr-24"
              >
                <BrowserMockup />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.4, ease }}
                className="absolute -bottom-8 right-0 sm:-bottom-10 md:-bottom-6 md:right-2"
              >
                <MobileMockup />
              </motion.div>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
