import { useState } from "react";
import { Link } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Label, PageIntro, Seo, useContent } from "../components/site";
import { ticketQuery, submitMutation } from "../queries/site";

export default function Contact() {
  const { services, privacy } = useContent();
  const ticket = useQuery(ticketQuery());
  const submit = useMutation(submitMutation());
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const requested = new URLSearchParams(window.location.search).get("service");
  const options = [
    ...services.map((s) => s.title),
    "Not sure yet",
    "Privacy request",
  ];
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!ticket.data) {
      setError("The secure form is not ready. Please retry.");
      return;
    }
    try {
      await submit.mutateAsync({
        name: String(data.get("name")),
        email: String(data.get("email")),
        phone: String(data.get("phone") ?? ""),
        company: String(data.get("company")),
        jobTitle: String(data.get("jobTitle") ?? ""),
        service: String(data.get("service")),
        challenge: String(data.get("challenge")),
        consent: true,
        consentText: privacy.consent,
        source:
          data.get("service") === "Privacy request" ? "privacy" : "contact",
        website: String(data.get("website") ?? ""),
        token: ticket.data.token,
      });
      setDone(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "We could not save your inquiry. Please try again.",
      );
      await ticket.refetch();
    }
  }
  return (
    <>
      <Seo
        title="Let’s talk"
        description="Start a conversation with Noesis Consultancy about your strategy, data, AI or operational challenge."
      />
      <PageIntro
        label="LET’S TALK"
        title="A good conversation."
        accent="A clearer next step."
        description="Tell us what you’re working through. We’ll use your inquiry to understand the challenge and explore whether we can help."
      />
      <section className="container contact-layout section">
        <aside>
          <Label>START WITH WHAT MATTERS</Label>
          <h2>
            Complexity is welcome.
            <br />
            <em>Jargon is optional.</em>
          </h2>
          <p>
            You don’t need a finished brief. Share your context, your questions
            and what a better outcome would look like.
          </p>
          <div className="contact-next">
            <h3>What happens next?</h3>
            <ol>
              <li>Your inquiry is securely saved.</li>
              <li>Authorized staff can review your challenge.</li>
              <li>We can follow up using the details you provide.</li>
            </ol>
          </div>
          <div className="security-note">
            <ShieldCheck size={20} />
            <p>
              Your details are used to respond to this inquiry. No automatic
              marketing enrollment.
            </p>
          </div>
          <p className="launch-note">
            Public email, phone and location: to be supplied by the site owner
            before launch.
          </p>
        </aside>
        <div className="contact-form-panel">
          {done ? (
            <div className="form-success" aria-live="polite">
              <CheckCircle2 size={44} />
              <Label>INQUIRY RECEIVED</Label>
              <h2>
                A clearer next step
                <br />
                starts here.
              </h2>
              <p>
                Your inquiry has been securely saved. No email confirmation is
                sent. Please keep reference <strong>{submit.data?.id}</strong>.
              </p>
              <button
                className="button"
                onClick={async () => {
                  setDone(false);
                  submit.reset();
                  await ticket.refetch();
                }}
              >
                Send another inquiry <ArrowUpRight size={17} />
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit}>
              <div className="form-heading">
                <h3>Tell us a little about you.</h3>
                <span>* Required fields</span>
              </div>
              <div className="form-grid">
                <label>
                  Full name *
                  <input
                    aria-label="Full name"
                    name="name"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Your name"
                  />
                </label>
                <label>
                  Work email *
                  <input
                    aria-label="Email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    placeholder="you@company.com"
                  />
                </label>
                <label>
                  Company / organization *
                  <input
                    aria-label="Company or organization"
                    name="company"
                    autoComplete="organization"
                    required
                    minLength={2}
                    maxLength={160}
                    placeholder="Company name"
                  />
                </label>
                <label>
                  Job title <span>(optional)</span>
                  <input
                    aria-label="Job title"
                    name="jobTitle"
                    autoComplete="organization-title"
                    maxLength={100}
                    placeholder="Your role"
                  />
                </label>
                <label>
                  Phone <span>(optional)</span>
                  <input
                    aria-label="Phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    placeholder="Include country code"
                  />
                </label>
                <label>
                  Service of interest *
                  <select
                    name="service"
                    required
                    defaultValue={
                      requested && options.includes(requested) ? requested : ""
                    }
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {options.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label className="full-width">
                  What challenge are you looking to solve? *
                  <textarea
                    aria-label="Challenge description"
                    name="challenge"
                    required
                    minLength={20}
                    maxLength={5000}
                    rows={5}
                    placeholder="A little context, your main question, and what you’d like to achieve…"
                  />
                  <small>
                    20–5,000 characters. Please don’t include sensitive or
                    confidential information.
                  </small>
                </label>
              </div>
              <div className="honeypot" aria-hidden="true">
                <label>
                  Website
                  <input
                    aria-label="Website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>
              <label className="consent-label">
                <input
                  type="checkbox"
                  aria-label="Consent to store and use my inquiry"
                  name="consent"
                  required
                />
                <span>
                  {privacy.consent}{" "}
                  <Link href="/privacy" target="_blank">
                    Read privacy notice <ArrowUpRight size={12} />
                  </Link>
                </span>
              </label>
              {ticket.isLoading && (
                <p aria-live="polite">Preparing your secure form…</p>
              )}
              {ticket.isError && (
                <div className="error" role="alert">
                  The secure form could not load.{" "}
                  <button type="button" onClick={() => ticket.refetch()}>
                    Retry
                  </button>
                </div>
              )}
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <button
                className="button"
                disabled={submit.isPending || !ticket.data}
                type="submit"
              >
                {submit.isPending
                  ? "Saving your inquiry…"
                  : "Send your inquiry"}
                <ArrowUpRight size={18} />
              </button>
              <small className="form-bottom">
                Securely stored. Reviewed by people. No automatic booking.
              </small>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
