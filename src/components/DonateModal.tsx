import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail, ShieldCheck } from "lucide-react";
import { site } from "../content/site";
import { formatNaira, openMailto } from "../lib/format";
import { Button } from "./Button";
import { Modal } from "./Modal";

type DonateModalProps = {
  open: boolean;
  onClose: () => void;
};

const frequencies = [
  { id: "once", label: "One-time" },
  { id: "monthly", label: "Monthly" },
] as const;

export function DonateModal({ open, onClose }: DonateModalProps) {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState(10000);
  const [customAmount, setCustomAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const finalAmount = customAmount ? Number(customAmount) : amount;
  const impact =
    site.givingTiers.find((tier) => tier.amount === finalAmount)?.impact ??
    "the first outreach";

  useEffect(() => {
    if (open) {
      setSent(false);
      setError("");
    }
  }, [open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!finalAmount || finalAmount < 500) {
      setError("Please choose an amount of ₦500 or more.");
      return;
    }
    setError("");

    const subject = `Donation pledge — ${frequency === "monthly" ? "Monthly" : "One-time"} — ${formatNaira(finalAmount)}`;
    const body = [
      "Hello BloomHer,",
      "",
      "I would like to make a donation pledge.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Amount: ${formatNaira(finalAmount)}`,
      `Frequency: ${frequency === "monthly" ? "Monthly" : "One-time"}`,
      note ? `Note: ${note}` : "",
      "",
      "Please send me the secure transfer details and a receipt.",
      "",
      "Thank you.",
    ]
      .filter(Boolean)
      .join("\n");

    openMailto(site.email, subject, body);
    setSent(true);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={sent ? "One more step" : "Give with intention"}
      title={sent ? "Your pledge is ready" : "Fund the first outreach"}
      maxWidth="max-w-xl"
    >
      {sent ? (
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-soft text-coral-deep">
            <Check size={22} strokeWidth={2} />
          </div>
          <p className="mt-5 text-sm leading-[1.75] text-body">
            Your email app should now be open with a pledge for{" "}
            <strong className="font-medium text-ink">
              {formatNaira(finalAmount)}
              {frequency === "monthly" ? " / month" : ""}
            </strong>
            . Send it, and we will reply with secure transfer details and a
            receipt.
          </p>
          <div className="mt-5 rounded-xl border border-hairline bg-soft p-4 text-[0.8125rem] leading-relaxed text-body">
            If your email app did not open, write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-coral-deep link-underline"
            >
              {site.email}
            </a>{" "}
            with the amount and frequency, and we will take it from there.
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button onClick={onClose} variant="primary" className="flex-1">
              Done
            </Button>
            <Button
              onClick={() => setSent(false)}
              variant="secondary"
              className="flex-1"
            >
              Make another pledge
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <p className="field-label">Frequency</p>
            <div className="grid grid-cols-2 gap-2 rounded-lg border border-hairline bg-soft p-1">
              {frequencies.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFrequency(item.id)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    frequency === item.id
                      ? "bg-canvas text-ink shadow-sm"
                      : "text-muted hover:text-ink"
                  }`}
                  aria-pressed={frequency === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between gap-4">
              <p className="field-label mb-0">Amount</p>
              <p className="text-[0.6875rem] text-muted">
                {frequency === "monthly"
                  ? "Monthly giving keeps the circles running."
                  : "Every amount is tracked against a budget line."}
              </p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {site.givingTiers.map((tier) => (
                <button
                  key={tier.amount}
                  type="button"
                  onClick={() => {
                    setAmount(tier.amount);
                    setCustomAmount("");
                  }}
                  className={`rounded-lg border px-2 py-3 text-left transition-colors ${
                    !customAmount && amount === tier.amount
                      ? "border-coral-deep bg-coral-deep text-white"
                      : "border-hairline bg-canvas text-ink hover:border-cream-strong hover:bg-soft"
                  }`}
                  aria-pressed={!customAmount && amount === tier.amount}
                >
                  <span className="block text-[0.8125rem] font-medium">
                    {formatNaira(tier.amount)}
                  </span>
                  <span
                    className={`mt-1 block text-[0.625rem] leading-snug ${
                      !customAmount && amount === tier.amount
                        ? "text-white/65"
                        : "text-muted"
                    }`}
                  >
                    {tier.label}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-3">
              <label htmlFor="custom-amount" className="sr-only">
                Custom amount in naira
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted">
                  ₦
                </span>
                <input
                  id="custom-amount"
                  type="number"
                  min="500"
                  step="100"
                  value={customAmount}
                  onChange={(event) => setCustomAmount(event.target.value)}
                  placeholder="Custom amount"
                  className="field pl-7"
                />
              </div>
            </div>
            <p className="mt-2 text-[0.6875rem] text-muted">
              This gift will support {impact}.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="donor-name" className="field-label">
                Your name
              </label>
              <input
                id="donor-name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Full name"
                className="field"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="donor-email" className="field-label">
                Email
              </label>
              <input
                id="donor-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="field"
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <label htmlFor="donor-note" className="field-label">
              Anything you want us to know? <span className="normal-case tracking-normal text-muted-soft">(optional)</span>
            </label>
            <textarea
              id="donor-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="A dedication, a question, or a preference."
              className="field min-h-24 resize-y"
            />
          </div>

          {error ? (
            <p role="alert" className="text-sm text-coral-deep">
              {error}
            </p>
          ) : null}

          <div className="rounded-xl border border-hairline bg-soft p-4">
            <div className="flex gap-3">
              <ShieldCheck
                size={18}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-coral-deep"
              />
              <p className="text-[0.75rem] leading-relaxed text-body">
                We use a pledge-first flow for now: you send the pledge, we
                reply with secure transfer details and a receipt. No card
                details are collected on this site.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5 text-[0.6875rem] text-muted">
              <Mail size={13} />
              Opens your email app
            </p>
            <Button type="submit" size="lg" className="group sm:min-w-52">
              Send pledge
              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
