type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className = "" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g fill="currentColor">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation) => (
          <ellipse
            key={rotation}
            cx="16"
            cy="6.7"
            rx="2.35"
            ry="5.6"
            transform={`rotate(${rotation} 16 16)`}
          />
        ))}
      </g>
      <circle cx="16" cy="16" r="3.15" fill="var(--color-canvas)" />
    </svg>
  );
}

type LogoProps = {
  light?: boolean;
  className?: string;
};

export function Logo({ light = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark
        className={`h-7 w-7 shrink-0 ${light ? "text-coral" : "text-coral-deep"}`}
      />
      <span
        className={`font-display text-[1.65rem] leading-none tracking-[-0.055em] ${
          light ? "text-canvas" : "text-ink"
        }`}
      >
        bloomher<span className="text-coral">.</span>
      </span>
    </span>
  );
}
