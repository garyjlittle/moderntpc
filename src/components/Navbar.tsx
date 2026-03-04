"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const benchmarkLinks = [
  { label: "All Benchmarks", href: "/benchmarks" },
  { label: "TPC-C", href: "/benchmarks/tpc-c" },
  { label: "TPC-DS", href: "/benchmarks/tpc-ds" },
  { label: "TPC-E", href: "/benchmarks/tpc-e" },
  { label: "TPC-H", href: "/benchmarks/tpc-h" },
  { label: "TPCx-AI", href: "/benchmarks/tpcx-ai" },
  { label: "TPCx-BB", href: "/benchmarks/tpcx-bb" },
  { label: "TPCx-HCI", href: "/benchmarks/tpcx-hci" },
  { label: "TPCx-HS", href: "/benchmarks/tpcx-hs" },
  { label: "TPCx-IoT", href: "/benchmarks/tpcx-iot" },
  { label: "TPCx-V", href: "/benchmarks/tpcx-v" },
];

const navLinks = [
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "Specifications", href: "/specifications" },
  { label: "TPCTC", href: "/conference" },
  { label: "Membership", href: "/membership" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [benchDropdown, setBenchDropdown] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-600 font-mono text-sm font-bold text-white">
            T
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            TPC
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          <div
            className="relative"
            onMouseEnter={() => setBenchDropdown(true)}
            onMouseLeave={() => setBenchDropdown(false)}
          >
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900">
              Benchmarks
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {benchDropdown && (
              <div className="absolute left-0 top-full w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-200/50">
                {benchmarkLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 md:hidden">
          <div className="py-2">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Benchmarks
            </p>
            {benchmarkLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-slate-100 py-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
