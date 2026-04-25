"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/primitives/section-title";
import { FadeUp } from "@/components/motion/fade-up";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Combien de temps avant la mise en ligne ?",
    a: "Sept jours après le brief, dans la grande majorité des cas. Une maquette en 48h, vous validez, je développe la semaine suivante. Si votre métier impose des intégrations spécifiques (prise de RDV, paiement…), on en parle dès le brief.",
  },
  {
    q: "À qui appartient le site ?",
    a: "Vous. Le code, le contenu, le nom de domaine — tout est à votre nom. Si un jour vous voulez partir ailleurs, vous récupérez l'ensemble sans frais.",
  },
  {
    q: "Est-ce que je peux modifier le site moi-même ?",
    a: "Vous n'avez pas besoin. Les modifications sont incluses chaque mois : vous m'écrivez ce que vous voulez changer, je le fais sous 48h. C'est plus rapide qu'un CMS et vous ne cassez rien par accident.",
  },
  {
    q: "Que se passe-t-il après les 12 mois ?",
    a: "Vous décidez : on continue mois par mois aux mêmes conditions, vous résiliez sans frais, ou on renégocie le format selon vos besoins. Pas d'engagement renouvelé tacitement.",
  },
  {
    q: "Travaillez-vous partout en France ?",
    a: "Oui. Je suis basé à Lyon mais 100 % du travail se fait à distance, avec un appel vidéo au début et après chaque étape. Je travaille avec des artisans à Marseille, Lille, Brest comme à Saint-Étienne.",
  },
  {
    q: "Et si je n'aime pas la première maquette ?",
    a: "On itère. Le forfait inclut deux tours de retours sur la maquette avant développement. Et puisque la maquette arrive en 48h, on perd peu de temps si la direction n'est pas la bonne.",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <FadeUp delay={index * 0.06}>
      <div className="border-b border-border">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-foreground md:py-6"
        >
          <span className="font-display text-lg tracking-tighter md:text-xl">
            {q}
          </span>
          <span
            className={cn(
              "grid h-7 w-7 shrink-0 place-items-center rounded-md border border-border bg-white/[0.02] text-muted transition-all duration-300",
              open && "rotate-45 border-border-strong text-foreground",
            )}
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease }}
              className="overflow-hidden"
            >
              <p className="pb-5 pr-12 text-[15px] leading-relaxed text-muted md:pb-6 md:pr-16">
                {a}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </FadeUp>
  );
}

export function Faq() {
  return (
    <section id="faq" className="py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionTitle
            eyebrow="Questions fréquentes"
            title="Ce que vous vous demandez probablement."
            description="Si une question manque, écrivez-moi : je l'ajoute ici quand je la vois revenir."
          />
        </FadeUp>

        <div className="mx-auto mt-12 max-w-3xl border-t border-border md:mt-14">
          {faqs.map((item, i) => (
            <FaqItem key={item.q} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
