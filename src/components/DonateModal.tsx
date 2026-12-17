import { useState } from "react";
import { Copy, Mail } from "lucide-react";
import { site } from "../content/site";
import { formatNaira } from "../lib/format";
import { Modal } from "./Modal";

const donationEmail = "sherants001@gmail.com";

type DonateModalProps = {
  open: boolean;
  onClose: () => void;
};

function TransferNumber({ label, value }: { label: string; value: string }) {
  const [message, setMessage] = useState("");

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied");
    } catch {
      setMessage("Select the number to copy it manually.");
    }
  }

  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="select-all font-mono text-sm text-ink">{value}</span>
        <button
          type="button"
          onClick={copyNumber}
          aria-label={`Copy ${label.toLowerCase()}`}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-coral-deep hover:bg-cream-strong"
        >
          <Copy size={14} aria-hidden="true" />
          Copy
        </button>
        <span role="status" className="text-xs text-muted">{message}</span>
      </dd>
    </div>
  );
}

export function DonateModal({ open, onClose }: DonateModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Fund the first outreach"
      title="Donate by bank transfer"
    >
      <p className="text-sm leading-relaxed text-body">
        Choose the account for your currency and make the transfer in your
        banking app. Check the recipient name before sending.
      </p>

      <section className="mt-5" aria-labelledby="suggested-gifts">
        <h3 id="suggested-gifts" className="font-semibold text-ink">
          Suggested giving amounts
        </h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {site.givingTiers.map((tier) => (
            <li key={tier.amount} className="rounded-lg border border-hairline bg-soft p-3">
              <p className="text-sm font-semibold text-ink">
                {formatNaira(tier.amount)} <span className="text-muted">/ {tier.amountUsd} USD</span>
              </p>
              <p className="mt-1 text-xs text-body">{tier.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-hairline bg-soft p-4">
          <h3 className="font-semibold text-ink">Nigerian naira (NGN)</h3>
          <dl className="mt-3 space-y-3 text-sm text-body">
            <div>
              <dt className="text-xs text-muted">Bank</dt>
              <dd>Stanbic IBTC Bank</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Account name</dt>
              <dd>Queen Oluwafadekemi Deyinde-Phillips</dd>
            </div>
            <TransferNumber label="Account number" value="0086858574" />
          </dl>
        </section>

        <section className="rounded-xl border border-hairline bg-soft p-4">
          <h3 className="font-semibold text-ink">US dollars (USD)</h3>
          <dl className="mt-3 space-y-3 text-sm text-body">
            <div>
              <dt className="text-xs text-muted">Bank</dt>
              <dd>Lead Bank</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Account name</dt>
              <dd>Queen Deyinde-Phillips</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Account type</dt>
              <dd>Personal checking</dd>
            </div>
            <TransferNumber label="Account number" value="217319590815" />
            <TransferNumber label="Routing number" value="101019644" />
          </dl>
        </section>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-body">
        If your bank asks for a reference, use <strong>Afrifemfirst donation</strong>.
      </p>
      <a
        href={`mailto:${donationEmail}?subject=Afrifemfirst%20donation`}
        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-coral-deep link-underline"
      >
        <Mail size={16} aria-hidden="true" />
        Email us about your donation
      </a>
    </Modal>
  );
}
