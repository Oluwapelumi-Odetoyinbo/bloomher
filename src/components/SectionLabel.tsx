type SectionLabelProps = {
  children: string;
  light?: boolean;
  className?: string;
};

export function SectionLabel({
  children,
  light = false,
  className = "",
}: SectionLabelProps) {
  return (
    <p
      className={`eyebrow flex items-center gap-2.5 ${
        light ? "text-coral" : "text-coral-deep"
      } ${className}`}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </p>
  );
}
