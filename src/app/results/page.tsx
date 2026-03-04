import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, ExternalLink } from "lucide-react";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "Benchmark Results",
  description:
    "Browse published TPC benchmark results across all active benchmarks.",
};

const benchmarkResults = [
  {
    name: "TPC-H",
    description: "Decision support benchmark results across multiple scale factors (100GB to 100TB).",
    localUrl: "/results/tpc-h",
    externalUrl: "https://www.tpc.org/tpch/results/tpch_results5.asp?version=4",
    hasLocalPage: true,
    resultCount: "55+",
  },
  {
    name: "TPC-C",
    description: "On-line transaction processing results measured in transactions per minute.",
    localUrl: null,
    externalUrl: "https://www.tpc.org/tpcc/results/tpcc_results5.asp",
    hasLocalPage: false,
    resultCount: "140+",
  },
  {
    name: "TPC-E",
    description: "Modern OLTP benchmark results for stock brokerage workloads.",
    localUrl: null,
    externalUrl: "https://www.tpc.org/tpce/results/tpce_results5.asp",
    hasLocalPage: false,
    resultCount: "30+",
  },
  {
    name: "TPC-DS",
    description: "Decision support results for Big Data and traditional RDBMS systems.",
    localUrl: null,
    externalUrl: "https://www.tpc.org/tpcds/results/tpcds_results5.asp",
    hasLocalPage: false,
    resultCount: "10+",
  },
  {
    name: "TPCx-AI",
    description: "End-to-end AI benchmark results for machine learning platforms.",
    localUrl: null,
    externalUrl: "https://www.tpc.org/tpcx-ai/results/tpcxai_results5.asp",
    hasLocalPage: false,
    resultCount: "5+",
  },
  {
    name: "TPCx-IoT",
    description: "IoT gateway system benchmark results for data ingestion workloads.",
    localUrl: null,
    externalUrl: "https://www.tpc.org/tpcx-iot/results/tpcxiot_results5.asp",
    hasLocalPage: false,
    resultCount: "10+",
  },
  {
    name: "TPCx-BB",
    description: "Big Data analytics results for Hadoop-based systems.",
    localUrl: null,
    externalUrl: "https://www.tpc.org/tpcx-bb/results/tpcxbb_results5.asp",
    hasLocalPage: false,
    resultCount: "5+",
  },
  {
    name: "TPCx-HS",
    description: "Hadoop sort benchmark results for Big Data system performance.",
    localUrl: null,
    externalUrl: "https://www.tpc.org/tpcx-hs/results/tpcxhs_results5.asp",
    hasLocalPage: false,
    resultCount: "20+",
  },
  {
    name: "TPCx-V",
    description: "Virtualization benchmark results for database workloads in VMs.",
    localUrl: null,
    externalUrl: "https://www.tpc.org/tpcx-v/results/tpcxv_results5.asp",
    hasLocalPage: false,
    resultCount: "5+",
  },
];

export default function ResultsPage() {
  return (
    <>
      <Hero
        title="Benchmark Results"
        subtitle="Browse published TPC benchmark results. Results are independently audited and verified."
        compact
      />

      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benchmarkResults.map((bm) => (
              <div
                key={bm.name}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {bm.name}
                  </h3>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                    {bm.resultCount} results
                  </span>
                </div>

                <p className="mb-4 flex-1 text-sm text-slate-500">
                  {bm.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {bm.hasLocalPage && bm.localUrl ? (
                    <Link
                      href={bm.localUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
                    >
                      <BarChart3 className="h-3.5 w-3.5" />
                      View Results
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  ) : null}
                  <a
                    href={bm.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
                  >
                    TPC.org
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
