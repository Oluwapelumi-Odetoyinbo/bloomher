import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail, Package } from "lucide-react";
import { site } from "../content/site";
import { openMailto } from "../lib/format";
import { Button } from "./Button";
import { Modal } from "./Modal";

type SuppliesModalProps = {
  open: boolean;
  onClose: () => void;
};

export function SuppliesModal({ open, onClose }: SuppliesModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [handover, setHandover] = useState("Drop-off");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      setSent(false);
      setError("");
    }
  }, [open]);

  const toggleItem = (item: string) => {
    setItems((current) =>
      current.includes(item)
        ? current.filter((value) => value !== item)
        : [...current, item],
    );
    setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) {
      setError("Please choose at least one item you would like to donate.");
      return;
    }
    setError("");

    const subject = `Supply donation — ${items.length} item${items.length > 1 ? "s" : ""}`;
    const body = [
      "Hello BloomHer,",
      "",
      "I would like to donate supplies.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Location: ${location}`,
      `Handover preference: ${handover}`,
      "",
      "Items:",
      ...items.map((item) => `- ${item}`),
      note ? `\nNote: ${note}` : "",
      "",
      "Please send me the nearest drop-off address or pickup details.",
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
      eyebrow={sent ? "One more step" : "Give supplies"}
      title={sent ? "Your donation is ready" : "Send what girls need"}
      maxWidth="max-w-2xl"
    >
      {sent ? (
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-soft text-coral-deep">
            <Check size={22} strokeWidth={2} />
          </div>
          <p className="mt-5 text-sm leading-[1.75] text-body">
            Your email app should now be open with a supply donation list. Send
            it, and we will reply with the nearest drop-off address or arrange a
            bulk pickup.
          </p>
          <div className="mt-5 rounded-xl border border-hairline bg-soft p-4">
            <p className="eyebrow text-muted">Your items</p>
            <ul className="mt-3 space-y-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[0.8125rem] text-body"
                >
                  <Check size={13} className="text-coral-deep" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button onClick={onClose} className="flex-1">
              Done
            </Button>
            <Button
              onClick={() => setSent(false)}
              variant="secondary"
              className="flex-1"
            >
              Edit donation
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-xl border border-hairline bg-soft p-4">
            <div className="flex gap-3">
              <Package
                size={18}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-coral-deep"
              />
              <p className="text-[0.75rem] leading-relaxed text-body">
                We accept <strong className="font-medium text-ink">new, sealed products only</strong>.
                Please do not send used underwear, opened pads, expired products,
                or medicines.
              </p>
            </div>
          </div>

          <div>
            <p className="field-label">What would you like to donate?</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {site.supplyItems.map((item) => (
                <label
                  key={item}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                    items.includes(item)
                      ? "border-coral-deep bg-soft"
                      : "border-hairline bg-canvas hover:bg-soft"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={items.includes(item)}
                    onChange={() => toggleItem(item)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#a9583e]"
                  />
                  <span className="text-[0.8125rem] leading-snug text-body">
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="supply-name" className="field-label">
                Your name
              </label>
              <input
                id="supply-name"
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
              <label htmlFor="supply-email" className="field-label">
                Email
              </label>
              <input
                id="supply-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="field"
                autoComplete="email"
              />
            </div>
            <div>
              <label htmlFor="supply-location" className="field-label">
                City / state
              </label>
              <input
                id="supply-location"
                type="text"
                required
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Lagos, Nigeria"
                className="field"
                autoComplete="address-level2"
              />
            </div>
            <div>
              <label htmlFor="supply-handover" className="field-label">
                Handover preference
              </label>
              <select
                id="supply-handover"
                value={handover}
                onChange={(event) => setHandover(event.target.value)}
                className="field"
              >
                <option>Drop-off</option>
                <option>Pickup (for bulk donations)</option>
                <option>Courier / delivery</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="supply-note" className="field-label">
              Quantity or notes <span className="normal-case tracking-normal text-muted-soft">(optional)</span>
            </label>
            <textarea
              id="supply-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="e.g. 20 packs of pads, 10 new underwear, available on weekends."
              className="field min-h-24 resize-y"
            />
          </div>

          {error ? (
            <p role="alert" className="text-sm text-coral-deep">
              {error}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5 text-[0.6875rem] text-muted">
              <Mail size={13} />
              Opens your email app
            </p>
            <Button type="submit" size="lg" className="group sm:min-w-52">
              Send donation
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
