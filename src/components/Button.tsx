import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "dark"
  | "on-dark"
  | "coral"
  | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-coral-deep text-white hover:bg-coral-ink border border-coral-deep hover:border-coral-ink",
  secondary:
    "bg-canvas text-ink border border-hairline hover:bg-soft hover:border-cream-strong",
  dark: "bg-dark text-canvas border border-dark hover:bg-dark-elevated",
  "on-dark":
    "bg-white/5 text-canvas border border-white/15 hover:bg-white/10 hover:border-white/25",
  coral:
    "bg-coral text-white border border-coral hover:bg-coral-deep hover:border-coral-deep",
  ghost:
    "bg-transparent text-ink border border-transparent hover:bg-soft",
};

const sizes = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-[-0.01em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  external?: boolean;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  onClick,
  external = false,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-[-0.01em] transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}
