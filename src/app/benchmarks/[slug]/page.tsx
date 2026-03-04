import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FileText, BookOpen, BarChart3 } from "lucide-react";
import { benchmarks, getBenchmarkBySlug } from "@/data/benchmarks";
import { categoryColors } from "@/lib/utils";

export function generateStaticParams() {
  return benchmarks.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bm = getBenchmarkBySlug(slug);
  if (!bm) return {};
  return {
    title: `${bm.name} — ${bm.fullName}`,
    description: bm.summary,
  };
}

export default async function BenchmarkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bm = getBenchmarkBySlug(slug);
  if (!bm) notFound();

  const colors = categoryColors[bm.category];

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pb-12 pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-100/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/benchmarks"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Benchmarks
          </Link>

          <div className="flex flex-wrap items-start gap-3">
            <span
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${colors.badge}`}
            >
              {bm.type}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-500">
              v{bm.version}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs capitalize text-slate-500">
              {bm.category}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            {bm.name}
          </h1>
          <p className="mt-2 text-lg text-slate-600">{bm.fullName}</p>
          {bm.metric !== "N/A" && (
            <p className="mt-1 font-mono text-sm text-slate-400">
              Primary Metric: {bm.metric}
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h2 className="mb-4 text-xl font-semibold text-slate-900">
                Overview
              </h2>
              <p className="leading-relaxed text-slate-600">
                {bm.description}
              </p>

              {bm.characteristics && bm.characteristics.length > 0 && (
                <div className="mt-8">
                  <h3 className="mb-4 text-lg font-semibold text-slate-900">
                    Key Characteristics
                  </h3>
                  <ul className="space-y-2">
                    {bm.characteristics.map((c, i) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-600">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Local Results Page */}
              {bm.localResultsUrl && (
                <Link
                  href={bm.localResultsUrl}
                  className="flex items-center gap-3 rounded-xl border border-cyan-200 bg-cyan-50 p-5 transition-colors hover:border-cyan-300"
                >
                  <BarChart3 className="h-6 w-6 text-cyan-600" />
                  <div>
                    <p className="font-semibold text-slate-900">View All Results</p>
                    <p className="text-sm text-slate-500">
                      Browse {bm.name} benchmark results
                    </p>
                  </div>
                </Link>
              )}

              {/* Specification */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-600">
                  <FileText className="h-4 w-4 text-cyan-600" />
                  Specification
                </h3>
                <a
                  href={bm.specUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-cyan-700 hover:text-cyan-600"
                >
                  View Current Specification
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* More Information */}
              {bm.moreInfoLinks && bm.moreInfoLinks.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-600">
                    <BookOpen className="h-4 w-4 text-cyan-600" />
                    More Information
                  </h3>
                  <ul className="space-y-2">
                    {bm.moreInfoLinks.map((link, i) => (
                      <li key={i}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-1.5 text-sm text-slate-600 hover:text-cyan-700"
                        >
                          <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Results */}
              {bm.resultsLinks && bm.resultsLinks.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-600">
                    <BarChart3 className="h-4 w-4 text-cyan-600" />
                    Results
                  </h3>
                  <ul className="space-y-2">
                    {bm.resultsLinks.map((link, i) => (
                      <li key={i}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-cyan-700 hover:text-cyan-600"
                        >
                          {link.label}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
