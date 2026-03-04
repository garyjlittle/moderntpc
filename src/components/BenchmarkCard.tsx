import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { type Benchmark } from "@/data/benchmarks";
import { categoryColors } from "@/lib/utils";

export default function BenchmarkCard({ benchmark }: { benchmark: Benchmark }) {
  const colors = categoryColors[benchmark.category];
  return (
    <Link
      href={`/benchmarks/${benchmark.slug}`}
      className={`group flex flex-col rounded-xl border ${colors.border} ${colors.bg} p-6 transition-all hover:shadow-md`}
    >
      <div className="mb-3 flex items-start justify-between">
        <span className={`inline-block rounded-md px-2.5 py-1 text-xs font-medium ${colors.badge}`}>
          {benchmark.type}
        </span>
        <span className="font-mono text-xs text-slate-400">
          v{benchmark.version}
        </span>
      </div>

      <h3 className="mb-2 text-xl font-semibold text-slate-900">
        {benchmark.name}
      </h3>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-500">
        {benchmark.summary}
      </p>

      <div className="flex items-center justify-between">
        {benchmark.metric !== "N/A" && (
          <span className="font-mono text-xs text-slate-400">
            Metric: {benchmark.metric}
          </span>
        )}
        <span className="ml-auto flex items-center gap-1 text-sm font-medium text-cyan-700 transition-colors group-hover:text-cyan-600">
          View details
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
