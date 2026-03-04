import type { Metadata } from "next";
import { specifications } from "@/data/specs";
import SpecsTable from "@/components/SpecsTable";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "Specifications & Downloads",
  description:
    "Download current TPC benchmark specifications and source code tools.",
};

export default function SpecificationsPage() {
  const active = specifications.filter((s) => s.category === "active");
  const common = specifications.filter((s) => s.category === "common");
  const documents = specifications.filter((s) => s.category === "documents");
  const obsolete = specifications.filter((s) => s.category === "obsolete");

  return (
    <>
      <Hero
        title="Specifications & Downloads"
        subtitle="Download current benchmark specifications, source code tools, and TPC organizational documents."
        compact
      />

      <section className="border-t border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Use of these documents and collateral is subject to the{" "}
            <a
              href="http://www.tpc.org/tpc_documents_current_versions/pdf/tpc_fair_use_quick_reference_v1.0.0.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-amber-600"
            >
              TPC&rsquo;s Fair Use Policies
            </a>
            .
          </p>

          <SpecsTable specs={active} title="Active Benchmarks" />
          <SpecsTable specs={common} title="Common Specifications" />
          <SpecsTable specs={documents} title="TPC Documents" />
          <SpecsTable specs={obsolete} title="Obsolete Workloads (Latest Version)" />
        </div>
      </section>
    </>
  );
}
