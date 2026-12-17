import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Package } from "lucide-react";
import { site } from "../content/site";
import { submitApplication } from "../lib/submitApplication";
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
  const [submitting, setSubmitting] = useState(false);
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    if (items.length === 0) {
      setError("Please choose at least one item you would like to donate.");
      return;
    }
    setError("");

    setSubmitting(true);
    try {
      await submitApplication("Supply donation offer", {
        name: name.trim(),
        email: email.trim(),
        location: location.trim(),
        items: items.join("\n"),
        handover,
        note: note.trim(),
      });

      setSent(true);
      setName("");
      setEmail("");
      setLocation("");
      setItems([]);
      setHandover("Drop-off");
      setNote("");
    } catch {
      setError("We couldn't confirm your offer. Your answers are still here. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={sent ? undefined : "Give supplies"}
      title={sent ? "Supply offer received" : "Send what girls need"}
      maxWidth={sent ? "max-w-md" : "max-w-2xl"}
    >
      {sent ? (
        <div className="grid gap-5">
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-hairline bg-soft p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coral-deep text-white">
              <Check size={19} strokeWidth={2.25} aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-body">
              <strong className="block font-semibold text-ink">
                Thank you for offering supplies.
              </strong>
              Afrifemfirst will email you to coordinate the handover.
            </p>
          </div>
          <Button onClick={onClose} className="w-full">
            Done
          </Button>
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
                    className="mt-0.5 h-4 w-4 shrink-0 accent-coral-deep"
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

          <div className="flex justify-end border-t border-hairline pt-5">
            <Button type="submit" size="lg" disabled={submitting} className="group sm:min-w-52">
              {submitting ? "Submitting…" : "Submit supply offer"}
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
