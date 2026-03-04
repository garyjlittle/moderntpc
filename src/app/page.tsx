import Link from "next/link";
import { ArrowRight, BarChart3, Database, Cpu, Globe } from "lucide-react";
import { benchmarks, categoryLabels, categoryDescriptions, type BenchmarkCategory } from "@/data/benchmarks";
import { recentResults } from "@/data/results";
import BenchmarkCard from "@/components/BenchmarkCard";
import ResultsTable from "@/components/ResultsTable";

const categoryIcons: Record<string, React.ReactNode> = {
  enterprise: <Database className="h-5 w-5" />,
  express: <Cpu className="h-5 w-5" />,
};

export default function HomePage() {
  const enterpriseBenchmarks = benchmarks.filter((b) => b.category === "enterprise");
  const expressBenchmarks = benchmarks.filter((b) => b.category === "express");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-cyan-100/50 blur-3xl" />
          <div className="absolute -top-20 left-1/4 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-100/40 blur-3xl" />
          <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-purple-100/30 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-sm text-cyan-700">
              <Globe className="h-3.5 w-3.5" />
              Non-Profit Industry Standards Body
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Defining the Standard for{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Data-Centric Performance
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-500 sm:text-xl">
              The TPC is a non-profit corporation focused on developing
              data-centric benchmark standards and disseminating objective,
              verifiable data to the industry.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/benchmarks"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
              >
                Explore Benchmarks
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/specifications"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                Download Specs
              </Link>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Active Benchmarks", value: "11" },
              { label: "Founded", value: "1988" },
              { label: "Members Worldwide", value: "25+" },
              { label: "Published Results", value: "1000+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm"
              >
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Results */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
                Recent Benchmark Results
              </h2>
              <p className="mt-2 text-slate-500">
                Latest published benchmark activities from TPC members.
              </p>
            </div>
            <div className="hidden items-center gap-1 text-sm text-cyan-700 sm:flex">
              <BarChart3 className="h-4 w-4" />
              Live Feed
            </div>
          </div>
          <ResultsTable results={recentResults} />
        </div>
      </section>

      {/* Benchmark Categories */}
      {(["enterprise", "express"] as BenchmarkCategory[]).map((category) => {
        const items = category === "enterprise" ? enterpriseBenchmarks : expressBenchmarks;
        return (
          <section
            key={category}
            className="border-t border-slate-200 py-16 sm:py-20"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-cyan-700">
                  {categoryIcons[category]}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">
                    {categoryLabels[category]}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {categoryDescriptions[category]}
                  </p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((bm) => (
                  <BenchmarkCard key={bm.slug} benchmark={bm} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA Section */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 text-center shadow-sm sm:p-12">
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
              Join the TPC
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-slate-500">
              Influence benchmark development, gain early access to
              proceedings, and help shape industry standards.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
              >
                Learn About Membership
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                About the TPC
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
