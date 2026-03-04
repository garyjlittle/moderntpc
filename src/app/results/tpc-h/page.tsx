import type { Metadata } from "next";
import { ExternalLink, Info, Server } from "lucide-react";
import { tpchV3Results } from "@/data/tpch-results";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "TPC-H Results — All Results Sorted by Performance",
  description:
    "TPC-H V3 benchmark results sorted by performance across all scale factors.",
};

export default function TpchResultsPage() {
  const totalResults = tpchV3Results.reduce(
    (sum, g) => sum + g.results.length,
    0,
  );

  return (
    <>
      <Hero
        title="TPC-H Results"
        subtitle="Version 3 — All results sorted by performance"
        compact
      />

      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Notes */}
          <div className="mb-8 space-y-2">
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              TPC-H Version 2 and TPC-H Version 3 are NOT comparable.
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              The TPC believes it is NOT valid to compare prices or price/performance of results in different currencies.
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              Comparisons of TPC-H results measured against different database sizes are misleading and discouraged.
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <span className="rounded-lg bg-cyan-50 px-3 py-1.5 text-sm font-medium text-cyan-700">
              {totalResults} results
            </span>
            <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm text-slate-500">
              {tpchV3Results.length} scale factors
            </span>
            {/* Jump links */}
            <div className="ml-auto flex flex-wrap gap-2">
              {tpchV3Results.map((g) => (
                <a
                  key={g.scaleFactor}
                  href={`#sf-${g.scaleFactor}`}
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-cyan-300 hover:text-cyan-700"
                >
                  {g.scaleLabel}
                </a>
              ))}
            </div>
          </div>

          {/* Result tables by scale factor */}
          {tpchV3Results.map((group) => (
            <div key={group.scaleFactor} id={`sf-${group.scaleFactor}`} className="mb-12 scroll-mt-24">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-slate-900">
                <Server className="h-5 w-5 text-cyan-600" />
                {group.scaleLabel} Results
                <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-normal text-slate-500">
                  {group.results.length}
                </span>
              </h2>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="whitespace-nowrap px-4 py-3 text-left font-medium text-slate-500">
                        Company
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-left font-medium text-slate-500">
                        System
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-right font-medium text-slate-500">
                        Performance (QphH)
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-right font-medium text-slate-500">
                        Price/kQphH
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-left font-medium text-slate-500">
                        Database
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-left font-medium text-slate-500">
                        OS
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-center font-medium text-slate-500">
                        Availability
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-center font-medium text-slate-500">
                        Cluster
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {group.results.map((r, i) => (
                      <tr
                        key={i}
                        className="transition-colors hover:bg-slate-50"
                      >
                        <td className="whitespace-nowrap px-4 py-3">
                          <a
                            href={r.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-slate-800 hover:text-cyan-700"
                          >
                            {r.company}
                          </a>
                        </td>
                        <td className="px-4 py-3">
                          <a
                            href={r.detailUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-cyan-700 hover:text-cyan-600"
                          >
                            {r.system}
                            <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
                          </a>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right font-mono font-medium text-slate-900">
                          {r.performanceFormatted}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-slate-600">
                          {r.pricePerformance}{" "}
                          <span className="text-slate-400">{r.currency}</span>
                        </td>
                        <td className="max-w-[200px] truncate px-4 py-3 text-slate-500" title={r.database}>
                          {r.database}
                        </td>
                        <td className="max-w-[180px] truncate px-4 py-3 text-slate-500" title={r.os}>
                          {r.os}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-center font-mono text-xs text-slate-400">
                          {r.availability}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-center">
                          {r.cluster ? (
                            <span className="rounded bg-blue-100 px-1.5 py-0.5 text-xs font-medium text-blue-700">
                              Y
                            </span>
                          ) : (
                            <span className="text-xs text-slate-300">N</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <p className="text-xs text-slate-400">
            &ldquo;NR&rdquo; in the Watts/kQphH column indicates no energy data was reported.
            Data sourced from{" "}
            <a
              href="https://www.tpc.org/tpch/results/tpch_results5.asp?version=4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-600 hover:text-cyan-700"
            >
              tpc.org
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
