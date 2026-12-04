import { FlowerMark } from "./FlowerMark";

const items = [
  "Period dignity",
  "Safe motherhood",
  "Feminist futures",
  "Nigeria → Africa",
  "A pad. A safe birth. A girl who knows her worth.",
];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-hairline bg-soft py-3.5">
      <div className="marquee-track items-center">
        {[0, 1].map((set) => (
          <div
            key={set}
            className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
            aria-hidden={set === 1}
          >
            {items.map((item) => (
              <span
                key={`${set}-${item}`}
                className="flex shrink-0 items-center gap-8 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted sm:gap-12"
              >
                {item}
                <FlowerMark className="h-2.5 w-2.5 text-coral/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
