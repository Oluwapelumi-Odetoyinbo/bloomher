import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "../content/site";
import { Button } from "./Button";
import { FlowerSun } from "./FlowerSun";
import { Reveal } from "./Reveal";

type HeroProps = {
  onDonate: () => void;
};

export function Hero({ onDonate }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <div className="pointer-events-none absolute -right-32 -top-20 hidden text-coral/20 sm:block lg:-right-20 lg:-top-16">
        <FlowerSun className="h-[560px] w-[560px] lg:h-[680px] lg:w-[680px]" />
      </div>
      <div className="pointer-events-none absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_70%_20%,rgba(204,120,92,0.08),transparent_38%)]" />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 lg:pr-8">
            <Reveal>
              <p className="eyebrow flex items-center gap-2.5 text-coral-deep">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
                </span>
                {site.hero.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display mt-7 max-w-[13ch] text-[clamp(3.15rem,7.1vw,6.35rem)] text-ink">
                No girl should choose between her{" "}
                <em className="display-italic text-coral-deep">period</em> and
                her{" "}
                <em className="display-italic text-coral-deep">future.</em>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-[37rem] text-[1.0625rem] leading-[1.65] text-body sm:text-lg">
                {site.hero.body}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button onClick={onDonate} size="lg" className="group">
                  {site.hero.primaryCta}
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.8}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Button>
                <a
                  href="#plan"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-hairline bg-canvas px-6 text-[0.9375rem] font-medium text-ink transition-colors hover:border-cream-strong hover:bg-soft"
                >
                  {site.hero.secondaryCta}
                  <ArrowDown size={16} strokeWidth={1.8} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-hairline pt-6">
                <div>
                  <p className="eyebrow text-muted-soft">First outreach</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {site.launch}
                  </p>
                </div>
                <div className="h-8 w-px bg-hairline" />
                <div>
                  <p className="eyebrow text-muted-soft">Starting from</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-ink">
                    <MapPin size={14} className="text-coral-deep" />
                    Nigeria
                  </p>
                </div>
                <div className="h-8 w-px bg-hairline" />
                <div>
                  <p className="eyebrow text-muted-soft">Built for</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    Girls & mothers
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5">
            <Reveal delay={220} className="relative">
              <div className="relative ml-auto max-w-[30rem] lg:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] border border-hairline bg-sand">
                  <img
                    src="/images/hero-classroom.jpg"
                    alt="Students in blue uniforms at a school in Lagos, Nigeria."
                    className="h-full w-full object-cover object-center [filter:saturate(0.82)_contrast(1.03)_sepia(0.06)]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/25 bg-ink/25 px-3 py-1.5 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-canvas backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                    Field note 001
                  </div>
                  <div className="absolute inset-x-5 bottom-5 sm:left-auto sm:right-5 sm:max-w-[13rem] sm:text-right">
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-canvas/70">
                      Lagos, Nigeria
                    </p>
                    <p className="mt-1 font-display text-[1.6rem] leading-[1.08] text-canvas">
                      The classroom is where it starts.
                    </p>
                  </div>
                </div>

                <div className="mt-4 w-full rounded-xl bg-coral-deep p-4 text-white shadow-[0_18px_50px_rgba(20,20,19,0.2)] sm:absolute sm:-bottom-6 sm:-left-8 sm:mt-0 sm:w-[14.5rem] sm:rotate-[-3deg] sm:p-5">
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/65">
                    Our first promise
                  </p>
                  <p className="mt-2 font-display text-[1.35rem] leading-[1.08] sm:text-[1.5rem]">
                    A pad. A safe birth. A girl who knows her worth.
                  </p>
                </div>

                <div className="absolute -right-2 top-8 hidden rounded-full border border-hairline bg-canvas/95 px-3.5 py-2 shadow-sm backdrop-blur sm:block">
                  <p className="flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
                    Building in Nigeria
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
