import { site } from "../content/site";

type LogoProps = {
  light?: boolean;
};

export function Logo({ light = false }: LogoProps) {
  if (light) {
    return (
      <img
        src="/images/afrifemfirst-logo.png"
        alt=""
        width={256}
        height={256}
        className="block h-28 w-28 rounded-xl bg-canvas p-2"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src="/images/afrifemfirst-emblem.png"
        alt=""
        width={384}
        height={424}
        className="h-12 w-auto shrink-0 sm:h-14"
      />
      <span className="font-display text-[1.65rem] leading-none tracking-[-0.055em] text-ink">
        {site.name}
      </span>
    </span>
  );
}
