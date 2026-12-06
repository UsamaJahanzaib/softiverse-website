import { CheckCircle2, Compass, Layers, Target } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Softiverse—our mission, our practical approach to digital solutions and business automation, and how we support growing US businesses.",
  path: "/about",
});

const principles = [
  {
    icon: Target,
    title: "Practicality Over Complexity",
    description:
      "We build systems your team can actually operate and maintain. Every page, pipeline, and automation exists to serve a clear business purpose.",
  },
  {
    icon: Layers,
    title: "Connected Architecture",
    description:
      "Your website, CRM, booking calendar, and follow-up workflows should work together as one system rather than disconnected tools.",
  },
  {
    icon: Compass,
    title: "Transparent Execution",
    description:
      "We scope projects clearly, communicate directly, and focus on delivering dependable digital foundations without inflated promises.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-800/80 bg-grid-subtle py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              About Softiverse
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Smarter Systems. Better Business.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Softiverse is a digital solutions, software development, and
              business automation agency serving growing businesses across the
              United States.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="card-surface rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white">Who We Are</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Many small and medium-sized businesses rely on disconnected
                websites, manual follow-ups, and spreadsheets that slow down
                growth. Softiverse bridges the gap between modern web
                development and day-to-day business automation.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                We partner with service businesses, wedding venues, real estate
                teams, consultants, and agencies to build clean digital
                experiences and reliable operational workflows.
              </p>
            </div>

            <div className="card-surface rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white">Our Mission</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Our mission is to help businesses replace repetitive manual work
                with clear, dependable digital systems—so owners and teams can
                capture more leads, respond faster, and focus on serving their
                clients.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Build conversion-focused websites and landing pages",
                  "Structure CRM pipelines and contact management cleanly",
                  "Automate follow-ups, scheduling, and customer onboarding",
                  "Connect tools through reliable APIs and AI workflows",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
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
          </div>

          <div className="mt-16">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                Our Approach
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                How We Think About Digital Systems
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {principles.map((principle) => {
                const Icon = principle.icon;
                return (
                  <div
                    key={principle.title}
                    className="card-surface rounded-xl p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {principle.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
