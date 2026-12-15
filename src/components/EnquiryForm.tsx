"use client";

import { useState, useId, useEffect } from "react";
import Link from "next/link";
import { SITE_INFO } from "@/lib/format";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface EnquiryFormProps {
  locale: Locale;
  dict: Dictionary;
  mode?: "general" | "property" | "valuation" | "service" | "rental";
  defaultTopic?: string;
  propertyTitle?: string;
  propertyRef?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  privacy?: string;
}

export function EnquiryForm({
  locale,
  dict,
  mode = "general",
  defaultTopic,
  propertyTitle,
  propertyRef,
}: EnquiryFormProps) {
  const formId = useId();
  const initialTopic = defaultTopic || dict.contact.pathways[0]?.id || "buy";

  const [topic, setTopic] = useState(initialTopic);

  useEffect(() => {
    if (mode !== "general") return;
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && dict.contact.pathways.some((p) => p.id === t)) {
      setTopic(t);
    }
  }, [mode, dict.contact.pathways]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [propertyType, setPropertyType] = useState(dict.collections[0]?.title || "");
  const [locationField, setLocationField] = useState("");
  const [message, setMessage] = useState(
    propertyTitle
      ? `${propertyTitle}${propertyRef ? ` (Ref. ${propertyRef})` : ""} — `
      : ""
  );
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedPayload, setValidatedPayload] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = dict.form.validationName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = dict.form.validationEmail;
    }
    if (message.trim().length < 10) next.message = dict.form.validationMessage;
    if (!privacyAccepted) next.privacy = dict.form.validationPrivacy;
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const topicLabel =
      dict.contact.pathways.find((p) => p.id === topic)?.label || topic;
    const lines = [
      propertyTitle
        ? `Property: ${propertyTitle}${propertyRef ? ` (Ref. ${propertyRef})` : ""}`
        : `Topic: ${topicLabel}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      country.trim() ? `Country: ${country.trim()}` : null,
      mode === "valuation" && propertyType ? `Property type: ${propertyType}` : null,
      mode === "valuation" && locationField.trim()
        ? `Location: ${locationField.trim()}`
        : null,
      `Message: ${message.trim()}`,
    ].filter(Boolean);

    setValidatedPayload(lines.join("\n"));
  };

  if (validatedPayload) {
    const subject = encodeURIComponent(
      propertyTitle
        ? `${SITE_INFO.brandName} · ${propertyTitle}`
        : `${SITE_INFO.brandName} · ${name.trim()}`
    );
    const body = encodeURIComponent(validatedPayload);
    const mailtoHref = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
    const waHref = `${SITE_INFO.whatsappHref}?text=${body}`;

    return (
      <div
        className="border border-[#D8DADC] bg-[#FAFAF8] p-6 rounded-[2px] space-y-5"
        role="status"
        aria-live="polite"
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#A12236]">
            {dict.form.integrationTitle}
          </p>
          <p className="text-sm leading-relaxed text-[#52575C]">
            {dict.form.integrationNotice}
          </p>
        </div>

        <div className="bg-white border border-[#E3E5E8] p-4 rounded-[2px]">
          <p className="text-xs font-medium text-[#52575C] mb-2">
            {dict.form.preparedSummaryLabel}
          </p>
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1E2226]">
            {validatedPayload}
          </pre>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center bg-[#A12236] hover:bg-[#841A1A] text-white text-sm font-medium px-5 py-3 rounded-[2px] transition-colors"
          >
            {dict.form.directEmailAction}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#1E2226] hover:bg-[#32373C] text-white text-sm font-medium px-5 py-3 rounded-[2px] transition-colors"
          >
            {dict.form.whatsappAction}
          </a>
          <button
            type="button"
            onClick={() => setValidatedPayload(null)}
            className="inline-flex items-center justify-center border border-[#D8DADC] bg-white hover:border-[#1E2226] text-[#1E2226] text-sm font-medium px-4 py-3 rounded-[2px] transition-colors cursor-pointer"
          >
            {dict.form.resetAction}
          </button>
        </div>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {hasErrors ? (
        <div
          role="alert"
          className="border border-[#A12236] bg-[#F7ECEE] text-[#841A1A] px-4 py-3 text-sm rounded-[2px]"
        >
          {dict.form.validationErrorBanner}
        </div>
      ) : null}

      {mode === "general" ? (
        <div>
          <label
            htmlFor={`${formId}-topic`}
            className="block text-xs font-medium text-[#1E2226] mb-1.5"
          >
            {dict.form.pathwayLabel}
          </label>
          <select
            id={`${formId}-topic`}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-white border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px] text-[#1E2226]"
          >
            {dict.contact.pathways.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block text-xs font-medium text-[#1E2226] mb-1.5"
          >
            {dict.form.nameLabel} *
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            className={`w-full h-11 px-3.5 text-sm bg-white border rounded-[2px] text-[#1E2226] ${
              errors.name ? "border-[#A12236]" : "border-[#D8DADC] focus:border-[#1E2226]"
            }`}
          />
          {errors.name ? (
            <p id={`${formId}-name-err`} className="mt-1 text-xs text-[#A12236]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="block text-xs font-medium text-[#1E2226] mb-1.5"
          >
            {dict.form.emailLabel} *
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            className={`w-full h-11 px-3.5 text-sm bg-white border rounded-[2px] text-[#1E2226] ${
              errors.email ? "border-[#A12236]" : "border-[#D8DADC] focus:border-[#1E2226]"
            }`}
          />
          {errors.email ? (
            <p id={`${formId}-email-err`} className="mt-1 text-xs text-[#A12236]">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${formId}-phone`}
            className="block text-xs font-medium text-[#1E2226] mb-1.5"
          >
            {dict.form.phoneLabel}
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-white border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px] text-[#1E2226]"
          />
        </div>

        <div>
          <label
            htmlFor={`${formId}-country`}
            className="block text-xs font-medium text-[#1E2226] mb-1.5"
          >
            {dict.form.countryLabel}
          </label>
          <input
            id={`${formId}-country`}
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-white border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px] text-[#1E2226]"
          />
        </div>
      </div>

      {mode === "valuation" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formId}-ptype`}
              className="block text-xs font-medium text-[#1E2226] mb-1.5"
            >
              {dict.form.propertyTypeLabel}
            </label>
            <select
              id={`${formId}-ptype`}
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full h-11 px-3.5 text-sm bg-white border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px] text-[#1E2226]"
            >
              {dict.collections.map((c) => (
                <option key={c.key} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor={`${formId}-loc`}
              className="block text-xs font-medium text-[#1E2226] mb-1.5"
            >
              {dict.form.locationFieldLabel}
            </label>
            <input
              id={`${formId}-loc`}
              type="text"
              value={locationField}
              onChange={(e) => setLocationField(e.target.value)}
              className="w-full h-11 px-3.5 text-sm bg-white border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px] text-[#1E2226]"
            />
          </div>
        </div>
      ) : null}

      <div>
        <label
          htmlFor={`${formId}-msg`}
          className="block text-xs font-medium text-[#1E2226] mb-1.5"
        >
          {dict.form.messageLabel} *
        </label>
        <textarea
          id={`${formId}-msg`}
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={dict.form.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${formId}-msg-err` : undefined}
          className={`w-full p-3.5 text-sm bg-white border rounded-[2px] text-[#1E2226] ${
            errors.message ? "border-[#A12236]" : "border-[#D8DADC] focus:border-[#1E2226]"
          }`}
        />
        {errors.message ? (
          <p id={`${formId}-msg-err`} className="mt-1 text-xs text-[#A12236]">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs text-[#52575C] cursor-pointer">
          <input
            type="checkbox"
            checked={privacyAccepted}
            onChange={(e) => setPrivacyAccepted(e.target.checked)}
            aria-invalid={Boolean(errors.privacy)}
            className="mt-0.5 w-4 h-4 accent-[#A12236]"
          />
          <span>
            {dict.form.privacyPrefix}{" "}
            <Link
              href={`/${locale}/privacy`}
              className="text-[#1E2226] underline underline-offset-4 hover:text-[#A12236]"
            >
              {dict.form.privacyLinkText}
            </Link>
            .
          </span>
        </label>
        {errors.privacy ? (
          <p className="mt-1 text-xs text-[#A12236]">{errors.privacy}</p>
        ) : null}
      </div>

      <button
        type="submit"
        className="w-full h-12 bg-[#A12236] hover:bg-[#841A1A] text-white text-sm font-medium rounded-[2px] transition-colors cursor-pointer"
      >
        {mode === "valuation" ? dict.form.submitValuation : dict.form.submitEnquiry}
      </button>
    </form>
  );
}
