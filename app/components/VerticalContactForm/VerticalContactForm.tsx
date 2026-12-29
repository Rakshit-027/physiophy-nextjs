"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

export interface VerticalContactFormProps {
  theme: "herr-health" | "agewell";
  brandName: string;
  options: { label: string; value: string }[];
  showVisitType?: boolean;
}

export default function VerticalContactForm({
  theme,
  brandName,
  options,
  showVisitType = false,
}: VerticalContactFormProps) {
  const isHerr = theme === "herr-health";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [concern, setConcern] = useState(options[0]?.value ?? "");
  const [visitType, setVisitType] = useState("In-Clinic (Dhantoli)");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck) return;

    if (!WEB3FORMS_ACCESS_KEY) {
      setErrorMessage(
        "Contact form key is not configured yet. Please call +91 99701 27614."
      );
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const details = [
      `Brand: ${brandName}`,
      showVisitType ? `Preferred Visit: ${visitType}` : null,
      concern ? `Care Area: ${concern}` : null,
      message.trim()
        ? `\nMessage:\n${message.trim()}`
        : "\nRequested a consultation callback.",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `${brandName} Callback Request from ${name} (${phone})`,
          from_name: `${brandName} — PhysioPhy`,
          name: name.trim(),
          phone: phone.trim(),
          ...(email.trim() ? { email: email.trim() } : {}),
          message: details,
          botcheck: "",
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        setSubmitted(true);
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      } else {
        setErrorMessage(
          result.message ||
            "Could not send your request. Please call +91 99701 27614."
        );
      }
    } catch {
      setErrorMessage(
        "Network error while sending. Please call +91 99701 27614 or try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Theme tokens
  const labelClass = isHerr
    ? "block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#CFC9BC] mb-1.5"
    : "block text-[13px] font-semibold text-[#EAF2EA] mb-1.5";

  const inputClass = isHerr
    ? "w-full rounded-xl bg-[#1D1C1A] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D24B3E] focus:ring-2 focus:ring-[#D24B3E]/30 transition-colors"
    : "w-full rounded-xl bg-white/10 border border-[#FAF7F0]/25 px-4 py-3 text-[15px] text-[#FAF7F0] placeholder:text-[#D5E1D6]/65 focus:outline-none focus:border-[#D6AE70] focus:ring-2 focus:ring-[#D6AE70]/35 transition-colors";

  const selectOptionClass = isHerr
    ? "bg-[#1D1C1A] text-white"
    : "bg-[#294D3A] text-[#FAF7F0]";

  const submitBtnClass = isHerr
    ? "w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#D24B3E] text-white text-sm font-semibold hover:bg-[#B93F33] disabled:opacity-60 transition-colors cursor-pointer shadow-[0_12px_28px_-12px_rgba(210,75,62,0.8)]"
    : "w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#D6AE70] text-[#294D3A] text-[15.5px] font-bold hover:bg-[#E2BE84] disabled:opacity-60 transition-colors cursor-pointer";

  if (submitted) {
    return (
      <div
        role="status"
        className={`rounded-2xl p-6 text-center space-y-3 border ${
          isHerr
            ? "bg-[#1D1C1A] border-[#28633C] text-white"
            : "bg-white/10 border-[#D6AE70]/50 text-[#FAF7F0]"
        }`}
      >
        <CheckCircle2
          className={`w-10 h-10 mx-auto ${
            isHerr ? "text-[#7DD39E]" : "text-[#D6AE70]"
          }`}
        />
        <h4
          className={`text-lg font-bold ${
            isHerr ? "font-hh-display uppercase" : "font-lora"
          }`}
        >
          Request Received
        </h4>
        <p
          className={`text-sm leading-relaxed ${
            isHerr ? "text-[#CFC9BC]" : "text-[#DCE6DC]"
          }`}
        >
          Thank you for reaching out to {brandName}. Our team will call you back
          shortly during clinic hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className={`mt-2 inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
            isHerr
              ? "border border-white/25 text-white hover:border-[#FD9D82]"
              : "border border-[#D6AE70]/60 text-[#FAF7F0] hover:bg-white/10"
          }`}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
      {/* Honeypot spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${theme}-name`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`${theme}-name`}
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${theme}-phone`} className={labelClass}>
            Phone Number *
          </label>
          <input
            id={`${theme}-phone`}
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${theme}-email`} className={labelClass}>
            Email (optional)
          </label>
          <input
            id={`${theme}-email`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${theme}-concern`} className={labelClass}>
            {isHerr ? "Care Vertical" : "Care Pillar"}
          </label>
          <select
            id={`${theme}-concern`}
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            className={inputClass}
          >
            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className={selectOptionClass}
              >
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showVisitType && (
        <div>
          <label htmlFor={`${theme}-visit`} className={labelClass}>
            Preferred Consultation
          </label>
          <select
            id={`${theme}-visit`}
            value={visitType}
            onChange={(e) => setVisitType(e.target.value)}
            className={inputClass}
          >
            <option value="In-Clinic (Dhantoli)" className={selectOptionClass}>
              In-Clinic — Dhantoli Branch
            </option>
            <option value="In-Clinic (Kharbi)" className={selectOptionClass}>
              In-Clinic — Kharbi Branch
            </option>
            <option
              value="Home Visit Physiotherapy"
              className={selectOptionClass}
            >
              Home Visit Physiotherapy
            </option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor={`${theme}-message`} className={labelClass}>
          How can we help?
        </label>
        <textarea
          id={`${theme}-message`}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isHerr
              ? "Tell us briefly about your symptoms or preferred time..."
              : "Share your concern (knee pain, balance, arthritis) or preferred time..."
          }
          className={`${inputClass} resize-none`}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className={`flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs border ${
            isHerr
              ? "bg-[#D24B3E]/15 border-[#D24B3E]/50 text-[#FFD4CF]"
              : "bg-[#FBF0D9]/15 border-[#D6AE70]/50 text-[#FCE9C3]"
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button type="submit" disabled={isSubmitting} className={submitBtnClass}>
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending Request...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            {isHerr ? "Request Private Callback" : "Request a Callback"}
          </>
        )}
      </button>
    </form>
  );
}
