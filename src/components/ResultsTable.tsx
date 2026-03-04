import { ExternalLink } from "lucide-react";
import { type BenchmarkResult } from "@/data/results";

export default function ResultsTable({
  results,
}: {
  results: BenchmarkResult[];
}) {
  return (
    <div className="space-y-3">
      {results.map((r, i) => (
        <a
          key={i}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-slate-300 hover:shadow-sm sm:flex-row sm:items-center"
        >
          <div className="flex shrink-0 items-center gap-3">
            <span className="w-20 shrink-0 rounded-md bg-slate-100 px-2 py-1 text-center font-mono text-xs text-slate-500">
              {r.date}
            </span>
            <span className="shrink-0 rounded-md bg-cyan-50 px-2.5 py-1 text-xs font-medium text-cyan-700">
              {r.benchmark}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <span className="text-sm font-medium text-slate-800">{r.company}</span>
            <span className="mx-2 text-slate-300">&mdash;</span>
            <span className="font-mono text-sm text-slate-600">
              {r.value} {r.metric}
            </span>
            <span className="mx-2 text-slate-200">|</span>
            <span className="font-mono text-xs text-slate-400">
              {r.pricePerformance}
            </span>
          </div>

          <ExternalLink className="hidden h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-cyan-600 sm:block" />
        </a>
      ))}
    </div>
  );
}
