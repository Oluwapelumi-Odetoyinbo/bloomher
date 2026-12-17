import { site } from "../content/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const firstYearTargets = [
  { value: "1,000", label: "dignity kits" },
  { value: "200", label: "birth kits" },
  { value: "10", label: "girls' circles" },
  { value: "50", label: "trained volunteers" },
];

export function Plan() {
  return (
    <section id="plan" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel>The first chapter</SectionLabel>
              <h2 className="display mt-6 max-w-[12ch] text-[clamp(2.8rem,4.7vw,4.7rem)] text-ink">
                We are starting small, on purpose.
              </h2>
              <p className="mt-7 max-w-md text-[0.9375rem] leading-[1.75] text-body">
                Big promises are easy. A careful first outreach is harder. We
                would rather reach one community well, learn from it, and build
                something that can travel than announce a continent before we
                have earned it.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-9 rounded-xl bg-dark p-6 text-canvas sm:p-7">
                <p className="eyebrow text-coral">First outreach</p>
                <p className="display mt-3 text-[2.6rem] leading-none">
                  {site.launch}
                </p>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-canvas/60">
                  Our first outreach will take place in the {site.outreachLocation}.
                  The pilot will be designed with local women and documented so
                  it can be repeated.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <figure className="mt-4 overflow-hidden rounded-xl border border-hairline bg-sand">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/health-outreach.jpg"
                    alt="Healthcare workers attending to a patient at a community outreach in Kaduna, Nigeria."
                    className="h-full w-full object-cover object-center [filter:saturate(0.82)_contrast(1.03)_sepia(0.04)]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="flex items-start gap-3 border-t border-hairline bg-canvas px-4 py-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  <p className="text-[0.6875rem] leading-relaxed text-muted">
                    Safe motherhood is not only a clinic issue. It is a
                    distance issue, a transport issue, and a dignity issue.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="relative border-l border-hairline pl-8 sm:pl-10">
              {site.timeline.map((item, index) => (
                <Reveal
                  key={item.date}
                  delay={index * 70}
                  className="relative pb-10 last:pb-0"
                >
                  <span
                    className={`absolute -left-[2.05rem] top-1.5 h-3 w-3 rounded-full border-2 sm:-left-[2.55rem] ${
                      item.featured
                        ? "border-coral bg-coral shadow-[0_0_0_5px] shadow-coral/20"
                        : "border-hairline bg-canvas"
                    }`}
                  />
                  <p
                    className={`font-mono text-[0.625rem] uppercase tracking-[0.16em] ${
                      item.featured ? "text-coral-deep" : "text-muted-soft"
                    }`}
                  >
                    {item.date}
                  </p>
                  <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-[1.7] text-body">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-4 rounded-xl border border-hairline bg-soft p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <p className="eyebrow text-muted">First-year targets</p>
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted-soft">
                    Targets, not promises
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
                  {firstYearTargets.map((target) => (
                    <div key={target.label}>
                      <p className="display text-[2rem] leading-none text-ink">
                        {target.value}
                      </p>
                      <p className="mt-1.5 text-[0.6875rem] leading-snug text-muted">
                        {target.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-muted">
                  We will publish what we actually deliver — including what
                  doesn't work.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
