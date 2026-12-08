"use client";

import { useState, type FormEvent } from "react";
import { classLinks, subjects } from "@/lib/site-data";

const inputClass =
  "contact-field w-full rounded-lg border border-line bg-background px-4 py-3 text-sm text-ink outline-none transition placeholder:text-gray-500";
const labelClass = "block text-sm font-semibold text-ink";

export default function ContactForm({ email }: { email: string | null }) {
  const [mailtoLink, setMailtoLink] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const replyEmail = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const grade = String(data.get("grade") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const timeZone = String(data.get("timeZone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = [
      `Name: ${name}`,
      `Email: ${replyEmail}`,
      `Phone: ${phone || "Not provided"}`,
      `Grade: ${grade}`,
      `Subject: ${subject}`,
      `City or time zone: ${timeZone}`,
      "",
      message,
    ].join("\n");

    const link = `mailto:${email}?subject=${encodeURIComponent(
      `Trial class enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    setMailtoLink(link);
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => {
        if (mailtoLink) setMailtoLink("");
      }}
      className="surface-card p-6 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className={`mt-2 ${inputClass}`}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className={`mt-2 ${inputClass}`}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Optional"
            className={`mt-2 ${inputClass}`}
          />
        </div>
        <div>
          <label htmlFor="grade" className={labelClass}>
            Class / Grade / Year
          </label>
          <select
            id="grade"
            name="grade"
            required
            defaultValue=""
            className={`mt-2 ${inputClass}`}
          >
            <option value="" disabled>
              Select a level
            </option>
            {[...classLinks.map((item) => item.label), "Higher Education", "Other school year"].map(
              (grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ),
            )}
          </select>
        </div>
        <div>
          <label htmlFor="timeZone" className={labelClass}>City or time zone</label>
          <input
            id="timeZone"
            name="timeZone"
            type="text"
            required
            placeholder="e.g. Toronto or Eastern Time"
            className={`mt-2 ${inputClass}`}
          />
        </div>
        <div>
          <label htmlFor="subject" className={labelClass}>
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            required
            defaultValue=""
            className={`mt-2 ${inputClass}`}
          >
            <option value="" disabled>
              Select a subject
            </option>
            {[...subjects, "Other"].map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Tell us about your learning goals
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Share the school topic, two preferred times and what you’d like help with."
            className={`mt-2 resize-y ${inputClass}`}
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 site-button disabled:cursor-not-allowed disabled:opacity-60"
        disabled={!email}
        aria-describedby="enquiry-method"
      >
        Prepare enquiry email
      </button>
      <p id="enquiry-method" className="mt-3 text-sm leading-6 text-muted">
        {email ? "Prepare the draft, then open it in your email app to send your enquiry." : "Email enquiries are temporarily unavailable."}
      </p>
      {mailtoLink ? (
        <p role="status" className="mt-4 text-sm leading-7 text-muted">
          Your enquiry is ready.{" "}
          <a href={mailtoLink} className="font-medium text-ink underline">
            Open the email draft
          </a>
        </p>
      ) : null}
    </form>
  );
}
