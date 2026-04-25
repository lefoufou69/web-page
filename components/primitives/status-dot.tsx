import { cn } from "@/lib/utils";

type Tone = "success" | "accent";
type Size = "sm" | "md";

interface StatusDotProps {
  tone?: Tone;
  size?: Size;
  label?: string;
  className?: string;
}

const dotColor: Record<Tone, string> = {
  success: "bg-success",
  accent: "bg-accent",
};

const dotPulse: Record<Tone, string> = {
  success: "animate-pulse-dot",
  accent: "animate-pulse-dot-accent",
};

const dotSize: Record<Size, string> = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
};

export function StatusDot({
  tone = "success",
  size = "md",
  label,
  className,
}: StatusDotProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-sm text-muted",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block rounded-full",
          dotColor[tone],
          dotPulse[tone],
          dotSize[size],
        )}
      />
      {label ? <span>{label}</span> : null}
    </span>
  );
}
