"use client";
import { useRef, useState } from "react";
import { enquiryTypes, fields, validateQuote } from "@/lib/quote";
import { site } from "@/lib/site";

const inputs = [
  ["name", "Your name", { autoComplete: "name" }],
  ["company", "Company", { autoComplete: "organization" }],
  ["email", "Email", { type: "email", autoComplete: "email" }],
  ["phone", "Phone", { type: "tel", autoComplete: "tel" }],
  ["destination", "Destination (city and country)", {}],
  ["details", "What are you sending?", { hint: "Contents, number of pieces, approximate weight and size, and when it needs to go." }],
];

export default function QuoteForm() {
  const [state, setState] = useState({ status: "idle", errors: {} });
  const attempt = useRef(null);
  const busy = useRef(false);
  const { status, errors, message } = state;

  function showErrors(form, errs, text) {
    setState({ status: "invalid", errors: errs, message: text });
    const first = form.elements[Object.keys(errs)[0]];
    (first?.[0] ?? first)?.focus(); // radio groups come back as a list
  }

  async function submit(event) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    const { data, errors: errs } = validateQuote(body);
    if (Object.keys(errs).length) return showErrors(form, errs, "Please check the highlighted fields.");

    busy.current = true;
    setState({ status: "sending", errors: {} });
    try {
      // Keep the key for an unchanged retry. Edited details are a new request.
      const payload = JSON.stringify(data);
      if (attempt.current?.payload !== payload) {
        attempt.current = { id: crypto.randomUUID(), payload };
      }
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company_website: body.company_website, id: attempt.current.id }),
        signal: AbortSignal.timeout(20_000),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && result.ok) {
        attempt.current = null;
        setState({ status: "sent", errors: {} });
      } else if (result.errors) showErrors(form, result.errors, result.error);
      else setState({ status: "failed", errors: {}, message: result.error });
    } catch {
      setState({ status: "failed", errors: {}, message: "We couldn't reach the server." });
    } finally {
      busy.current = false;
    }
  }

  if (status === "sent") {
    return (
      <div className="notice ok" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <h3>Request received</h3>
        <p>Thank you. Your details have been saved. If it&apos;s urgent, call <a href={site.tel}>{site.phone}</a>.</p>
        <button type="button" className="button" onClick={() => setState({ status: "idle", errors: {} })}>Send another request</button>
      </div>
    );
  }

  return (
    <form method="post" action="/api/quote" onSubmit={submit} noValidate>
      <noscript><p className="notice bad">To request a quote, call <a href={site.tel}>{site.phone}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.</p></noscript>
      <fieldset className="field choices" aria-describedby={errors.type ? "type-error" : undefined}>
        <legend>What do you need help with?</legend>
        {enquiryTypes.map((type) => (
          <label key={type} className="choice">
            <input type="radio" name="type" value={type} required />
            {type}
          </label>
        ))}
        {errors.type && <p className="error" id="type-error">{errors.type}</p>}
      </fieldset>
      {inputs.map(([name, label, { hint, ...props }]) => {
        const [max, required] = fields[name];
        const Tag = name === "details" ? "textarea" : "input";
        const described = [hint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(" ");
        return (
          <div className="field" key={name}>
            <label htmlFor={name}>{label}{!required && <span> (optional)</span>}</label>
            {hint && <p className="hint" id={`${name}-hint`}>{hint}</p>}
            <Tag id={name} name={name} maxLength={max} required={required} rows={name === "details" ? 5 : undefined}
              aria-invalid={errors[name] ? true : undefined} aria-describedby={described || undefined} {...props} />
            {errors[name] && <p className="error" id={`${name}-error`}>{errors[name]}</p>}
          </div>
        );
      })}
      <div className="trap" aria-hidden="true">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <div role="alert">
        {status === "invalid" && <p className="notice bad">{message}</p>}
        {status === "failed" && (
          <p className="notice bad">
            {message || "We couldn't send your request."} What you typed is still here. Try again, call <a href={site.tel}>{site.phone}</a>, or email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
      <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send request"}</button>
      <p className="hint">We use these details only to answer your request. See our <a href="/privacy">privacy notice</a>.</p>
    </form>
  );
}
