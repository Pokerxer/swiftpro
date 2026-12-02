"use client";

import { useContactForm } from "@/hooks/useContactForm";
import Chevron from "@/components/home/Chevron";

/**
 * Contact form in the .fx look. Validation (Zod), submit state (Redux contact slice) and the POST to
 * /api/contact all come from useContactForm, unchanged.
 */
export default function ContactForm({ services }: { services: string[] }) {
  const { form, onSubmit, status, errorMessage, isSubmitted } = useContactForm();
  const { register, formState: { errors } } = form;
  const loading = status === "loading";

  const err = (name: keyof typeof errors) =>
    errors[name] ? <p className="err" id={`${name}-err`} role="alert">{errors[name]?.message}</p> : null;
  const a11y = (name: keyof typeof errors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="fields">
        <div className="field">
          <label htmlFor="name">Your name <i>*</i></label>
          <input id="name" type="text" autoComplete="name" placeholder="e.g. Amaka Obi" {...register("name")} {...a11y("name")} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="company">Company</label>
          <input id="company" type="text" autoComplete="organization" placeholder="Optional" {...register("company")} />
        </div>
        <div className="field">
          <label htmlFor="email">Email <i>*</i></label>
          <input id="email" type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" {...register("email")} {...a11y("email")} />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone <i>*</i></label>
          <input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="08031234567" {...register("phone")} {...a11y("phone")} />
          {err("phone")}
        </div>
        <div className="field full">
          <label htmlFor="service">What do you need help with? <i>*</i></label>
          <select id="service" defaultValue="" {...register("service")} {...a11y("service")}>
            <option value="" disabled>Choose a service</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          {err("service")}
        </div>
        <div className="field full">
          <label htmlFor="message">Message <i>*</i></label>
          <textarea id="message" placeholder="What's not working, or what would you like to build?" {...register("message")} {...a11y("message")} />
          {err("message")}
        </div>
      </div>
      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Sending…" : <>Send message <Chevron /></>}
        </button>
        <span className="meta">Fields marked * are required</span>
      </div>
      {isSubmitted && (
        <p className="notice ok" role="status">Thanks, your message has been sent. We&apos;ll get back to you soon.</p>
      )}
      {status === "error" && (
        <p className="notice bad" role="alert">
          Sorry, your message didn&apos;t send{errorMessage ? ` (${errorMessage})` : ""}. Please try again, or call or WhatsApp us.
        </p>
      )}
    </form>
  );
}
