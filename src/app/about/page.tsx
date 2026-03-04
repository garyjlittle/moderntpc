import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight, Users, Target, History } from "lucide-react";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "About the TPC",
  description:
    "Learn about the Transaction Processing Performance Council, its mission, scope, history, and organizational structure.",
};

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About the TPC"
        subtitle="The Transaction Processing Performance Council defines transaction processing and database benchmarks and delivers trusted results to the industry."
        compact
      />

      {/* Mission & Scope */}
      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50">
                <Target className="h-5 w-5 text-cyan-600" />
              </div>
              <h2 className="mb-4 text-xl font-semibold text-slate-900">
                Mission
              </h2>
              <p className="leading-relaxed text-slate-600">
                The TPC is a non-profit corporation founded to define transaction
                processing and database benchmarks and to disseminate objective,
                verifiable TPC performance data to the industry.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50">
                <Users className="h-5 w-5 text-cyan-600" />
              </div>
              <h2 className="mb-4 text-xl font-semibold text-slate-900">Scope</h2>
              <p className="leading-relaxed text-slate-600">
                The term transaction is often applied to a wide variety of
                business and computer functions. While TPC benchmarks involve
                the measurement and evaluation of computer functions and
                operations, the TPC regards a transaction as it is commonly
                understood in the business world: a commercial exchange of
                goods, services, or money.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="leading-relaxed text-slate-600">
              A typical transaction, as defined by the TPC, would include the
              updating to a database system for such things as inventory control
              (goods), airline reservations (services), or banking (money). In
              these environments, a number of customers or service
              representatives input and manage their transactions via a terminal
              or desktop computer connected to a database. Typically, the TPC
              produces benchmarks that measure transaction processing (TP) and
              database (DB) performance in terms of how many transactions a given
              system and database can perform per unit of time, e.g.,
              transactions per second or transactions per minute.
            </p>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-cyan-600 shadow-sm">
              <History className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-semibold text-slate-900">
              TPC History
            </h2>
          </div>

          <div className="space-y-6 text-slate-600">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-3 text-lg font-semibold text-slate-900">
                Origins (1985&ndash;1988)
              </h3>
              <p className="leading-relaxed">
                In the early 1980s, the industry began a race to automate daily
                end-user business transactions. Computer vendors made
                performance claims based on the TP1 benchmark, which was poorly
                defined and unsupervised. In April 1985, Jim Gray and 24
                collaborators published the &ldquo;DebitCredit&rdquo; benchmark
                in Datamation. Despite its improvements, without a standards
                body to supervise testing, vendors published extraordinary and
                misleading claims. Omri Serlin spearheaded a campaign, and on
                August 10, 1988, convinced eight companies to form the
                Transaction Processing Performance Council.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-3 text-lg font-semibold text-slate-900">
                TPC-A &amp; TPC-B (1989&ndash;1990)
              </h3>
              <p className="leading-relaxed">
                The TPC published its first benchmark, TPC-A, within one year
                (November 1989). TPC-A specified that all testing data should be
                publicly disclosed in a Full Disclosure Report. The first TPC-A
                results were announced in July 1990. TPC-B followed in August
                1990 as a batch transaction processing benchmark. At their peak,
                33 companies were publishing on TPC benchmarks, with approximately
                300 TPC-A results published in total.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-3 text-lg font-semibold text-slate-900">
                TPC-C &amp; TPC-D (1992&ndash;1994)
              </h3>
              <p className="leading-relaxed">
                TPC-C was approved in July 1992 as a more complex OLTP benchmark
                modeling an order-entry environment with five concurrent
                transaction types. TPC-D, approved in April 1994, addressed
                decision support workloads. TPC-C became the industry&rsquo;s premier
                OLTP benchmark, and TPC-D laid the groundwork for decision
                support benchmarking.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-3 text-lg font-semibold text-slate-900">
                Modern Era (2007&ndash;Present)
              </h3>
              <p className="leading-relaxed">
                TPC-E was approved in 2007, bringing a more realistic OLTP
                workload modeling a stock brokerage. TPCx-HS launched in 2014 as
                the first Big Data benchmark. TPCx-BB, TPCx-IoT, and TPCx-HCI
                followed between 2016 and 2017 covering big data analytics, IoT,
                and hyper-converged infrastructure respectively. TPCx-AI was
                introduced as an end-to-end AI benchmark, reflecting the
                industry&rsquo;s evolution toward machine learning workloads.
              </p>
            </div>

            {/* Key milestones */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Key Milestones
              </h3>
              <div className="space-y-3">
                {[
                  ["1988", "TPC founded by eight companies"],
                  ["1989", "TPC-A published — first TPC benchmark"],
                  ["1992", "TPC-C approved — order-entry OLTP"],
                  ["1994", "TPC-D approved — decision support"],
                  ["1993", "TPC auditing process established"],
                  ["2007", "TPC-E approved — modern OLTP"],
                  ["2009", "TPCTC conference series launched"],
                  ["2010", "TPC-Energy specification launched"],
                  ["2014", "TPCx-HS — first Big Data benchmark"],
                  ["2015", "TPC-DS 2.0 and TPCx-V launched"],
                  ["2016", "TPCx-BB — Big Data analytics"],
                  ["2017", "TPCx-IoT and TPCx-HCI launched"],
                ].map(([year, event]) => (
                  <div key={`${year}-${event}`} className="flex gap-4">
                    <span className="w-12 shrink-0 font-mono text-sm font-medium text-cyan-700">
                      {year}
                    </span>
                    <span className="text-sm text-slate-600">{event}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fair Use */}
      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Fair Use Principles
          </h2>
          <p className="mb-6 leading-relaxed text-slate-600">
            When TPC results are used in publicity, the use is expected to adhere
            to basic standards of fidelity, candor, and due diligence&mdash;the
            qualities that together define Fair Use of TPC Results.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Due Diligence",
                desc: "Care for integrity of TPC results",
              },
              {
                title: "Candor",
                desc: "Above-boardness; needful completeness",
              },
              {
                title: "Fidelity",
                desc: "Adherence to facts; accuracy",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="mb-1 font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-xl font-semibold text-slate-900">
            Contact the TPC
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
              <div>
                <p className="font-medium text-slate-900">Address</p>
                <p className="mt-1 text-sm text-slate-500">
                  TPC, 781 Beach St, Suite 302
                  <br />
                  San Francisco, CA 94109
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
              <div>
                <p className="font-medium text-slate-900">Phone</p>
                <p className="mt-1 text-sm text-slate-500">
                  Voice: 415-561-6272
                  <br />
                  Fax: 415-561-6120
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
              <div>
                <p className="font-medium text-slate-900">Email</p>
                <a
                  href="mailto:info@tpc.org"
                  className="mt-1 text-sm text-cyan-700 hover:text-cyan-600"
                >
                  info@tpc.org
                </a>
              </div>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            All TPC materials are posted free of charge on the website. For
            questions, please contact the office directly or by email.
          </p>

          <div className="mt-8">
            <Link
              href="/membership"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
            >
              Join the TPC
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
