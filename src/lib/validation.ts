import { z } from "zod";
import { serviceOptions } from "@/config/services";

export const BUDGET_OPTIONS = [
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Not sure yet",
] as const;

/**
 * Strips HTML tags and normalizes whitespace to sanitize plain-text user input.
 */
export function sanitizeText(value: string): string {
  return value
    .replace(/<[^>]*>?/gm, "")
    .replace(/\r\n/g, "\n")
    .trim();
}

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Please enter your full name (at least 2 characters).")
        .max(100, "Full name must be 100 characters or fewer.")
    ),
  businessEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid business email address.")
    .max(160, "Email address is too long."),
  companyName: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(120, "Company name must be 120 characters or fewer.")),
  website: z
    .string()
    .optional()
    .default("")
    .transform((val) => val.trim())
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const normalized = val.startsWith("http://") || val.startsWith("https://")
            ? val
            : `https://${val}`;
          const parsed = new URL(normalized);
          return Boolean(parsed.hostname && parsed.hostname.includes("."));
        } catch {
          return false;
        }
      },
      { message: "Please enter a valid website URL (e.g., https://example.com)." }
    ),
  serviceRequired: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(1, "Please select a service.")
        .refine(
          (val) => serviceOptions.includes(val) || val === "General Consultation / Multiple Services",
          { message: "Please select a valid service option." }
        )
    ),
  projectBudget: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(60, "Invalid budget selection.")),
  projectDetails: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(15, "Please share at least a brief description of your project (15+ characters).")
        .max(3000, "Project details must be 3,000 characters or fewer.")
    ),
  honeypot: z.string().optional().default(""),
});

export type ValidatedContactInput = z.infer<typeof contactFormSchema>;
