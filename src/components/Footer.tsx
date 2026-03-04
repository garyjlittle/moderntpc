import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-600 font-mono text-sm font-bold text-white">
                T
              </div>
              <span className="text-lg font-semibold text-slate-900">TPC</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500">
              Transaction Processing Performance Council. A non-profit
              corporation focused on developing data-centric benchmark standards.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-700">
              Benchmarks
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                ["TPC-C", "/benchmarks/tpc-c"],
                ["TPC-H", "/benchmarks/tpc-h"],
                ["TPC-DS", "/benchmarks/tpc-ds"],
                ["TPCx-AI", "/benchmarks/tpcx-ai"],
                ["TPCx-IoT", "/benchmarks/tpcx-iot"],
                ["All Benchmarks", "/benchmarks"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-slate-500 transition-colors hover:text-cyan-700"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-700">
              Resources
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                ["Specifications", "/specifications"],
                ["TPCTC Conference", "/conference"],
                ["About the TPC", "/about"],
                ["Join the TPC", "/membership"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-slate-500 transition-colors hover:text-cyan-700"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-700">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-slate-500">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  781 Beach St, Suite 302
                  <br />
                  San Francisco, CA 94109
                </span>
              </li>
              <li className="flex items-center gap-2 text-slate-500">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                <span>415-561-6272</span>
              </li>
              <li className="flex items-center gap-2 text-slate-500">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <a
                  href="mailto:info@tpc.org"
                  className="transition-colors hover:text-cyan-700"
                >
                  info@tpc.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          &copy; 2001&ndash;{new Date().getFullYear()} Transaction Processing
          Performance Council. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
