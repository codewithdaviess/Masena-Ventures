"use client";

import { useState, type FormEvent } from "react";

type ExperienceEnquiryProps = {
  title: string;
  duration: string;
  minimumPassengers: number;
};

export default function ExperienceEnquiry({
  title,
  duration,
  minimumPassengers,
}: ExperienceEnquiryProps) {
  const [submissionState, setSubmissionState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");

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
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-xs border border-border bg-white p-5 shadow-xl sm:p-6"
    >
      <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <input type="hidden" name="product" value={title} />
      <input type="hidden" name="duration" value={duration} />
      <div>
        <h2 className="text-md font-medium text-foreground">
          Enquire about this experience
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Share your details and preferred travel date.
        </p>
      </div>
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Full name
          <input
            type="text"
            name="fullName"
            autoComplete="name"
            placeholder="e.g. Alex Morgan"
            required
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          WhatsApp number <span className="font-normal text-muted-foreground">Optional</span>
          <input
            type="tel"
            name="whatsapp"
            autoComplete="tel"
            placeholder="+263..."
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Phone number <span className="font-normal text-muted-foreground">Optional</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+263..."
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Number of travellers
          <input
            type="number"
            name="travellers"
            min={minimumPassengers}
            max="12"
            placeholder={`At least ${minimumPassengers}`}
            required
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Travel date
          <input
            type="date"
            name="arrival"
            required
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Additional requests <span className="font-normal text-muted-foreground">Optional</span>
          <textarea
            name="message"
            rows={3}
            placeholder="Tell us anything else about your plans..."
            className="resize-y rounded-xs border border-border bg-white px-3 py-2 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
      </div>
      <div>
        <button
          type="submit"
          disabled={submissionState === "submitting"}
          className="min-h-11 rounded-xs bg-brand-blue px-5 py-3 text-md font-medium text-white hover:bg-brand-blue/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:cursor-wait disabled:opacity-70"
        >
          {submissionState === "submitting" ? "Sending enquiry…" : "Enquire"}
        </button>
      </div>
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
