import { Phone, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusDot } from "@/components/primitives/status-dot";

export function MobileMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-[200px] sm:w-[220px] md:w-[240px]",
        "rounded-[36px] border border-border-strong bg-surface-elevated p-2 shadow-glow-lg",
        className,
      )}
    >
      {/* Notch */}
      <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-background" />

      {/* Screen */}
      <div className="relative overflow-hidden rounded-[28px] border border-border bg-gradient-to-b from-[#0E0E12] to-[#0A0A0B]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[9px] text-subtle">
          <span>9:41</span>
          <span>•••</span>
        </div>

        {/* Content */}
        <div className="px-4 pb-5">
          <div className="flex items-center gap-1.5">
            <div className="grid h-5 w-5 place-items-center rounded bg-accent/15 text-[8px] font-bold text-accent">
              A
            </div>
            <span className="text-[10px] font-semibold tracking-tight">
              AquaPlomb
            </span>
          </div>

          <StatusDot
            size="sm"
            label="Disponible"
            className="mt-3 text-[9px]"
          />

          <h4 className="mt-2 font-display text-[15px] leading-[1.05] tracking-tighter">
            Plombier
            <br />
            24/7 à Lyon.
          </h4>

          <p className="mt-2 text-[8px] leading-relaxed text-muted">
            Dépannage, rénovation, chauffage. Devis clair sous 24h.
          </p>

          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center gap-1 rounded-md bg-accent px-2 py-2 text-[9px] font-medium text-white"
          >
            <Phone className="h-2.5 w-2.5" />
            Appeler
          </button>
          <button
            type="button"
            className="mt-1.5 w-full rounded-md border border-border bg-white/[0.02] px-2 py-2 text-[9px] text-foreground"
          >
            Demander un devis
          </button>

          <div className="mt-4 rounded-md border border-border bg-white/[0.02] p-2.5">
            <div className="flex items-center gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-2 w-2 fill-current" />
              ))}
            </div>
            <p className="mt-1 text-[8px] leading-snug text-muted">
              « Intervenu en 40 min un dimanche soir. Travail propre. »
            </p>
            <p className="mt-1 text-[7px] text-subtle">M. Bernard, Villeurbanne</p>
          </div>
        </div>
      </div>
    </div>
  );
}
