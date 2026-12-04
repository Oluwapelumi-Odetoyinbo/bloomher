import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { site } from "../content/site";
import { Logo } from "./Logo";

type FooterProps = {
  onDonate: () => void;
  onVolunteer: () => void;
  onSupplies: () => void;
};

export function Footer({ onDonate, onVolunteer, onSupplies }: FooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;

    const subject = encodeURIComponent("BloomHer field notes — subscribe");
    const body = encodeURIComponent(
      `Please add ${email.trim()} to the BloomHer field notes list.`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("opened");
  };

  return (
    <footer className="bg-dark text-canvas">
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a href="#top" aria-label="BloomHer home">
              <Logo light />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-[1.75] text-canvas/55">
              Period dignity, safe motherhood, and feminist futures — starting
              in Nigeria, built to travel.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[0.75rem] text-canvas/55 transition-colors hover:text-coral"
                >
                  {social.label}
                  <ArrowUpRight size={12} strokeWidth={1.8} />
                </a>
              ))}
            </div>
            <p className="mt-6 max-w-sm text-[0.6875rem] leading-relaxed text-canvas/30">
              BloomHer Initiative is a newly forming charity in Nigeria.
              Registration details will be published before the first public
              donation drive.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-canvas/35">Explore</p>
            <ul className="mt-5 space-y-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.8125rem] text-canvas/60 transition-colors hover:text-canvas"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#about"
                  className="text-[0.8125rem] text-canvas/60 transition-colors hover:text-canvas"
                >
                  Our story
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-canvas/35">Get involved</p>
            <ul className="mt-5 space-y-3">
              <li>
                <button
                  type="button"
                  onClick={onDonate}
                  className="text-left text-[0.8125rem] text-canvas/60 transition-colors hover:text-canvas"
                >
                  Donate money
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onSupplies}
                  className="text-left text-[0.8125rem] text-canvas/60 transition-colors hover:text-canvas"
                >
                  Donate supplies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onVolunteer}
                  className="text-left text-[0.8125rem] text-canvas/60 transition-colors hover:text-canvas"
                >
                  Volunteer
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}?subject=Partnership%20with%20BloomHer`}
                  className="text-[0.8125rem] text-canvas/60 transition-colors hover:text-canvas"
                >
                  Partner with us
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-canvas/35">Stay close</p>
            <p className="mt-5 text-[0.8125rem] leading-relaxed text-canvas/55">
              The first field note will include the outreach date, the wishlist,
              and an honest account of what we are learning.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  className="h-10 min-w-0 flex-1 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-sm text-canvas placeholder:text-canvas/30 focus:border-coral focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to field notes"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-coral text-white transition-colors hover:bg-coral-deep"
                >
                  {status === "opened" ? (
                    <Check size={16} />
                  ) : (
                    <ArrowUpRight size={16} />
                  )}
                </button>
              </div>
              <p
                aria-live="polite"
                className="mt-2 min-h-[1rem] text-[0.625rem] text-canvas/35"
              >
                {status === "opened"
                  ? "Your email app should be open. Send the note and you're in."
                  : "No noise. Just the work."}
              </p>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[0.6875rem] text-canvas/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 BloomHer Initiative. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Photography via Pexels</span>
            <a href="#top" className="transition-colors hover:text-canvas">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
