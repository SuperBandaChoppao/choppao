import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  /** Logo customizado do tenant (sobrescreve o icone padrao) */
  tenantLogoUrl?: string | null;
  tenantName?: string;
  tagline?: string | null;
}

const dims = {
  sm: { box: "h-7 w-7", icon: 18, text: "text-sm", sub: "text-[9px]" },
  md: { box: "h-9 w-9", icon: 22, text: "text-base", sub: "text-[10px]" },
  lg: { box: "h-12 w-12", icon: 30, text: "text-xl", sub: "text-xs" },
  xl: { box: "h-16 w-16", icon: 40, text: "text-2xl", sub: "text-xs" },
};

export function BrandLogo({
  className,
  showText = true,
  size = "md",
  tenantLogoUrl,
  tenantName,
  tagline,
}: BrandLogoProps) {
  const d = dims[size];

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden rounded-lg",
          d.box,
          tenantLogoUrl
            ? "bg-card ring-1 ring-border/70"
            : "bg-primary text-primary-foreground shadow-[0_18px_42px_hsl(var(--brand)/0.16)] ring-1 ring-brand/30",
        )}
      >
        {tenantLogoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={tenantLogoUrl} alt={tenantName ?? "Logo"} className="h-full w-full object-cover" />
        ) : (
          <SunWMark size={d.icon} />
        )}
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-display font-semibold tracking-tight", d.text)}>
            {tenantName ?? (
              <>
                Super Banda <span className="text-brand">Choppao</span>
              </>
            )}
          </span>
          <span className={cn("mt-1 font-medium uppercase tracking-[0.2em] text-muted-foreground", d.sub)}>
            {tenantName ? (tagline?.trim() || "CRM") : "CRM"}
          </span>
        </div>
      )}
    </div>
  );
}

function SunWMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="sb-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(var(--brand))" />
          <stop offset="100%" stopColor="hsl(var(--brand))" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <path d="M6 25V7h9.5c4 0 6.4 2 6.4 5.1 0 2-.9 3.4-2.7 4.2 2.2.8 3.5 2.4 3.5 4.6 0 3.1-2.5 4.1-6.8 4.1H6Zm5.4-10.7h3.4c1.2 0 1.8-.6 1.8-1.6 0-1-.7-1.6-1.9-1.6h-3.3v3.2Zm0 7.4h3.8c1.3 0 2-.6 2-1.7s-.7-1.7-2.1-1.7h-3.7v3.4Z" fill="currentColor" />
      <path d="M24.1 25V7h4.6v18h-4.6Z" fill="url(#sb-grad)" />
      <path d="M26.9 15.1h4v4h-4v-4Z" fill="hsl(var(--aqua))" />
    </svg>
  );
}
