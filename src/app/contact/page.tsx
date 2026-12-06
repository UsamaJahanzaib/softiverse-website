import { Suspense } from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Softiverse to discuss your website development, CRM configuration, sales funnel, or business automation project.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string; intent?: string }>;
}

async function ContactFormWithSearchParams({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; intent?: string }>;
}) {
  const params = await searchParams;
  const initialService =
    params.service ??
    (params.intent === "consultation"
      ? "General Consultation / Multiple Services"
      : "");
  return <ContactForm initialService={initialService} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {

  return (
    <>
      <section className="border-b border-slate-800/80 bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Contact Softiverse
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Start a Conversation About Your Project
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Share your goals below or schedule a free consultation. We will
              review your current setup and follow up with clear next steps.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="card-surface rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-white">
                  Direct Contact &amp; Consultation
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Prefer to reach out directly or book a time on our calendar?
                  Use the details below.
                </p>

                <ul className="mt-6 space-y-4 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-white">Business Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="break-all text-slate-300 transition hover:text-blue-400"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-white">Market</p>
                      <p className="text-slate-300">
                        {siteConfig.contact.location}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-white">Business Hours</p>
                      <p className="text-slate-300">{siteConfig.contact.hours}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 border-t border-slate-800 pt-6">
                  <p className="text-sm font-medium text-white">
                    Request a Free Consultation
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Complete the project inquiry form to request a discovery
                    call about your website, CRM, or automation requirements.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense fallback={<ContactForm />}>
                <ContactFormWithSearchParams searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
