import { ArrowUpRight } from "lucide-react";
import { site } from "../content/site";
import { Button } from "./Button";
import { FlowerSun } from "./FlowerSun";
import { Reveal } from "./Reveal";

type GivingProps = {
  onDonate: () => void;
  onVolunteer: () => void;
};

export function Giving({ onDonate, onVolunteer }: GivingProps) {
  return (
    <section id="giving" className="scroll-mt-20 py-20 lg:py-24">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-coral-deep px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="pointer-events-none absolute -right-32 -top-32 text-white/10">
              <FlowerSun className="h-[460px] w-[460px]" />
            </div>

            <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="eyebrow text-white/55">
                  What your giving can do
                </p>
                <h2 className="display mt-5 max-w-[12ch] text-[clamp(2.7rem,4.5vw,4.5rem)] leading-[0.98]">
                  Small, specific, accountable.
                </h2>
                <p className="mt-6 max-w-lg text-[0.9375rem] leading-[1.75] text-white/70">
                  We don't want your money to disappear into a vague promise.
                  These are the building blocks of the first outreach — and we
                  will report back on every one of them.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    variant="secondary"
                    onClick={onDonate}
                    size="lg"
                    className="border-transparent"
                  >
                    Donate by bank transfer
                    <ArrowUpRight size={16} strokeWidth={1.8} />
                  </Button>
                  <Button
                    variant="on-dark"
                    onClick={onVolunteer}
                    size="lg"
                    className="border-white/20 bg-white/5 hover:bg-white/10"
                  >
                    Volunteer instead
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-white/20 bg-white/[0.055] p-5 backdrop-blur-sm sm:p-6">
                  {site.givingTiers.map((tier) => (
                    <div
                      key={tier.amount}
                      className="flex items-start justify-between gap-5 border-b border-white/15 py-4 first:pt-1 last:border-0 last:pb-1"
                    >
                      <div className="shrink-0">
                        <p className="display text-[1.6rem] leading-none text-white">
                          ₦{tier.amount.toLocaleString("en-NG")}
                        </p>
                        <p className="mt-1.5 text-xs text-white/85">
                          {tier.amountUsd} USD
                        </p>
                      </div>
                      <p className="text-right text-[0.8125rem] leading-snug text-white/85">
                        {tier.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[0.6875rem] leading-relaxed text-white/50">
                  Suggested gifts in NGN and USD.
                  Every public gift will be tracked against a
                  budget line and summarised in our impact report.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
