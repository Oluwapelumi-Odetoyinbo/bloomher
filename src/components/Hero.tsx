import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "../content/site";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

type HeroProps = {
  onDonate: () => void;
};

export function Hero({ onDonate }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-14 pt-24 sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-32"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_70%_20%,color-mix(in_srgb,var(--color-amber)_18%,transparent),transparent_38%)]" />

      <div className="container-page relative">
        <div className="grid gap-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-6">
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
              <h1 className="display mt-5 max-w-[13ch] text-[clamp(2.65rem,12vw,3.85rem)] sm:mt-7 lg:text-[clamp(3.85rem,7.1vw,6.35rem)] text-ink">
                No girl should choose between her{" "}
                <em className="display-italic text-coral-deep">period</em> and
                her{" "}
                <em className="display-italic text-coral-deep">future.</em>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-5 max-w-[37rem] sm:mt-7 text-[1.0625rem] leading-[1.65] text-body sm:text-lg">
                {site.hero.body}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row">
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
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
            <img
              src="/images/afrifemfirst-emblem.png"
              alt=""
              width={384}
              height={424}
              className="pointer-events-none absolute -right-14 -top-16 hidden h-auto w-[20rem] opacity-[0.075] sm:block lg:-right-20 lg:-top-20 lg:w-[23rem]"
            />
            <Reveal delay={220} className="relative">
              <div className="relative ml-auto max-w-[30rem] lg:max-w-none">
                <div className="relative aspect-[1/1] sm:aspect-[4/5] overflow-hidden rounded-[1.35rem] border border-hairline bg-sand">
                  <img
                    src="/images/hero-classroom.jpg"
                    alt="Students in blue school uniforms."
                    className="h-full w-full object-cover object-center [filter:saturate(0.82)_contrast(1.03)_sepia(0.06)]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 sm:left-auto sm:right-5 sm:max-w-[13rem] sm:text-right">
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-canvas/90">
                      Abuja, Nigeria
                    </p>
                    <p className="mt-1 font-display text-[1.6rem] leading-[1.08] text-canvas">
                      The classroom is where it starts.
                    </p>
                  </div>
                </div>

                <div className="mt-4 w-full rounded-xl bg-coral-deep p-4 text-white shadow-[0_18px_50px] shadow-ink/20 sm:absolute sm:-bottom-6 sm:-left-8 sm:mt-0 sm:w-[14.5rem] sm:rotate-[-3deg] sm:p-5">
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/85">
                    Our first promise
                  </p>
                  <p className="mt-2 font-display text-[1.35rem] leading-[1.08] sm:text-[1.5rem]">
                    A pad. A safe birth. A girl who knows her worth.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={100} className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:pr-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-hairline pt-5 sm:gap-x-8">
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
      </div>
    </section>
  );
}
