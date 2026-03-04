import type { Metadata } from "next";
import { Check, Mail, Building2, GraduationCap, Briefcase } from "lucide-react";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "Join the TPC",
  description:
    "Become a TPC member to influence benchmark development, access proceedings, and shape industry standards.",
};

export default function MembershipPage() {
  return (
    <>
      <Hero
        title="Join the TPC"
        subtitle="Influence benchmark development, gain early access to proceedings, and help shape industry standards."
        compact
      />

      {/* Membership Tiers */}
      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Full Membership */}
            <div className="rounded-2xl border border-cyan-200 bg-gradient-to-b from-cyan-50 to-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-3 py-1 text-sm font-medium text-cyan-700">
                <Building2 className="h-4 w-4" />
                Full Membership
              </div>
              <div className="mb-4">
                <span className="text-4xl font-bold text-slate-900">$15,000</span>
                <span className="text-slate-500"> / calendar year</span>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                Full Members participate in all aspects of the TPC&rsquo;s work,
                including development of benchmark standards and setting
                strategic direction.
              </p>
              <ul className="space-y-3">
                {[
                  "Vote on benchmark standards",
                  "Hold TPC office positions",
                  "Full access to internal communications",
                  "Attend all TPC meetings (5 per year)",
                  "Influence benchmark development direction",
                  "Advanced knowledge of upcoming changes",
                  "Access to TPC internal website",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://www.tpc.org/information/about/applications5.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
              >
                Apply for Full Membership
              </a>
            </div>

            {/* Associate Membership */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                <GraduationCap className="h-4 w-4" />
                Associate Membership
              </div>
              <div className="mb-4">
                <span className="text-4xl font-bold text-slate-900">$1,500</span>
                <span className="text-slate-500"> / calendar year</span>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                For non-profit, educational institutions, market researchers,
                publishers, consultants, governments, and businesses who do not
                create, market, or sell computer products or services.
              </p>
              <ul className="space-y-3">
                {[
                  "Attend all TPC meetings",
                  "Full access to all TPC data",
                  "Access to internal communications",
                  "Understand competing performance claims",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-400">
                Not eligible to vote or hold office.
              </p>
              <a
                href="https://www.tpc.org/information/about/applications5.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                Apply for Associate Membership
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reasons to Join */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-semibold text-slate-900">
            Why Join the TPC?
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <Briefcase className="mb-3 h-6 w-6 text-cyan-600" />
              <h3 className="mb-2 font-semibold text-slate-900">
                For Commercial Organizations
              </h3>
              <p className="text-sm leading-relaxed text-slate-500">
                Influence the TPC benchmarking development process. Gain
                detailed, advanced knowledge of upcoming changes. Use TPC
                benchmarks to improve your products, much like how car companies
                participate in Formula 1 racing to improve consumer vehicles.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <GraduationCap className="mb-3 h-6 w-6 text-cyan-600" />
              <h3 className="mb-2 font-semibold text-slate-900">
                For Research &amp; Academia
              </h3>
              <p className="text-sm leading-relaxed text-slate-500">
                Attend bimonthly meetings where current and future benchmark
                evolution is discussed. Gain access to datasets, tools, and
                methodologies used in industry-standard performance evaluation.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <Building2 className="mb-3 h-6 w-6 text-cyan-600" />
              <h3 className="mb-2 font-semibold text-slate-900">
                For Market Researchers
              </h3>
              <p className="text-sm leading-relaxed text-slate-500">
                As an associate member, be in a much better position to help
                your clients understand the significance of TPC-related
                marketing claims with full access to all TPC data and internal
                communications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Are Members */}
      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Who Are the TPC Members?
          </h2>
          <p className="mb-4 text-slate-600">
            The majority of TPC members are computer system companies. The
            membership also includes software (database and operating system)
            companies, system integrators, and market research firms. There are
            over 25 members worldwide.
          </p>
          <p className="text-slate-600">
            Besides following TPC policies, there are few required obligations.
            The TPC is basically run by member volunteers and naturally
            encourages participation by sending representatives to General
            Council meetings (5 times a year) and attending periodic
            teleconferences.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <Mail className="mx-auto mb-4 h-8 w-8 text-cyan-600" />
            <h2 className="text-xl font-semibold text-slate-900">
              Interested in Learning More?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Contact us to find out more about TPC membership or attend one of
              our bimonthly meetings.
            </p>
            <a
              href="mailto:admin@tpc.org"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
            >
              <Mail className="h-4 w-4" />
              Contact admin@tpc.org
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
