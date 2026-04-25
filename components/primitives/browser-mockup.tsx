import { Wrench, Flame, Hammer, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusDot } from "@/components/primitives/status-dot";

export function BrowserMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative", className)}
      style={{
        perspective: "1600px",
      }}
    >
      <div
        className="relative overflow-hidden rounded-xl border border-border bg-surface shadow-glow-lg"
        style={{
          transform: "rotateX(6deg) rotateY(-3deg)",
          transformOrigin: "50% 0%",
        }}
      >
        {/* Glass top sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-border bg-white/[0.02] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="mx-auto flex max-w-[280px] items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3 py-1 text-[11px] text-subtle">
            <span className="h-1 w-1 rounded-full bg-success" />
            aquaplomb-pro.fr
          </div>
          <div className="w-[60px]" />
        </div>

        {/* Page content */}
        <div className="relative bg-gradient-to-b from-[#0E0E12] to-[#0A0A0B] px-6 py-7 sm:px-10 sm:py-10">
          {/* Mini header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="grid h-6 w-6 place-items-center rounded-md bg-accent/15 text-[10px] font-bold text-accent">
                A
              </div>
              <span className="text-[12px] font-semibold tracking-tight text-foreground">
                AquaPlomb
              </span>
            </div>
            <div className="hidden items-center gap-4 text-[10px] text-muted sm:flex">
              <span>Services</span>
              <span>Urgence</span>
              <span>Tarifs</span>
              <span className="rounded-md bg-accent px-2 py-1 text-white">
                Devis
              </span>
            </div>
          </div>

          {/* Mini hero */}
          <div className="mt-7 sm:mt-10">
            <StatusDot
              size="sm"
              label="Intervention sous 1h sur Lyon"
              className="text-[10px]"
            />
            <h3 className="mt-3 max-w-[420px] font-display text-[22px] leading-[1.1] tracking-tighter text-foreground sm:text-[28px]">
              Plombier disponible
              <br />
              24/7 à Lyon.
            </h3>
            <p className="mt-3 max-w-[340px] text-[11px] leading-relaxed text-muted sm:text-[12px]">
              Dépannage, rénovation, chauffage. Devis clair en moins de 24h,
              intervention rapide.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="inline-flex h-7 items-center gap-1.5 rounded-md bg-accent px-3 text-[11px] font-medium text-white">
                <Phone className="h-3 w-3" />
                Appeler maintenant
              </span>
              <span className="inline-flex h-7 items-center rounded-md border border-border bg-white/[0.02] px-3 text-[11px] text-foreground">
                Demander un devis
              </span>
            </div>
          </div>

          {/* Service cards */}
          <div className="mt-7 grid grid-cols-3 gap-2 sm:mt-9 sm:gap-3">
            {[
              { icon: Wrench, label: "Dépannage" },
              { icon: Hammer, label: "Rénovation" },
              { icon: Flame, label: "Chauffage" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="rounded-md border border-border bg-white/[0.02] p-2.5 sm:p-3"
              >
                <Icon className="h-3.5 w-3.5 text-accent" />
                <div className="mt-2 text-[10px] font-medium text-foreground sm:text-[11px]">
                  {label}
                </div>
                <div className="mt-0.5 text-[9px] leading-tight text-subtle sm:text-[10px]">
                  Pose, réparation, entretien.
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Soft glow under the mockup */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-10 -bottom-10 h-24 rounded-full bg-accent/15 blur-3xl"
      />
    </div>
  );
}
