import { useEffect, useRef } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  AtSign,
  CheckCircle2,
  ChevronDown,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";
import { site } from "@/data/site";

const FORMSPREE_FORM_ID = "mjyrvrqb";

const PROJECT_TYPES = [
  ...services.map((service) => service.title),
  "Something else",
  "Not sure yet",
];

const RequiredMark = () => (
  <span className="project-form__required" aria-hidden="true">
    *
  </span>
);

export function ProjectInquiry() {
  const [state, handleSubmit, resetForm] = useForm(FORMSPREE_FORM_ID);
  const statusRef = useRef(null);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (!state.succeeded) return;
    statusRef.current?.focus();
  }, [state.succeeded]);

  const formErrors = state.errors ? state.errors.getFormErrors() : [];

  const hasFieldError = (field) =>
    Boolean(state.errors && state.errors.getFieldErrors(field).length > 0);

  return (
    <section
      id="start-project"
      className="project page-first"
      aria-labelledby="project-title"
    >
      <div className="project__arcs" aria-hidden="true" />

      <div className="container-kk relative z-10">
        <div className="project__head">
          <Reveal>
            <span className="eyebrow text-teal-dark">Start a project</span>
          </Reveal>

          <Reveal delay={80}>
            <h1 id="project-title" className="display project__title">
              Tell us what you&apos;re{" "}
              <em className="serif-accent project__title-accent">
                imagining.
              </em>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="project__lede">
              Share the shape of the idea — the brand, the audience, the
              deadline, the feeling you want people to walk away with. A few
              clear details help us reply with a direction instead of another
              questionnaire.
            </p>
          </Reveal>
        </div>

        <div className="project__grid">
          <Reveal className="project__form-card" delay={180}>
            <div className="project__form-head">
              <span className="project__form-icon" aria-hidden="true">
                <Send size={18} />
              </span>

              <div>
                <h2 id="project-form-title" className="project__form-title">
                  Project inquiry
                </h2>
                <p className="project__form-subtitle">
                  Tell us about the work. We usually reply within 1–2 working
                  days.
                </p>
              </div>
            </div>

            {state.succeeded ? (
              <div
                ref={statusRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="project-form__success"
              >
                <span className="project-form__success-icon" aria-hidden="true">
                  <CheckCircle2 size={22} />
                </span>
                <h3 className="project-form__success-title">
                  Inquiry received
                </h3>
                <p className="project-form__success-copy">
                  Thank you — your inquiry is in. We&apos;ll read through the
                  details and reply within 1–2 working days.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={resetForm}
                >
                  Send another inquiry
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="project-form"
                aria-labelledby="project-form-title"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="New project inquiry — Kenvas Kreatives"
                />
                <input
                  type="hidden"
                  name="source"
                  value="Kenvas Kreatives website — Start a Project"
                />
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  className="project-form__honey"
                  aria-hidden="true"
                />

                <div className="project-form__row">
                  <div className="project-form__field">
                    <label htmlFor="name" className="project-form__label">
                      Full name <RequiredMark />
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      aria-required="true"
                      autoComplete="name"
                      placeholder="Your full name"
                      className="project-form__control"
                      aria-invalid={hasFieldError("name")}
                      aria-describedby={
                        hasFieldError("name") ? "name-error" : undefined
                      }
                    />
                    <ValidationError
                      field="name"
                      errors={state.errors}
                      id="name-error"
                      className="project-form__error"
                    />
                  </div>

                  <div className="project-form__field">
                    <label htmlFor="email" className="project-form__label">
                      Email address <RequiredMark />
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="your.email@example.com"
                      className="project-form__control"
                      aria-invalid={hasFieldError("email")}
                      aria-describedby={
                        hasFieldError("email") ? "email-error" : undefined
                      }
                    />
                    <ValidationError
                      field="email"
                      errors={state.errors}
                      id="email-error"
                      className="project-form__error"
                    />
                  </div>
                </div>

                <div className="project-form__row">
                  <div className="project-form__field">
                    <label
                      htmlFor="project_type"
                      className="project-form__label"
                    >
                      Project type
                    </label>
                    <div className="project-form__select">
                      <select
                        id="project_type"
                        name="project_type"
                        defaultValue=""
                        className="project-form__control"
                      >
                        <option value="">Select a project type</option>
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={16} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="project-form__field">
                    <label
                      htmlFor="budget_range"
                      className="project-form__label"
                    >
                      Budget range{" "}
                      <span className="project-form__optional">Optional</span>
                    </label>
                    <input
                      id="budget_range"
                      name="budget_range"
                      type="text"
                      placeholder="e.g. ₱10,000 – ₱30,000"
                      className="project-form__control"
                    />
                  </div>
                </div>

                <div className="project-form__field">
                  <label htmlFor="subject" className="project-form__label">
                    Subject <RequiredMark />
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    aria-required="true"
                    placeholder="A one-line summary of the project"
                    className="project-form__control"
                    aria-invalid={hasFieldError("subject")}
                    aria-describedby={
                      hasFieldError("subject") ? "subject-error" : undefined
                    }
                  />
                  <ValidationError
                    field="subject"
                    errors={state.errors}
                    id="subject-error"
                    className="project-form__error"
                  />
                </div>

                <div className="project-form__field">
                  <label htmlFor="message" className="project-form__label">
                    Message <RequiredMark />
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    aria-required="true"
                    placeholder="What are you making, who is it for, and when do you need it? References and links are welcome."
                    className="project-form__control project-form__control--textarea"
                    aria-invalid={hasFieldError("message")}
                    aria-describedby={
                      hasFieldError("message") ? "message-error" : undefined
                    }
                  />
                  <ValidationError
                    field="message"
                    errors={state.errors}
                    id="message-error"
                    className="project-form__error"
                  />
                </div>

                {formErrors.length > 0 && !state.submitting && (
                  <div
                    role="alert"
                    className="project-form__banner project-form__banner--error"
                  >
                    <AlertCircle size={19} aria-hidden="true" />
                    <p>
                      Something went wrong while sending your inquiry. Please try
                      again in a moment, or email us directly at{" "}
                      <a href={`mailto:${site.email}`}>{site.email}</a>.
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="green"
                  size="lg"
                  className="project-form__submit"
                  disabled={state.submitting}
                  aria-busy={state.submitting}
                >
                  {state.submitting ? (
                    <>
                      <Loader2
                        size={18}
                        className="project-form__spinner"
                        aria-hidden="true"
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send inquiry
                      <Send size={16} aria-hidden="true" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </Reveal>

          <Reveal className="project__aside" delay={240}>
            <div className="project__aside-card">
              <p className="project__aside-eyebrow">Prefer email?</p>

              <a
                className="project__email"
                href={`mailto:${site.email}?subject=Project%20inquiry%20%E2%80%94%20Kenvas%20Kreatives`}
              >
                <Mail size={15} aria-hidden="true" />
                {site.email}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <p className="project__aside-copy">
                Send a note directly if the form is not your thing. A few
                details and any links help us reply with something useful.
              </p>

              <div className="project__meta">
                <div className="project__meta-row">
                  <Clock size={16} aria-hidden="true" />
                  <div>
                    <span>Response time</span>
                    <strong>Usually 1–2 working days</strong>
                  </div>
                </div>

                <div className="project__meta-row">
                  <MapPin size={16} aria-hidden="true" />
                  <div>
                    <span>Based in</span>
                    <strong>Philippines · working worldwide</strong>
                  </div>
                </div>

                <div className="project__meta-row">
                  <Sparkles size={16} aria-hidden="true" />
                  <div>
                    <span>Availability</span>
                    <strong>Open for select projects</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="project__aside-card">
              <p className="project__aside-eyebrow">What happens next</p>

              <ol className="project__steps">
                <li className="project__step">
                  <span className="project__step-num" aria-hidden="true">
                    01
                  </span>
                  <div>
                    <strong>You share the brief</strong>
                    <p>
                      Fill in what you know. Rough ideas, references, and links
                      are all welcome.
                    </p>
                  </div>
                </li>

                <li className="project__step">
                  <span className="project__step-num" aria-hidden="true">
                    02
                  </span>
                  <div>
                    <strong>We reply with a direction</strong>
                    <p>
                      You&apos;ll get a note on fit, scope, and the next step —
                      usually within 1–2 working days.
                    </p>
                  </div>
                </li>

                <li className="project__step">
                  <span className="project__step-num" aria-hidden="true">
                    03
                  </span>
                  <div>
                    <strong>We make it real</strong>
                    <p>
                      Once the scope is clear, we set the timeline and get to
                      work.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="project__socials">
              <span className="project__socials-label">Follow along</span>

              <div className="project__socials-links">
                <Button
                  as="a"
                  variant="outline"
                  size="sm"
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Kenvas Kreatives on Instagram (opens in a new tab)"
                >
                  <Instagram size={15} aria-hidden="true" />
                  Instagram
                </Button>

                <Button
                  as="a"
                  variant="outline"
                  size="sm"
                  href={site.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Kenvas Kreatives on Threads (opens in a new tab)"
                >
                  <AtSign size={15} aria-hidden="true" />
                  Threads
                </Button>

                <Button
                  as="a"
                  variant="outline"
                  size="sm"
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Kenvas Kreatives on Facebook (opens in a new tab)"
                >
                  <Facebook size={15} aria-hidden="true" />
                  Facebook
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
