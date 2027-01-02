"use client";

import { useState, type FormEvent, type FocusEvent } from "react";
import type { Destination } from "@/data/destinations";
import type { ExperienceCatalogItem } from "@/data/experience-catalog";
import type { Transfer } from "@/data/transfers";

type ContactEnquiryFormProps = {
  experiences: ExperienceCatalogItem[];
  transfers: Transfer[];
  destinations: Destination[];
};

function formatDateForInput(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDateValues() {
  const today = new Date();
  const defaultDate = new Date(today);
  defaultDate.setDate(defaultDate.getDate() + 30);

  return {
    minimumDate: formatDateForInput(today),
    defaultDate: formatDateForInput(defaultDate),
  };
}

export default function ContactEnquiryForm({
  experiences,
  transfers,
  destinations,
}: ContactEnquiryFormProps) {
  const [minimumDate, setMinimumDate] = useState("");
  const [defaultDate, setDefaultDate] = useState("");
  const [submissionState, setSubmissionState] = useState<
    "idle" | "submitting" | "success" | "error"
  >( "idle");
  const [submissionMessage, setSubmissionMessage] = useState("");

  function initializeDateDefaults(event: FocusEvent<HTMLInputElement>) {
    if (event.currentTarget.value) {
      return;
    }

    const dates = getDateValues();
    setMinimumDate(dates.minimumDate);
    setDefaultDate(dates.defaultDate);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState("submitting");
    setSubmissionMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "We could not send your enquiry.");
      }

      setSubmissionState("success");
      setSubmissionMessage(
        result.message || "Thank you. Your enquiry has been sent.",
      );
      form.reset();
      setDefaultDate("");
      setMinimumDate("");
    } catch (error) {
      setSubmissionState("error");
      setSubmissionMessage(
        error instanceof Error
          ? error.message
          : "We could not send your enquiry. Please try again.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-6">
      <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-foreground">
        Full name
        <input
          name="fullName"
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          className="min-h-12 w-full rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        Email address
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-h-12 w-full rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        />
      </label>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          WhatsApp number <span className="font-normal text-muted-foreground">Optional</span>
          <input
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="+263..."
            className="min-h-12 w-full rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          Phone number <span className="font-normal text-muted-foreground">Optional</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+263..."
            className="min-h-12 w-full rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        Product of interest
        <select
          name="product"
          required
          defaultValue=""
          className="min-h-12 w-full rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          <option value="" disabled>
            Select an experience, transfer or destination
          </option>
          <optgroup label="Experiences">
            {experiences.map((experience) => (
              <option key={experience.slug} value={experience.title}>
                {experience.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="Transfers">
            {transfers.map((transfer) => (
              <option key={transfer.slug} value={transfer.name}>
                {transfer.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Destinations">
            {destinations.map((destination) => (
              <option key={destination.slug} value={destination.name}>
                {destination.name}
              </option>
            ))}
          </optgroup>
        </select>
      </label>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        Preferred travel date
        <input
          name="arrival"
          type="date"
          required
          min={minimumDate || undefined}
          value={defaultDate}
          onFocus={initializeDateDefaults}
          onChange={(event) => setDefaultDate(event.target.value)}
          className="min-h-12 w-full rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        />
      </label>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Trip duration
          <select
            name="duration"
            required
            defaultValue="5-7"
            className="min-h-12 w-full rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            <option value="1-2">1-2 days</option>
            <option value="3-4">3-4 days</option>
            <option value="5-7">5-7 days</option>
            <option value="8-14">8-14 days</option>
            <option value="14+">14+ days</option>
            <option value="unsure">Not sure yet</option>
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          Number of travellers
          <input
            name="travellers"
            type="number"
            min="1"
            max="12"
            required
            defaultValue={2}
            inputMode="numeric"
            className="min-h-12 w-full rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        Additional requests, occasion, or anything else we should know?
        <span className="font-normal text-muted-foreground">Optional</span>
        <textarea
          name="message"
          rows={5}
          placeholder="Tell us anything that may help us understand your plans..."
          className="w-full resize-y rounded-xs border border-border bg-white px-4 py-3 text-sm font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        />
      </label>

      <button
        type="submit"
        disabled={submissionState === "submitting"}
        className="w-full min-h-12 rounded-xs bg-brand-blue px-6 py-4 text-sm font-medium text-white hover:bg-brand-blue/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:cursor-wait disabled:opacity-70"
      >
        {submissionState === "submitting" ? "Sending enquiry…" : "Start my enquiry"}
      </button>
      {submissionMessage && (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm leading-6 ${submissionState === "success" ? "text-green-700" : "text-red-700"}`}
        >
          {submissionMessage}
        </p>
      )}
    </form>
  );
}
