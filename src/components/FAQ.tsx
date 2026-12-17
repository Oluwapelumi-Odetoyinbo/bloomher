import { Plus } from "lucide-react";
import { site } from "../content/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 pb-24 pt-8 lg:pb-32 lg:pt-12">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel>Good to know</SectionLabel>
              <h2 className="display mt-6 max-w-[10ch] text-[clamp(2.6rem,4.2vw,4.2rem)] text-ink">
                Questions, answered plainly.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-[1.75] text-body">
                A new charity should be easy to question. If something is
                missing, write to us and we will add it.
              </p>
              <a
                href={`mailto:${site.email}?subject=Question%20about%20Afrifemfirst`}
                className="mt-4 inline-block text-sm font-medium text-coral-deep link-underline"
              >
                Ask us anything
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            {site.faqs.map((faq, index) => (
              <Reveal key={faq.q} delay={index * 50}>
                <details className="group border-b border-hairline py-5 first:border-t">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[0.9375rem] font-medium tracking-[-0.01em] text-ink">
                    <span>{faq.q}</span>
                    <Plus
                      size={17}
                      strokeWidth={1.7}
                      className="shrink-0 text-coral-deep transition-transform duration-200 group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-body">
                    {faq.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
