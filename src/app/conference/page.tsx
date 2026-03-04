import type { Metadata } from "next";
import { ExternalLink, BookOpen, MapPin, Calendar } from "lucide-react";
import { conferences } from "@/data/conference";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "TPCTC — Technology Conference",
  description:
    "Technology Conference on Performance Evaluation and Benchmarking, co-located with VLDB since 2009.",
};

export default function ConferencePage() {
  return (
    <>
      <Hero
        title="TPCTC"
        subtitle="Technology Conference on Performance Evaluation and Benchmarking"
        compact
      />

      {/* About */}
      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="leading-relaxed text-slate-600">
              The Transaction Processing Performance Council (TPC) is a
              non-profit organization established in August 1988. Over the past
              decades, the TPC has had a significant impact on the computing
              industry&rsquo;s use of industry-standard benchmarks. The TPC
              remains committed to developing new benchmark standards to keep
              pace, and one vehicle for achieving this objective is the
              sponsorship of the Technology Conference on Performance Evaluation
              and Benchmarking (TPCTC).
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              With this conference series, the TPC encourages researchers and
              industry experts to present and debate novel ideas and
              methodologies in performance evaluation and benchmarking.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-semibold text-slate-900">
            Conference History
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200 sm:left-8" />

            <div className="space-y-6">
              {conferences.map((conf) => {
                const isFuture = conf.year >= new Date().getFullYear();
                return (
                  <div key={conf.year} className="relative flex gap-4 sm:gap-6">
                    {/* Dot */}
                    <div
                      className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 sm:h-16 sm:w-16 ${
                        isFuture
                          ? "border-cyan-500 bg-cyan-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold sm:text-sm ${
                          isFuture ? "text-cyan-700" : "text-slate-500"
                        }`}
                      >
                        {conf.year}
                      </span>
                    </div>

                    {/* Card */}
                    <div
                      className={`flex-1 rounded-xl border p-4 shadow-sm sm:p-5 ${
                        isFuture
                          ? "border-cyan-200 bg-cyan-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-slate-900">
                            TPCTC {conf.year}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {conf.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {conf.collocatedWith}
                            </span>
                          </div>
                        </div>

                        {isFuture && (
                          <span className="rounded-md bg-cyan-100 px-2 py-0.5 text-xs font-medium text-cyan-700">
                            Upcoming
                          </span>
                        )}
                      </div>

                      {/* Links */}
                      <div className="mt-3 flex flex-wrap gap-3">
                        <a
                          href={conf.pageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-cyan-700 hover:text-cyan-600"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Conference Page
                        </a>
                        {conf.proceedingsUrl && (
                          <a
                            href={conf.proceedingsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            Proceedings
                          </a>
                        )}
                        {conf.dblpUrl && (
                          <a
                            href={conf.dblpUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
                          >
                            DBLP
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
