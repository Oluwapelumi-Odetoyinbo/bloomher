import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { site } from "../content/site";
import { submitApplication } from "../lib/submitApplication";
import { Button } from "./Button";
import { Modal } from "./Modal";

type VolunteerModalProps = {
  open: boolean;
  onClose: () => void;
};

export function VolunteerModal({ open, onClose }: VolunteerModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [role, setRole] = useState(site.volunteerRoles[0]);
  const [availability, setAvailability] = useState("");
  const [message, setMessage] = useState("");
  const [safeguarding, setSafeguarding] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) setSent(false);
  }, [open]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || !safeguarding) return;

    setSubmitting(true);
    setError("");

    try {
      await submitApplication("Volunteer application", {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        location: location.trim(),
        role,
        availability: availability.trim(),
        message: message.trim(),
        safeguarding: "Accepted age or guardian consent requirement and safeguarding guidelines",
      });

      setSent(true);
      setName("");
      setEmail("");
      setPhone("");
      setLocation("");
      setRole(site.volunteerRoles[0]);
      setAvailability("");
      setMessage("");
      setSafeguarding(false);
    } catch {
      setError("We couldn't confirm your submission. Your answers are still here. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={sent ? undefined : "Give your time"}
      title={sent ? "Application received" : "Join the first team"}
      maxWidth={sent ? "max-w-md" : "max-w-xl"}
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
                Thank you for volunteering.
              </strong>
              Afrifemfirst will follow up at the email address you provided.
            </p>
          </div>
          <Button onClick={onClose} className="w-full">
            Done
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="volunteer-name" className="field-label">
                Your name
              </label>
              <input
                id="volunteer-name"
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
              <label htmlFor="volunteer-email" className="field-label">
                Email
              </label>
              <input
                id="volunteer-email"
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
              <label htmlFor="volunteer-phone" className="field-label">
                Phone <span className="normal-case tracking-normal text-muted-soft">(optional)</span>
              </label>
              <input
                id="volunteer-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+234..."
                className="field"
                autoComplete="tel"
              />
            </div>
            <div>
              <label htmlFor="volunteer-location" className="field-label">
                City / state
              </label>
              <input
                id="volunteer-location"
                type="text"
                required
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Lagos, Nigeria"
                className="field"
                autoComplete="address-level2"
              />
            </div>
          </div>

          <div>
            <label htmlFor="volunteer-role" className="field-label">
              Where do you want to help?
            </label>
            <select
              id="volunteer-role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="field"
            >
              {site.volunteerRoles.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
              <option value="Something else">Something else</option>
            </select>
          </div>

          <div>
            <label htmlFor="volunteer-availability" className="field-label">
              Availability
            </label>
            <input
              id="volunteer-availability"
              type="text"
              value={availability}
              onChange={(event) => setAvailability(event.target.value)}
              placeholder="e.g. weekends or 4 hours a month"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="volunteer-message" className="field-label">
              A little about you <span className="normal-case tracking-normal text-muted-soft">(optional)</span>
            </label>
            <textarea
              id="volunteer-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Your skills, experience, or why this work matters to you."
              className="field min-h-24 resize-y"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-hairline bg-soft p-4">
            <input
              type="checkbox"
              required
              checked={safeguarding}
              onChange={(event) => setSafeguarding(event.target.checked)}
              className="mt-0.5 h-4 w-4 accent-coral-deep"
            />
            <span className="text-[0.75rem] leading-relaxed text-body">
              I am 18 or older, or I will provide guardian consent before
              working directly with girls. I agree to follow Afrifemfirst's
              safeguarding and confidentiality guidelines.
            </span>
          </label>

          {error && <p role="alert" className="text-sm text-coral-deep">{error}</p>}
          <div className="flex justify-end border-t border-hairline pt-5">
            <Button
              type="submit"
              size="lg"
              disabled={!safeguarding || submitting}
              className="group sm:min-w-52"
            >
              {submitting ? "Submitting…" : "Submit application"}
              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Button>
          </div>

          <p className="flex items-start gap-2 text-[0.6875rem] leading-relaxed text-muted">
            <ShieldCheck
              size={14}
              strokeWidth={1.8}
              className="mt-0.5 shrink-0 text-coral-deep"
            />
            We take safeguarding seriously. Direct work with girls is subject to
            references and a short orientation.
          </p>
        </form>
      )}
    </Modal>
  );
}
