import {
  ArrowUpRight,
  HandHeart,
  Package,
  Users,
} from "lucide-react";
import { site } from "../content/site";
import { Button } from "./Button";
import { FlowerSun } from "./FlowerSun";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

type InvolvedProps = {
  onDonate: () => void;
  onVolunteer: () => void;
  onSupplies: () => void;
};

const involvementCards = [
  {
    id: "money",
    number: "01",
    eyebrow: "Give money",
    title: "Fund a dignity kit",
    body:
      "One-time or monthly. Every gift is tied to a budget line and reported back in plain language.",
    icon: HandHeart,
    action: "Donate",
  },
  {
    id: "supplies",
    number: "02",
    eyebrow: "Give supplies",
    title: "Send what girls need",
    body:
      "New pads, underwear, birth kit supplies, and school materials. We will match you with the nearest drop-off.",
    icon: Package,
    action: "View the wishlist",
  },
  {
    id: "time",
    number: "03",
    eyebrow: "Give time",
    title: "Become a volunteer",
    body:
      "Outreach, healthcare, logistics, content, translation, photography, or legal support. There is a place for you.",
    icon: Users,
    action: "Join the team",
  },
] as const;

export function Involved({
  onDonate,
  onVolunteer,
  onSupplies,
}: InvolvedProps) {
  const handlers = {
    money: onDonate,
    supplies: onSupplies,
    time: onVolunteer,
  };

  return (
    <section
      id="involved"
      className="relative scroll-mt-20 overflow-hidden bg-dark py-24 text-canvas lg:py-32"
    >
      <div className="pointer-events-none absolute -bottom-64 -right-48 text-coral/[0.07]">
        <FlowerSun className="h-[620px] w-[620px]" />
      </div>

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel light>Get involved</SectionLabel>
              <h2 className="display mt-6 max-w-[11ch] text-[clamp(2.8rem,4.7vw,4.7rem)] text-canvas">
                You don't have to wait until June.
              </h2>
              <p className="mt-7 max-w-md text-[0.9375rem] leading-[1.75] text-canvas/60">
                The first outreach is being built now. Your money, your
                supplies, and your time can shape how carefully we begin.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button variant="coral" onClick={onDonate} size="lg">
                  Donate
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </Button>
                <Button variant="on-dark" onClick={onVolunteer} size="lg">
                  Volunteer
                </Button>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.035] p-5">
                <p className="eyebrow text-coral">Most needed right now</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {site.supplyItems.slice(0, 4).map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.6875rem] text-canvas/65"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onSupplies}
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.75rem] font-medium text-coral transition-colors hover:text-canvas"
                >
                  See the full wishlist
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4">
              {involvementCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.id} delay={index * 80}>
                    <button
                      type="button"
                      onClick={handlers[card.id]}
                      className="group w-full rounded-xl border border-white/10 bg-white/[0.035] p-6 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06] sm:p-7"
                    >
                      <div className="flex items-start justify-between gap-5">
                        <div className="flex items-start gap-4">
                          <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-coral">
                            <Icon size={20} strokeWidth={1.5} />
                          </span>
                          <div>
                            <p className="eyebrow text-canvas/40">
                              {card.number} / {card.eyebrow}
                            </p>
                            <h3 className="display mt-2 text-[1.9rem] leading-[1.05] text-canvas sm:text-[2.2rem]">
                              {card.title}
                            </h3>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={19}
                          strokeWidth={1.7}
                          className="mt-1 shrink-0 text-canvas/35 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-coral"
                        />
                      </div>
                      <p className="mt-4 max-w-xl text-sm leading-[1.7] text-canvas/55">
                        {card.body}
                      </p>
                      <p className="mt-5 inline-flex items-center gap-1.5 text-[0.75rem] font-medium text-coral">
                        {card.action}
                      </p>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
