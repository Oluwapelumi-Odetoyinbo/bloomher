import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { site } from "../content/site";
import { SectionLabel } from "./SectionLabel";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-hairline bg-soft py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SectionLabel>Contact us</SectionLabel>
          <h2
            id="contact-heading"
            className="display mt-4 text-[clamp(2.75rem,6vw,5rem)] text-ink"
          >
            Get in touch with <em className="display-italic text-coral-deep">Afrifemfirst.</em>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-body">
            Have a question about our work, want to partner with us, or have
            something to share? We’d like to hear from you.
          </p>
        </div>

        <address className="min-w-0 rounded-2xl bg-dark p-5 text-canvas not-italic sm:p-7 lg:col-span-5">
          <dl className="divide-y divide-canvas/15">
            <div className="flex items-start gap-3 pb-4">
              <Mail aria-hidden="true" size={19} className="mt-0.5 shrink-0 text-coral" />
              <div className="min-w-0">
                <dt className="eyebrow text-coral">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex max-w-full items-center gap-2 rounded-sm text-sm font-medium break-all link-underline focus-visible:outline-amber"
                  >
                    {site.email}
                    <ArrowUpRight aria-hidden="true" size={15} className="shrink-0" />
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-4">
              <Phone aria-hidden="true" size={19} className="mt-0.5 shrink-0 text-coral" />
              <div>
                <dt className="eyebrow text-coral">WhatsApp</dt>
                <dd className="mt-2">
                  <a
                    href="https://wa.me/2349164377994"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm text-sm font-medium link-underline focus-visible:outline-amber"
                  >
                    +234 916 437 7994
                    <ArrowUpRight aria-hidden="true" size={15} className="shrink-0" />
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </address>
      </div>
    </section>
  );
}
