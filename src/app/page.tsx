import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/config/services";
import {
  faqs,
  industries,
  processSteps,
  technologySolutions,
  whyChooseItems,
} from "@/config/content";
import { createPageMetadata } from "@/lib/seo";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = createPageMetadata({
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-grid-subtle">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Digital Solutions &amp; Business Automation Agency
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Smarter Systems.{" "}
                <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                  Better Business.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Softiverse helps US businesses build high-converting websites,
                configure dependable CRM pipelines, and automate repetitive
                operations—so you capture more leads and deliver a better
                customer experience.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href={siteConfig.bookingUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-500 hover:to-violet-500"
                >
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>

            {/* Lightweight CSS-based System Architecture Visual */}
            <div className="lg:col-span-5">
              <div className="card-surface relative rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                      Connected Operations Stack
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      Lead-to-Client Workflow
                    </p>
                  </div>
                  <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                    Automated
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    {
                      step: "Lead Capture",
                      detail: "Website & Funnel Forms → Instant CRM Sync",
                      tag: "Web + Funnels",
                    },
                    {
                      step: "Qualification & Follow-Up",
                      detail: "AI Triage + Automated Email & SMS Sequences",
                      tag: "AI + Workflows",
                    },
                    {
                      step: "Booking & Pipeline",
                      detail: "Online Calendar + Automated Reminders",
                      tag: "CRM + Booking",
                    },
                    {
                      step: "Post-Service Growth",
                      detail: "Onboarding + Review Request Automation",
                      tag: "Reputation",
                    },
                  ].map((node, idx) => (
                    <div
                      key={node.step}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#070b14]/80 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/15 font-mono text-xs font-semibold text-blue-400">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {node.step}
                          </p>
                          <p className="text-xs text-slate-400">{node.detail}</p>
                        </div>
                      </div>
                      <span className="hidden shrink-0 rounded border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-[11px] font-medium text-slate-300 sm:inline-block">
                        {node.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                What We Do
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                End-to-End Digital &amp; Automation Solutions
              </h2>
              <p className="mt-4 text-base text-slate-400">
                From conversion-focused websites to CRM pipelines and AI-assisted
                workflows, we build practical systems tailored to your business.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <FadeIn key={service.id} delay={index * 0.04}>
                <Link
                  href={`/services#${service.slug}`}
                  className="card-surface card-surface-hover flex h-full flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              View Full Service Catalog
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Softiverse */}
      <section className="border-y border-slate-800/80 bg-[#090e1a] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                Why Choose Softiverse
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built for Clarity, Speed, and Operational Reliability
              </h2>
              <p className="mt-4 text-base text-slate-400">
                We focus on clean engineering and practical automation that solves
                real bottlenecks—without unnecessary complexity.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {whyChooseItems.map((item, idx) => (
              <FadeIn key={item.title} delay={idx * 0.05}>
                <div className="card-surface flex h-full gap-4 rounded-xl p-6">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                How We Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                A Structured Four-Step Delivery Process
              </h2>
              <p className="mt-4 text-base text-slate-400">
                Every engagement follows a clear path from discovery to launch so
                you always know what is being built and why.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <FadeIn key={step.step} delay={idx * 0.05}>
                <div className="card-surface flex h-full flex-col rounded-xl p-6">
                  <span className="font-mono text-sm font-semibold text-blue-400">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Support */}
      <section className="border-y border-slate-800/80 bg-[#090e1a] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Industries We Support
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Tailored Systems for Service-Driven US Businesses
              </h2>
              <p className="mt-4 text-base text-slate-400">
                Whether you manage local appointments, venue tours, real estate
                inquiries, or B2B consulting pipelines, we adapt your digital
                stack to match your customer journey.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, idx) => (
              <FadeIn key={industry.title} delay={idx * 0.04}>
                <div className="card-surface h-full rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {industry.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Solutions */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                Technology &amp; Solutions
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Modern Tools Connected Into One Cohesive Stack
              </h2>
              <p className="mt-4 text-base text-slate-400">
                We combine proven web frameworks, CRM platforms, and API
                integrations to keep your operations fast and maintainable.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {technologySolutions.map((group, idx) => (
              <FadeIn key={group.category} delay={idx * 0.05}>
                <div className="card-surface h-full rounded-xl p-6">
                  <div className="flex items-center gap-2.5 text-blue-400">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                    <h3 className="text-base font-semibold text-white">
                      {group.category}
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-slate-800/80 bg-[#090e1a] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                FAQ
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
          </FadeIn>

          <div className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CtaBanner />
    </>
  );
}
