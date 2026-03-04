import { FileText, Download } from "lucide-react";
import { type Specification } from "@/data/specs";

export default function SpecsTable({
  specs,
  title,
}: {
  specs: Specification[];
  title: string;
}) {
  if (specs.length === 0) return null;

  return (
    <div className="mb-10">
      <h2 className="mb-4 text-xl font-semibold text-slate-900">{title}</h2>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Benchmark / Document
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Version
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Specification
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-500">
                Source Code
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {specs.map((s) => (
              <tr
                key={`${s.benchmark}-${s.version}`}
                className="transition-colors hover:bg-slate-50"
              >
                <td className="px-4 py-3 font-medium text-slate-800">
                  {s.benchmark}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">
                    {s.version}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <a
                    href={s.specPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-cyan-700 hover:text-cyan-600"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    PDF
                  </a>
                </td>
                <td className="px-4 py-3">
                  {s.sourceCodeUrl ? (
                    <a
                      href={s.sourceCodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-cyan-700 hover:text-cyan-600"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </a>
                  ) : (
                    <span className="text-slate-300">n/a</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
