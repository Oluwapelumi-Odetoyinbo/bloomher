import { site } from "../content/site";
import { Reveal } from "./Reveal";

export function Founder() {
  return (
    <section id="founder" className="scroll-mt-20 pb-24 pt-8 lg:pb-32 lg:pt-12">
      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-hairline bg-soft font-display text-[1.8rem] text-coral-deep">
              Q
            </div>
            <p className="eyebrow mt-5 text-muted">A note from our founder</p>
            <blockquote className="display mt-6 text-[clamp(1.95rem,3.6vw,3.3rem)] leading-[1.1] text-ink">
              “I started Afrifemfirst because I kept meeting girls who were
              brilliant, curious, and already being told to shrink. I want us to
              be the adults who don't look away.”
            </blockquote>
            <p className="mt-6 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
              Queen · Founder, {site.name}
            </p>
            <p className="mx-auto mt-8 max-w-xl text-sm leading-[1.75] text-body">
              Afrifemfirst is being built in public, with the girls and mothers it
              serves. If you want to help shape the first chapter, write to us.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block text-sm font-medium text-coral-deep link-underline"
            >
              {site.email}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
