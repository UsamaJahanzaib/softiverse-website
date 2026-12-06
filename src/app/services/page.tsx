import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/config/services";
import { createPageMetadata } from "@/lib/seo";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Explore Softiverse services: CRM & GoHighLevel solutions, business workflow automation, website development, sales funnels, booking systems, AI automation, reputation management, and integrations.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-slate-800/80 bg-grid-subtle py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Our Services
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Practical Digital Systems Built to Capture Leads &amp; Automate
              Operations
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every service we offer is focused on solving real operational
              bottlenecks—helping US businesses respond faster, stay organized,
              and convert more opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {services.map((service) => (
            <article
              key={service.id}
              id={service.slug}
              className="card-surface scroll-mt-24 rounded-2xl p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      {service.title}
                    </h2>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    {service.description}
                  </p>

                  <div className="mt-6 rounded-xl border border-slate-800 bg-[#070b14]/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                      Business Problem Solved
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {service.problemSolved}
                    </p>
                  </div>

                  <p className="mt-4 text-sm text-slate-400">
                    <span className="font-semibold text-slate-200">
                      Expected Outcome:{" "}
                    </span>
                    {service.businessBenefit}
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#070b14]/60 p-6 lg:col-span-5">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                      Key Deliverables
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:from-blue-500 hover:to-violet-500"
                    >
                      {service.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Not Sure Which Solution Fits Best?"
        description="Tell us about your current workflow and goals. We will recommend a clear, right-sized implementation plan."
        primaryLabel="Book a Free Consultation"
        secondaryLabel="Contact Our Team"
        secondaryHref="/contact"
      />
    </>
  );
}
