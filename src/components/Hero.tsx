interface HeroProps {
  title: string;
  subtitle?: string;
  compact?: boolean;
}

export default function Hero({ title, subtitle, compact }: HeroProps) {
  return (
    <section
      className={`relative overflow-hidden ${compact ? "pb-12 pt-28" : "pb-20 pt-32"}`}
    >
      {/* Gradient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-100/40 blur-3xl" />
        <div className="absolute -top-24 left-1/3 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-blue-100/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          className={`font-semibold tracking-tight text-slate-900 ${compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-4 max-w-2xl text-slate-500 ${compact ? "text-base" : "text-lg sm:text-xl"}`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
