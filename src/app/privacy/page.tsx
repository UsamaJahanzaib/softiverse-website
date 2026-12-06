import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy template for Softiverse explaining what information is collected via the website contact form and how it is used.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
          Legal
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          Last Updated: [Business Owner Verification Required — Insert Effective Date]
        </p>

        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
          <strong>Template Notice:</strong> This page is a starter privacy
          policy template. Any legal entity names, jurisdiction clauses, data
          retention periods, and compliance disclosures marked below must be
          reviewed and verified by the business owner or legal counsel before
          production launch.
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-300">
          <div>
            <h2 className="text-lg font-semibold text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an inquiry through our contact form on{" "}
              <span className="text-slate-100">{siteConfig.name}</span>, we
              collect the information you voluntarily provide, which may include:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300">
              <li>Full Name</li>
              <li>Business Email Address</li>
              <li>Company Name (optional)</li>
              <li>Website URL (optional)</li>
              <li>Selected Service &amp; Optional Project Budget</li>
              <li>Project Details and message content</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use the information submitted through our contact form solely to:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300">
              <li>Respond to your project inquiry or consultation request</li>
              <li>Prepare relevant project scopes or recommendations</li>
              <li>Communicate with you regarding your request</li>
              <li>Protect our website from spam and automated abuse</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              3. Email Delivery &amp; Third-Party Processors
            </h2>
            <p className="mt-2">
              Contact form submissions are transmitted via our backend API to
              our email delivery provider (Resend) so our team can receive and
              respond to your inquiry.{" "}
              <span className="text-amber-300">
                [Verify any additional analytics, CRM, or hosting processors
                used in your live deployment.]
              </span>
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              4. Data Retention &amp; Security
            </h2>
            <p className="mt-2">
              We take reasonable technical measures to protect transmitted form
              data, including input validation and spam filtering.{" "}
              <span className="text-amber-300">
                [Business Owner Verification Required: Specify your exact email
                and inquiry retention policy.]
              </span>
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              5. Your Rights &amp; Contact Information
            </h2>
            <p className="mt-2">
              To request access to, correction of, or deletion of personal
              information you have submitted to us, or if you have questions
              about this Privacy Policy, please contact us at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-blue-400 underline hover:text-blue-300"
              >
                {siteConfig.contact.email}
              </a>
              .{" "}
              <span className="text-amber-300">
                [Business Owner Verification Required: Add legal business entity
                name, registered mailing address, and applicable state privacy
                disclosures such as CCPA/CPRA if applicable.]
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
