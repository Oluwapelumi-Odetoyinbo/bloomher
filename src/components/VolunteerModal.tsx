import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail, ShieldCheck } from "lucide-react";
import { site } from "../content/site";
import { openMailto } from "../lib/format";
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = `Volunteer application — ${role}`;
    const body = [
      "Hello BloomHer,",
      "",
      "I would like to volunteer.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      `Location: ${location}`,
      `Role: ${role}`,
      `Availability: ${availability || "Not specified"}`,
      message ? `About me: ${message}` : "",
      "",
      "I confirm I am 18 or older, or I will provide guardian consent before working directly with girls.",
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
      eyebrow={sent ? "One more step" : "Give your time"}
      title={sent ? "Your application is ready" : "Join the first team"}
      maxWidth="max-w-xl"
    >
      {sent ? (
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-soft text-coral-deep">
            <Check size={22} strokeWidth={2} />
          </div>
          <p className="mt-5 text-sm leading-[1.75] text-body">
            Your email app should now be open with your volunteer application
            for <strong className="font-medium text-ink">{role}</strong>. Send
            it, and we will reply within five working days.
          </p>
          <div className="mt-5 rounded-xl border border-hairline bg-soft p-4 text-[0.8125rem] leading-relaxed text-body">
            If your email app did not open, write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-coral-deep link-underline"
            >
              {site.email}
            </a>{" "}
            with your name, location, and the role you are interested in.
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
              Edit application
            </Button>
          </div>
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
              placeholder="e.g. weekends, 4 hours a month, June outreach"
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
              className="mt-0.5 h-4 w-4 accent-[#a9583e]"
            />
            <span className="text-[0.75rem] leading-relaxed text-body">
              I am 18 or older, or I will provide guardian consent before
              working directly with girls. I agree to follow BloomHer's
              safeguarding and confidentiality guidelines.
            </span>
          </label>

          <div className="flex flex-col gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5 text-[0.6875rem] text-muted">
              <Mail size={13} />
              Opens your email app
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={!safeguarding}
              className="group sm:min-w-52"
            >
              Send application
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
