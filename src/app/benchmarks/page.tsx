import type { Metadata } from "next";
import {
  benchmarks,
  categoryLabels,
  categoryDescriptions,
  type BenchmarkCategory,
} from "@/data/benchmarks";
import BenchmarkCard from "@/components/BenchmarkCard";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "Benchmarks",
  description: "Explore all TPC benchmarks for transaction processing, decision support, AI, Big Data, IoT and more.",
};

const categories: BenchmarkCategory[] = ["enterprise", "express"];

export default function BenchmarksPage() {
  return (
    <>
      <Hero
        title="TPC Benchmarks"
        subtitle="Industry-standard benchmarks for transaction processing, decision support, AI, Big Data, IoT, virtualization and more."
        compact
      />

      {categories.map((cat) => {
        const items = benchmarks.filter((b) => b.category === cat);
        return (
          <section key={cat} className="border-t border-slate-200 py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                {categoryLabels[cat]}
              </h2>
              <p className="mb-6 text-sm text-slate-500">
                {categoryDescriptions[cat]}
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((bm) => (
                  <BenchmarkCard key={bm.slug} benchmark={bm} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Common Specifications note */}
      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-2 text-xl font-semibold text-slate-900">
            Common Specifications
          </h2>
          <p className="mb-4 text-sm text-slate-500">
            Shared specifications for pricing methodology and energy consumption
            measurement across all TPC benchmarks.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
              <h3 className="mb-2 text-lg font-semibold text-slate-900">TPC-Pricing</h3>
              <p className="text-sm text-slate-600">
                A single pricing specification consistent for all TPC benchmarks,
                ensuring that prices used in published TPC results are verifiable.
              </p>
              <span className="mt-3 inline-block font-mono text-xs text-slate-400">
                v2.9.0
              </span>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
              <h3 className="mb-2 text-lg font-semibold text-slate-900">TPC-Energy</h3>
              <p className="text-sm text-slate-600">
                Rules and methodology for measuring and reporting energy metrics
                in TPC benchmarks, including server and disk energy consumption.
              </p>
              <span className="mt-3 inline-block font-mono text-xs text-slate-400">
                v1.5.0
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Obsolete benchmarks */}
      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-2 text-xl font-semibold text-slate-900">
            Obsolete Benchmarks
          </h2>
          <p className="mb-4 text-sm text-slate-500">
            Historical benchmarks that have been superseded by newer standards.
          </p>
          <div className="flex flex-wrap gap-2">
            {["TPC-A", "TPC-App", "TPC-B", "TPC-D", "TPC-R", "TPC-W"].map(
              (name) => (
                <span
                  key={name}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-400"
                >
                  {name}
                </span>
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
}
