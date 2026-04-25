import { cn } from "@/lib/utils";

export function DotGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10",
        className,
      )}
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 55% at 50% 0%, black 35%, transparent 78%)",
        maskImage:
          "radial-gradient(ellipse 70% 55% at 50% 0%, black 35%, transparent 78%)",
      }}
    />
  );
}
