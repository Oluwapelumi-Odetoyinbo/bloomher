import { site } from "../content/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 lg:pr-6">
            <Reveal>
              <SectionLabel>The idea</SectionLabel>
              <h2 className="display mt-6 max-w-[13ch] text-[clamp(2.8rem,4.7vw,4.7rem)] text-ink">
                Feminism, to us, starts with a girl who knows her body is hers.
              </h2>
            </Reveal>

            <div className="mt-8 max-w-[36rem] space-y-5">
              {site.manifesto.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={80 + index * 60}>
                  <p className="text-[0.9375rem] leading-[1.75] text-body">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={260}>
              <div className="mt-9 flex items-center gap-3">
                <span className="h-px w-10 bg-coral" />
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                  The founding note
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <figure className="relative">
                <div className="aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-hairline bg-sand">
                  <img
                    src="/images/portrait.jpg"
                    alt="Portrait of a young woman in patterned traditional attire."
                    className="h-full w-full object-cover object-center [filter:saturate(0.82)_contrast(1.04)_sepia(0.04)]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-canvas/92 p-5 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-6">
                  <p className="font-display text-[1.55rem] leading-[1.15] text-ink sm:text-[1.8rem]">
                    “We are here to sensitize women about their rights, bodily
                    autonomy and worth. Every girl and woman has the right to
                    dignity and equality.”
                  </p>
                  <p className="mt-3 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-muted">
                    The Afrifemfirst founding note
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border border-hairline bg-soft p-7 sm:p-9">
              <p className="eyebrow text-coral-deep">Vision</p>
              <p className="display mt-4 text-[1.9rem] leading-[1.12] text-ink sm:text-[2.25rem]">
                {site.manifesto.vision}
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="h-full rounded-xl bg-coral-deep p-7 text-white sm:p-9">
              <p className="eyebrow text-white/60">Mission</p>
              <p className="display mt-4 text-[1.9rem] leading-[1.12] sm:text-[2.25rem]">
                {site.manifesto.mission}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionLabel>Our objectives</SectionLabel>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Four commitments we will be held to — by the girls, mothers, and
                communities we work with.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2">
            {site.manifesto.objectives.map((objective, index) => (
              <Reveal
                key={objective.title}
                delay={index * 60}
                className="bg-canvas p-7 sm:p-8"
              >
                <p className="font-mono text-[0.625rem] tracking-[0.16em] text-coral-deep">
                  0{index + 1}
                </p>
                <h3 className="mt-5 text-lg font-medium tracking-[-0.015em] text-ink">
                  {objective.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">
                  {objective.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
