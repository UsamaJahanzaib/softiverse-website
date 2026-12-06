"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { serviceOptions } from "@/config/services";
import { BUDGET_OPTIONS } from "@/lib/validation";

interface ContactFormProps {
  initialService?: string;
}

interface FieldErrors {
  fullName?: string;
  businessEmail?: string;
  companyName?: string;
  website?: string;
  serviceRequired?: string;
  projectBudget?: string;
  projectDetails?: string;
}

export function ContactForm({ initialService = "" }: ContactFormProps) {
  const validInitialService =
    serviceOptions.includes(initialService) ||
    initialService === "General Consultation / Multiple Services"
      ? initialService
      : "";

  const [fullName, setFullName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [website, setWebsite] = useState("");
  const [serviceRequired, setServiceRequired] = useState(validInitialService);
  const [projectBudget, setProjectBudget] = useState("");
  const [projectDetails, setProjectDetails] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus("idle");
    setServerMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          businessEmail,
          companyName,
          website,
          serviceRequired,
          projectBudget,
          projectDetails,
          honeypot,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setServerMessage(
          data.error || "Please review the highlighted fields and try again."
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you for reaching out. We have received your inquiry and will respond shortly."
      );
      setFullName("");
      setBusinessEmail("");
      setCompanyName("");
      setWebsite("");
      setServiceRequired("");
      setProjectBudget("");
      setProjectDetails("");
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while sending your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (status === "success") {
    return (
      <div
        className="card-surface rounded-2xl p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-semibold text-white">
          Inquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {serverMessage}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setServerMessage("");
          }}
          className="mt-6 inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-surface space-y-5 rounded-2xl p-6 sm:p-8"
    >
      {/* Honeypot field for automated spam filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-role">Leave this field blank</label>
        <input
          id="company-role"
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-medium text-slate-200"
          >
            Full Name <span className="text-blue-400">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-lg border border-slate-700/80 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="mb-1.5 block text-sm font-medium text-slate-200"
          >
            Business Email <span className="text-blue-400">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-lg border border-slate-700/80 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {fieldErrors.businessEmail && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.businessEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="companyName"
            className="mb-1.5 block text-sm font-medium text-slate-200"
          >
            Company Name <span className="text-xs font-normal text-slate-400">(Optional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Northstar Services LLC"
            className="w-full rounded-lg border border-slate-700/80 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {fieldErrors.companyName && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.companyName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="website"
            className="mb-1.5 block text-sm font-medium text-slate-200"
          >
            Website <span className="text-xs font-normal text-slate-400">(Optional)</span>
          </label>
          <input
            id="website"
            name="website"
            type="url"
            autoComplete="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://yourcompany.com"
            className="w-full rounded-lg border border-slate-700/80 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {fieldErrors.website && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.website}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="serviceRequired"
            className="mb-1.5 block text-sm font-medium text-slate-200"
          >
            Service Required <span className="text-blue-400">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className="w-full rounded-lg border border-slate-700/80 bg-[#070b14] px-3.5 py-2.5 text-sm text-white transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
            <option value="General Consultation / Multiple Services">
              General Consultation / Multiple Services
            </option>
          </select>
          {fieldErrors.serviceRequired && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.serviceRequired}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="projectBudget"
            className="mb-1.5 block text-sm font-medium text-slate-200"
          >
            Project Budget <span className="text-xs font-normal text-slate-400">(Optional)</span>
          </label>
          <select
            id="projectBudget"
            name="projectBudget"
            value={projectBudget}
            onChange={(e) => setProjectBudget(e.target.value)}
            className="w-full rounded-lg border border-slate-700/80 bg-[#070b14] px-3.5 py-2.5 text-sm text-white transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Select a budget range</option>
            {BUDGET_OPTIONS.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
          {fieldErrors.projectBudget && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.projectBudget}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="projectDetails"
          className="mb-1.5 block text-sm font-medium text-slate-200"
        >
          Project Details <span className="text-blue-400">*</span>
        </label>
        <textarea
          id="projectDetails"
          name="projectDetails"
          required
          rows={5}
          value={projectDetails}
          onChange={(e) => setProjectDetails(e.target.value)}
          placeholder="Tell us about your current systems, operational bottlenecks, and what you would like to build or automate..."
          className="w-full rounded-lg border border-slate-700/80 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        {fieldErrors.projectDetails && (
          <p className="mt-1.5 text-xs text-red-400">
            {fieldErrors.projectDetails}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Inquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Submit Project Inquiry
          </>
        )}
      </button>
    </form>
  );
}
