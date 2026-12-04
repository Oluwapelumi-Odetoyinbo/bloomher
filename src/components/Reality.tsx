import { ArrowRight } from "lucide-react";
import { site } from "../content/site";
import { FlowerSun } from "./FlowerSun";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Reality() {
  return (
    <section
      id="why"
      className="relative scroll-mt-20 overflow-hidden bg-dark py-24 text-canvas lg:py-32"
    >
      <div className="pointer-events-none absolute -right-40 -top-48 text-white/[0.045]">
        <FlowerSun className="h-[640px] w-[640px]" />
      </div>
      <div className="pointer-events-none absolute -bottom-56 -left-48 text-coral/[0.06]">
        <FlowerSun className="h-[520px] w-[520px]" />
      </div>

      <div className="container-page relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel light>Why we exist</SectionLabel>
              <h2 className="display mt-6 text-[clamp(2.75rem,4.5vw,4.5rem)] leading-[0.98] text-canvas">
                The barriers are ordinary.{" "}
                <span className="text-coral">So is the fix.</span>
              </h2>
              <p className="mt-7 max-w-md text-[0.9375rem] leading-[1.75] text-canvas/60">
                A pad. A private place to change. A ride to the clinic. A
                midwife who is not hours away. A room where a girl can ask a
                question without being shamed. These are not abstract
                development goals. They are the small, concrete things that
                decide whether a girl stays in school and whether a mother
                survives.
              </p>
              <a
                href="#programs"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-coral transition-colors hover:text-canvas"
              >
                See how we respond
                <ArrowRight size={16} strokeWidth={1.8} />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <div className="grid overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
                {site.stats.map((stat) => (
                  <div
                    key={stat.value}
                    className="bg-dark p-7 sm:p-9"
                  >
                    <p className="display text-[3.6rem] leading-none text-coral sm:text-[4.25rem]">
                      {stat.value}
                    </p>
                    <p className="mt-5 max-w-xs text-sm leading-relaxed text-canvas/70">
                      {stat.label}
                    </p>
                    <p className="mt-5 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-canvas/35">
                      {stat.source}
                    </p>
                  </div>
                ))}
                <div className="bg-coral-deep p-7 text-white sm:p-9">
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/60">
                    Our belief
                  </p>
                  <p className="mt-5 font-display text-[1.8rem] leading-[1.12] sm:text-[2rem]">
                    A girl who has what she needs to manage her period is not
                    just cleaner. She is freer.
                  </p>
                  <div className="mt-7 h-px w-12 bg-white/35" />
                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    Dignity is not a luxury. It is the condition for
                    participation.
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[0.625rem] leading-relaxed text-canvas/30">
                Sources: UNESCO; WHO / World Bank maternal mortality estimates
                (2023). Figures are modelled estimates and may be updated as new
                data becomes available.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
