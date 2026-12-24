import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Flower2,
  ScanFace,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { bookingRequestSchema } from "@/lib/booking-schema";
import { filterTreatments, treatmentFilters, treatments } from "@/lib/treatments";
import type { TreatmentFilter } from "@/lib/treatments";

const clinicName = "Aurelle Aesthetics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${clinicName} | Precision Aesthetics` },
      {
        name: "description",
        content:
          "Physician-led medical aesthetics, thoughtfully tailored to your features and goals.",
      },
      { property: "og:title", content: `${clinicName} | Precision Aesthetics` },
      {
        property: "og:description",
        content:
          "Physician-led medical aesthetics, thoughtfully tailored to your features and goals.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const faqs = [
  {
    question: "What happens during a consultation?",
    answer:
      "We’ll discuss your concerns, medical history, and goals, then review which options may be suitable. No treatment is recommended before an individual assessment.",
  },
  {
    question: "How do I choose the right treatment?",
    answer:
      "You don’t need to decide before you meet. Your clinician can talk through the available options and help shape a plan around your needs.",
  },
  {
    question: "Will I need time to recover?",
    answer:
      "Downtime depends on the treatment and the individual. Your clinician will discuss expected recovery and aftercare before you decide.",
  },
  {
    question: "When will I see results?",
    answer:
      "Timing and results vary. Your clinician will explain what to expect for a treatment and whether more than one visit may be relevant.",
  },
  {
    question: "Is submitting the form a confirmed appointment?",
    answer:
      "No. It sends a consultation request for review; your visit is arranged after availability and next steps are discussed with the clinic.",
  },
];

type BookingState =
  | { status: "idle" | "sending" }
  | { status: "success" | "error"; message: string };

function Index() {
  const [activeFilter, setActiveFilter] = useState<TreatmentFilter>("All");
  const [service, setService] = useState("");
  const [bookingState, setBookingState] = useState<BookingState>({ status: "idle" });
  const visibleTreatments = filterTreatments(activeFilter);
  const isSending = bookingState.status === "sending";

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsedRequest = bookingRequestSchema.safeParse({
      name: formData.get("name"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      notes: formData.get("notes"),
      consent: formData.get("consent") === "on",
    });

    if (!parsedRequest.success) {
      const firstIssue = parsedRequest.error.issues[0];
      setBookingState({
        status: "error",
        message: firstIssue?.message ?? "Please check the form and try again.",
      });
      return;
    }

    setBookingState({ status: "sending" });

    try {
      const response = await fetch("/api/booking-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsedRequest.data),
      });
      const result: unknown = await response.json().catch(() => null);
      const errorMessage =
        typeof result === "object" &&
        result !== null &&
        "error" in result &&
        typeof result.error === "string"
          ? result.error
          : "We couldn’t send your request. Please try again later.";

      if (!response.ok) {
        setBookingState({ status: "error", message: errorMessage });
        return;
      }

      setBookingState({
        status: "success",
        message: "Your consultation request has been sent to the clinic.",
      });
    } catch {
      setBookingState({
        status: "error",
        message: "We couldn’t send your request. Please try again later.",
      });
    }
  }

  return (
    <div className="page-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand-lockup" href="#top" aria-label={`${clinicName} home`}>
            <span className="brand-name">{clinicName}</span>
            <span className="brand-caption">Medical aesthetics</span>
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#process">Our approach</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="button button-small button-primary site-book-link" href="#book">
            Book <ArrowRight aria-hidden="true" size={15} />
          </a>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section page-width" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Physician-led medical aesthetics</p>
            <h1 className="display-heading" id="hero-title">
              Precision Aesthetics.
              <span>Natural Proportions.</span>
            </h1>
            <p className="hero-subcopy">
              Physician-led care, thoughtfully tailored to your features and goals.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#book">
                Book Consultation <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="button button-text" href="#services">
                Explore services <ArrowDownRight aria-hidden="true" size={17} />
              </a>
            </div>
            <div className="trust-badges" aria-label="Care principles">
              <span><ShieldCheck aria-hidden="true" size={16} /> Physician-led</span>
              <span><ScanFace aria-hidden="true" size={16} /> Your features, first</span>
              <span><ClipboardCheck aria-hidden="true" size={16} /> A plan made for you</span>
            </div>
          </div>

          <div className="hero-art" aria-label="A calm, considered approach to aesthetic care">
            <div className="hero-art-sun" />
            <div className="hero-orbit hero-orbit-outer" />
            <div className="hero-orbit hero-orbit-inner" />
            <div className="hero-art-center">
              <span className="hero-art-icon"><Flower2 aria-hidden="true" size={30} strokeWidth={1.3} /></span>
              <span className="hero-art-kicker">A considered approach</span>
              <span className="hero-art-title">Subtle, personal, you.</span>
              <span className="hero-art-rule" />
              <span className="hero-art-note">Every plan begins with a conversation.</span>
            </div>
            <span className="hero-art-stamp hero-art-stamp-top">Care, with intention</span>
            <span className="hero-art-stamp hero-art-stamp-bottom"><Sparkles aria-hidden="true" size={14} /> Individual by design</span>
          </div>
        </section>

        <section className="services-section section-pad" id="services" aria-labelledby="services-title">
          <div className="page-width">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> Treatments</p>
                <h2 className="section-heading" id="services-title">A thoughtful edit of<br />aesthetic treatments.</h2>
              </div>
              <p className="section-intro">
                Explore the possibilities. Your clinician will help determine what feels right for you.
              </p>
            </div>

            <div className="filter-list" role="group" aria-label="Filter treatments by category">
              {treatmentFilters.map((filter) => (
                <button
                  aria-pressed={activeFilter === filter}
                  className={`filter-pill${activeFilter === filter ? " is-active" : ""}`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="treatment-grid" aria-live="polite">
              {visibleTreatments.map((treatment) => (
                <article className="treatment-card" key={treatment.title}>
                  <div className="treatment-card-top">
                    <span className="treatment-icon"><Sparkles aria-hidden="true" size={18} strokeWidth={1.6} /></span>
                    <span className="treatment-category">{treatment.category}</span>
                  </div>
                  <h3>{treatment.title}</h3>
                  <p>{treatment.summary}</p>
                  <span className="downtime-tag">{treatment.downtime}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="process" aria-labelledby="process-title">
          <div className="page-width">
            <div className="process-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> The process</p>
              <h2 className="section-heading" id="process-title">Considered care,<br />from first hello to aftercare.</h2>
            </div>
            <div className="process-grid">
              <article className="process-step">
                <span className="process-number">01</span>
                <h3>Consult</h3>
                <p>Share what matters to you and discuss your medical history and goals.</p>
              </article>
              <article className="process-step">
                <span className="process-number">02</span>
                <h3>Custom Plan</h3>
                <p>Review suitable options and agree on a plan that feels considered and personal.</p>
              </article>
              <article className="process-step">
                <span className="process-number">03</span>
                <h3>Procedure</h3>
                <p>If appropriate, your treatment is carried out with your plan and consent in mind.</p>
              </article>
              <article className="process-step">
                <span className="process-number">04</span>
                <h3>Aftercare</h3>
                <p>Leave with guidance for your next steps and any recommended follow-up.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="faq-booking-section section-pad" aria-label="Frequently asked questions and consultation booking">
          <div className="page-width faq-booking-grid">
            <div className="faq-column" id="faq">
              <p className="eyebrow"><span className="eyebrow-line" /> A few helpful details</p>
              <h2 className="section-heading">Good to know.</h2>
              <div className="faq-list">
                {faqs.map((faq) => (
                  <details className="faq-item" key={faq.question}>
                    <summary>
                      <span>{faq.question}</span>
                      <ChevronDown aria-hidden="true" className="faq-chevron" size={19} />
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>

            <section className="booking-panel" id="book" aria-labelledby="booking-title">
              <p className="eyebrow"><span className="eyebrow-line" /> Begin with a conversation</p>
              <h2 className="section-heading" id="booking-title">Let’s talk about<br />what feels right.</h2>
              <p className="booking-intro">Send a consultation request and the clinic can review your preferences.</p>

              <form className="booking-form" onSubmit={submitBooking} noValidate>
                <div className="form-two-column">
                  <div className="form-field">
                    <label htmlFor="booking-name">Name</label>
                    <Input
                      autoComplete="name"
                      id="booking-name"
                      maxLength={100}
                      name="name"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="booking-phone">Phone</label>
                    <Input
                      autoComplete="tel"
                      id="booking-phone"
                      maxLength={30}
                      name="phone"
                      placeholder="Your phone number"
                      required
                      type="tel"
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="booking-service">Service of interest</label>
                  <Select name="service" onValueChange={setService} value={service}>
                    <SelectTrigger aria-label="Service of interest" className="booking-select" id="booking-service">
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {treatments.map((treatment) => (
                        <SelectItem key={treatment.title} value={treatment.title}>{treatment.title}</SelectItem>
                      ))}
                      <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="form-field">
                  <label htmlFor="booking-notes">Notes <span className="optional-label">Optional</span></label>
                  <Textarea
                    id="booking-notes"
                    maxLength={1000}
                    name="notes"
                    placeholder="Anything you’d like us to know?"
                    rows={3}
                  />
                  <span className="field-hint">Please don’t include urgent or highly sensitive medical details.</span>
                </div>
                <div className="consent-row">
                  <Checkbox aria-label="I agree to share my booking details with the clinic" id="booking-consent" name="consent" required value="on" />
                  <label htmlFor="booking-consent">I agree to share these details with the clinic so they can review my request.</label>
                </div>
                {bookingState.status === "error" && (
                  <p className="form-message form-message-error" role="alert">{bookingState.message}</p>
                )}
                {bookingState.status === "success" && (
                  <p className="form-message form-message-success" role="status">
                    <CheckCircle2 aria-hidden="true" size={17} /> {bookingState.message}
                  </p>
                )}
                <button className="button button-primary form-submit" disabled={isSending} type="submit">
                  {isSending ? "Sending request…" : "Send consultation request"}
                  {!isSending && <ArrowRight aria-hidden="true" size={17} />}
                </button>
                <p className="form-privacy-note">Your details are sent to the clinic’s configured booking service.</p>
              </form>
            </section>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="footer-brand" href="#top">{clinicName}</a>
          <p>Treatments and results vary by individual; all care begins with a physician consultation.</p>
          <a className="back-to-top" href="#top" aria-label="Back to top"><ArrowDownRight aria-hidden="true" size={16} /></a>
        </div>
      </footer>
    </div>
  );
}