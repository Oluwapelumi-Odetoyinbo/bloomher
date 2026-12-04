import {
  ArrowUpRight,
  Check,
  Droplets,
  Flower2,
  HeartPulse,
} from "lucide-react";
import { site, type Program } from "../content/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

function ProgramIcon({
  icon,
  className = "",
}: {
  icon: Program["icon"];
  className?: string;
}) {
  const props = {
    size: 28,
    strokeWidth: 1.45,
    className,
    "aria-hidden": true,
  } as const;

  if (icon === "period") return <Droplets {...props} />;
  if (icon === "mother") return <HeartPulse {...props} />;
  return <Flower2 {...props} />;
}

export function Programs() {
  return (
    <section
      id="programs"
      className="scroll-mt-20 border-y border-hairline bg-soft py-24 lg:py-32"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionLabel>What we do</SectionLabel>
            <h2 className="display mt-6 max-w-[12ch] text-[clamp(2.8rem,4.7vw,4.7rem)] text-ink">
              Three doors. One future.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-md text-[0.9375rem] leading-[1.75] text-body">
              We work at the intersection of three issues that are usually
              treated separately. A girl's period, a mother's birth, and a
              girl's sense of self are not separate problems. They are one
              continuum of care.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {site.programs.map((program, index) => {
            const isDark = program.tone === "dark";
            const isSand = program.tone === "sand";

            return (
              <Reveal
                key={program.id}
                delay={index * 90}
                className={`group flex h-full flex-col rounded-xl border p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                  isDark
                    ? "border-dark bg-dark text-canvas"
                    : isSand
                      ? "border-hairline bg-sand text-ink"
                      : "border-hairline bg-canvas text-ink"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`font-mono text-[0.625rem] tracking-[0.16em] ${
                      isDark ? "text-canvas/40" : "text-muted-soft"
                    }`}
                  >
                    {program.number}
                  </span>
                  <ProgramIcon
                    icon={program.icon}
                    className={isDark ? "text-coral" : "text-coral-deep"}
                  />
                </div>

                <h3 className="display mt-8 text-[2.25rem] leading-[1.02]">
                  {program.title}
                </h3>
                <p
                  className={`mt-4 text-[0.9375rem] font-medium leading-snug ${
                    isDark ? "text-canvas/85" : "text-ink"
                  }`}
                >
                  {program.short}
                </p>
                <p
                  className={`mt-4 text-sm leading-[1.7] ${
                    isDark ? "text-canvas/55" : "text-body"
                  }`}
                >
                  {program.description}
                </p>

                <ul
                  className={`mt-7 space-y-3 border-t pt-6 ${
                    isDark ? "border-white/10" : "border-hairline"
                  }`}
                >
                  {program.actions.map((action) => (
                    <li key={action} className="flex gap-2.5">
                      <Check
                        size={15}
                        strokeWidth={2}
                        className={`mt-0.5 shrink-0 ${
                          isDark ? "text-coral" : "text-coral-deep"
                        }`}
                      />
                      <span
                        className={`text-[0.8125rem] leading-relaxed ${
                          isDark ? "text-canvas/60" : "text-body"
                        }`}
                      >
                        {action}
                      </span>
                    </li>
                  ))}
                </ul>

                <div
                  className={`mt-auto border-t pt-6 ${
                    isDark ? "border-white/10" : "border-hairline"
                  }`}
                >
                  <a
                    href="#involved"
                    className={`inline-flex items-center gap-2 text-[0.8125rem] font-medium transition-colors ${
                      isDark
                        ? "text-coral hover:text-canvas"
                        : "text-coral-deep hover:text-ink"
                    }`}
                  >
                    Support this work
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.8}
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col gap-3 rounded-xl border border-hairline bg-canvas p-5 sm:flex-row sm:items-center sm:gap-6">
            <span className="eyebrow shrink-0 text-muted">
              The throughline
            </span>
            <p className="text-sm leading-relaxed text-body">
              Every programme is designed with local women, not for them.
              Community facilitators lead the circles. Midwives shape the
              maternal care. Girls help decide what the next outreach looks
              like.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
