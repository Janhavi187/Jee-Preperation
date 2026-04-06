import Link from "next/link";

export default function Home() {
  return (
    <section className="relative flex min-h-[calc(100vh-65px)] items-center justify-center overflow-hidden">
      {/* Gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] animate-float rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] animate-float rounded-full bg-cyan-500/15 blur-[120px]" style={{ animationDelay: "2s" }} />
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/10 blur-[100px]" />
      </div>

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        {/* Badge */}
        <div className="animate-fade-in-up mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-neutral-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
          Free &amp; Open Practice
        </div>

        {/* Title */}
        <h1
          className="animate-fade-in-up text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl"
          style={{ animationDelay: "150ms" }}
        >
          <span className="bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
            JEE Practice
          </span>
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Portal
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-in-up mx-auto mt-6 max-w-lg text-lg leading-relaxed text-neutral-400 sm:text-xl"
          style={{ animationDelay: "300ms" }}
        >
          Sharpen your concepts with instant feedback.
          <br className="hidden sm:block" />
          Physics · Chemistry · Mathematics
        </p>

        {/* CTA */}
        <div
          className="animate-fade-in-up mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          style={{ animationDelay: "450ms" }}
        >
          <Link
            href="/dashboard"
            className="animate-glow-pulse group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-8 py-3.5 text-base font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-violet-500/25"
          >
            Start Practice
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
          <span className="text-sm text-neutral-500">
            10 curated questions · No sign-up required
          </span>
        </div>

        {/* Stats */}
        <div
          className="animate-fade-in-up mt-16 grid grid-cols-3 gap-8 border-t border-white/5 pt-8"
          style={{ animationDelay: "600ms" }}
        >
          {[
            { label: "Questions", value: "10+" },
            { label: "Subjects", value: "3" },
            { label: "Cost", value: "Free" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs tracking-wide text-neutral-500 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
