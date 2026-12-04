import { Reveal } from "./Reveal";

export function FieldNote() {
  return (
    <section id="field-note" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <figure className="relative overflow-hidden rounded-[1.25rem] border border-hairline bg-sand">
                <div className="aspect-[4/3] overflow-hidden sm:aspect-[5/4]">
                  <img
                    src="/images/mother-baby.jpg"
                    alt="A Nigerian mother holding her baby in traditional attire."
                    className="h-full w-full object-cover object-center [filter:saturate(0.82)_contrast(1.03)_sepia(0.05)]"
                    loading="lazy"
                  />
                </div>
                <div className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/25 px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-canvas backdrop-blur-sm sm:left-5 sm:top-5">
                  Field note 002
                </div>
                <figcaption className="absolute inset-x-4 bottom-4 rounded-lg border border-white/15 bg-ink/35 px-4 py-3 text-canvas backdrop-blur-sm sm:inset-x-5 sm:bottom-5">
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-canvas/60">
                    The first 48 hours
                  </p>
                  <p className="mt-1 text-[0.8125rem] leading-snug text-canvas/85">
                    A clean kit, a safe ride, and someone who knows her name.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <p className="eyebrow text-coral-deep">Why birth</p>
              <p className="display mt-5 text-[clamp(2.3rem,3.8vw,3.8rem)] leading-[1.02] text-ink">
                “A safe birth is not a luxury. It is the minimum.”
              </p>
              <p className="mt-6 text-[0.9375rem] leading-[1.75] text-body">
                Most maternal deaths are preventable. The distance between a
                mother and survival is often not a cure we don't have — it is a
                kit we didn't send, a road we didn't fund, or a warning sign
                nobody was trained to see.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-5 border-t border-hairline pt-6">
                <div>
                  <p className="display text-[2.4rem] leading-none text-coral-deep">
                    993
                  </p>
                  <p className="mt-2 text-[0.6875rem] leading-snug text-muted">
                    maternal deaths per 100,000 live births in Nigeria
                  </p>
                </div>
                <div>
                  <p className="display text-[2.4rem] leading-none text-coral-deep">
                    51%
                  </p>
                  <p className="mt-2 text-[0.6875rem] leading-snug text-muted">
                    of births are attended by skilled health personnel
                  </p>
                </div>
              </div>
              <p className="mt-4 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted-soft">
                WHO / World Bank, 2022–2023
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
