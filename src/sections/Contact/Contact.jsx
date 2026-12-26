import { useEffect, useRef, useState } from "react";
import contact from "../../data/contact.js";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import useScrollReveal from "../../hooks/useScrollReveal.js";

import {
  COOLDOWN_MS,
  LIMITS,
  validateContact,
  whatsappUrl,
} from "../../utils/contact.js";
import { trackEvent } from "../../utils/analytics.js";

const EMPTY = { name: "", contact: "", message: "" };

export default function Contact() {
  const [mode, setMode] = useState("email");
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const headingRef = useScrollReveal();
  const formRef = useScrollReveal({ delay: 120 });
  const resetTimer = useRef(null);
  const pending = useRef(null);
  const nextAttempt = useRef(0);
  const sending = status === "sending";

  useEffect(
    () => () => {
      clearTimeout(resetTimer.current);
      pending.current?.abort();
    },
    [],
  );

  function resetStatus() {
    clearTimeout(resetTimer.current);
    setStatus("idle");
  }

  function succeed() {
    setStatus("success");
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus("idle"), 4000);
  }

  function updateField(field, value) {
    setValues((old) => ({ ...old, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((old) => ({ ...old, [field]: undefined, form: undefined }));
    }
    resetStatus();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (pending.current) return;
    const form = e.currentTarget;
    if (form.elements.namedItem("_gotcha").value) return;
    const issues = validateContact(mode, values);
    setErrors(issues);
    const [first] = Object.keys(issues);
    if (first) {
      form.querySelector("#cf-" + first)?.focus();
      return;
    }

    if (mode === "whatsapp") {
      const url = whatsappUrl(contact.whatsappNumber, values);
      window.open(url, "_blank", "noopener,noreferrer");
      trackEvent("whatsapp-open");
      // Keep the draft if the browser blocks the new window.
      succeed();
      return;
    }

    if (Date.now() < nextAttempt.current) {
      const seconds = Math.ceil((nextAttempt.current - Date.now()) / 1000);
      setErrors({
        form: "Please wait " + seconds + " seconds before sending again.",
      });
      return;
    }

    const controller = new AbortController();
    pending.current = controller;
    const timeout = setTimeout(() => controller.abort(), 15000);
    setStatus("sending");
    const body = new FormData();
    body.set("name", values.name.trim());
    body.set("email", values.contact.trim());
    body.set("message", values.message.trim());
    body.set("_gotcha", "");
    try {
      const response = await fetch(contact.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        signal: controller.signal,
      });
      if (response.ok) {
        nextAttempt.current = Date.now() + COOLDOWN_MS;
        setValues(EMPTY);
        succeed();
        trackEvent("contact-accepted");
      } else if (response.status === 429) {
        nextAttempt.current = Date.now() + COOLDOWN_MS;
        setErrors({
          form: "Too many requests. Wait at least 30 seconds before trying again.",
        });
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
      pending.current = null;
    }
  }

  const submitLabel = {
    idle: mode === "email" ? "Send Message" : "Continue on WhatsApp",
    sending: "Sending…",
    success: mode === "email" ? "Sent!" : "Continue on WhatsApp",
    error: "Try Again",
  }[status];

  const submitIcon = {
    idle:
      mode === "email" ? "fa-solid fa-paper-plane" : "fa-brands fa-whatsapp",
    sending: "fa-solid fa-spinner fa-spin",
    success: "fa-solid fa-check",
    error: "fa-solid fa-rotate-right",
  }[status];

  return (
    <section id="contact" className="section-y bg-cream-soft/60">
      <div className="container-custom">
        <div ref={headingRef} className="opacity-0">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something"
            description={`Based in ${contact.location}. Prefer email or WhatsApp - pick whichever's easier for you.`}
          />
        </div>

        <div ref={formRef} className="mx-auto mt-10 max-w-xl opacity-0">
          <div className="mb-6 flex gap-2 rounded-full bg-white/60 p-1.5">
            {["email", "whatsapp"].map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                disabled={sending}
                onClick={() => {
                  if (m === mode) return;
                  resetStatus();
                  setMode(m);
                  setValues((old) => ({ ...old, contact: "" }));
                  setErrors({});
                }}
                className={`flex-1 whitespace-nowrap rounded-full px-2 min-[375px]:px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  mode === m
                    ? "bg-teal text-cream"
                    : "text-ink-soft hover:text-teal"
                }`}
              >
                <i
                  className={
                    m === "email"
                      ? "fa-solid fa-envelope"
                      : "fa-brands fa-whatsapp"
                  }
                  aria-hidden="true"
                />{" "}
                {m === "email" ? "Email" : "WhatsApp"}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            aria-busy={sending}
            noValidate
            className="flex flex-col gap-4"
          >
            <input
              className="hidden"
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <div>
              <label
                htmlFor="cf-name"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Name
              </label>
              <input
                id="cf-name"
                required
                readOnly={sending}
                autoComplete="name"
                maxLength={LIMITS.name}
                name="name"
                type="text"
                value={values.name}
                onChange={(e) => updateField("name", e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "cf-name-error" : undefined}
                className={`w-full rounded-xl border bg-white/80 px-4 py-3 text-base sm:text-sm placeholder:text-ink-soft transition-colors focus:border-teal ${
                  errors.name ? "border-red-700" : "border-ink/50"
                }`}
              />
              {errors.name && (
                <p
                  id="cf-name-error"
                  className="mt-1 text-xs font-medium text-red-800"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="cf-contact"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                {mode === "email" ? "Email" : "WhatsApp Number"}
              </label>
              <input
                id="cf-contact"
                required
                readOnly={sending}
                autoComplete={mode === "email" ? "email" : "tel"}
                maxLength={LIMITS[mode]}
                name={mode === "email" ? "email" : "phone"}
                type={mode === "email" ? "email" : "tel"}
                placeholder={
                  mode === "email" ? "you@example.com" : "+92 300 1234567"
                }
                value={values.contact}
                onChange={(e) => updateField("contact", e.target.value)}
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={
                  errors.contact ? "cf-contact-error" : undefined
                }
                className={`w-full rounded-xl border bg-white/80 px-4 py-3 text-base sm:text-sm placeholder:text-ink-soft transition-colors focus:border-teal ${
                  errors.contact ? "border-red-700" : "border-ink/50"
                }`}
              />
              {errors.contact && (
                <p
                  id="cf-contact-error"
                  className="mt-1 text-xs font-medium text-red-800"
                >
                  {errors.contact}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="cf-message"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Message
              </label>
              <textarea
                id="cf-message"
                required
                readOnly={sending}
                minLength={10}
                maxLength={LIMITS.message}
                name="message"
                rows={5}
                value={values.message}
                onChange={(e) => updateField("message", e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "cf-message-error" : undefined
                }
                className={`w-full resize-none rounded-xl border bg-white/80 px-4 py-3 text-base sm:text-sm placeholder:text-ink-soft transition-colors focus:border-teal ${
                  errors.message ? "border-red-700" : "border-ink/50"
                }`}
              />
              {errors.message && (
                <p
                  id="cf-message-error"
                  className="mt-1 text-xs font-medium text-red-800"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              aria-live="polite"
              disabled={sending || (status === "success" && mode === "email")}
              className={`mt-2 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-cream shadow-soft transition-all duration-300 disabled:cursor-default ${
                status === "success"
                  ? "bg-teal-dark"
                  : "bg-teal hover:bg-teal-dark"
              }`}
            >
              <i className={submitIcon} aria-hidden="true" />
              {submitLabel}
            </button>

            <div role="status" aria-live="polite">
              {errors.form && (
                <p className="text-sm font-medium text-red-800">
                  {errors.form}
                </p>
              )}
              {status === "success" && mode === "email" && (
                <p className="sr-only">Message submitted successfully.</p>
              )}
              {status === "success" && mode === "whatsapp" && (
                <p className="text-sm font-medium text-teal">
                  Press Send in WhatsApp to finish. If it did not open, allow
                  pop-ups and try again.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm font-medium text-red-800">
                  Unable to confirm delivery. Your draft is still here. Please
                  try again.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
