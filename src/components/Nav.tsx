import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "../content/site";
import { Button } from "./Button";
import { Logo } from "./Logo";

type NavProps = {
  onDonate: () => void;
  onVolunteer: () => void;
};

export function Nav({ onDonate, onVolunteer }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "border-b border-hairline bg-canvas/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
      <div className="container-page flex h-[74px] items-center justify-between gap-6">
        <a
          href="#top"
          aria-label="BloomHer home"
          onClick={close}
          className="relative z-10 shrink-0"
        >
          <Logo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.8125rem] font-medium text-body transition-colors hover:text-coral-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <button
            type="button"
            onClick={onVolunteer}
            className="text-[0.8125rem] font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-coral-deep hover:decoration-coral-deep"
          >
            Volunteer
          </button>
          <Button onClick={onDonate} size="sm">
            Donate
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-canvas text-ink lg:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[74px] z-40 overflow-y-auto border-t border-hairline bg-canvas lg:hidden"
        >
          <div className="container-page flex min-h-full flex-col pb-8 pt-8">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {site.nav.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="group flex items-center justify-between border-b border-hairline py-5"
                >
                  <span className="display text-[2.15rem] leading-none text-ink transition-colors group-hover:text-coral-deep">
                    {item.label}
                  </span>
                  <span className="font-mono text-[0.625rem] text-muted-soft">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-8 grid gap-3">
              <Button
                onClick={() => {
                  close();
                  onDonate();
                }}
                size="lg"
                className="w-full"
              >
                Donate
                <ArrowUpRight size={16} />
              </Button>
              <Button
                onClick={() => {
                  close();
                  onVolunteer();
                }}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                Volunteer with us
              </Button>
            </div>

            <div className="mt-auto pt-10">
              <p className="eyebrow text-muted">Write to us</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 inline-block text-sm text-ink link-underline"
              >
                {site.email}
              </a>
              <p className="mt-5 text-xs leading-relaxed text-muted">
                {site.location} · First outreach {site.launch}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
