"use client";

const UnderMaintenance = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-6 py-12 text-center">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.09),transparent_65%)]" />

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px,transparent 1px),linear-gradient(90deg,#ffffff 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 flex max-w-xl flex-col items-center">
        {/* Animated visual */}
        <div className="relative mb-10 flex h-32 w-32 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-orange-500/20" />

          <div className="absolute inset-2 rounded-full border border-dashed border-orange-500/30 animate-[spin_18s_linear_infinite]" />

          <div className="absolute inset-5 rounded-full border border-orange-500/20 animate-pulse" />

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 shadow-[0_0_35px_rgba(249,115,22,0.15)]">
            <span className="text-3xl font-bold text-orange-500">C</span>
          </div>

          {/* Orbiting dot */}
          <div className="absolute inset-0 animate-[spin_5s_linear_infinite]">
            <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-orange-500 shadow-[0_0_12px_#f97316]" />
          </div>
        </div>

        {/* Status */}
        <div className="mb-6 flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/[0.06] px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-orange-400">
            Under Maintenance
          </span>
        </div>

        {/* Heading */}
        <h1 className="mb-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          We&apos;re building
          <br />
          <span className="text-orange-500">something bigger.</span>
        </h1>

        {/* Description */}
        <p className="max-w-md text-sm leading-7 text-neutral-400 sm:text-base">
          ColossalCodes is temporarily offline while we work on improvements to
          the platform. We&apos;re rebuilding, refining, and preparing for
          what&apos;s next.
        </p>

        {/* Divider */}
        <div className="my-9 h-px w-20 bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

        {/* Brand */}
        <p className="text-sm font-semibold tracking-wide text-neutral-200">
          COLOSSAL<span className="text-orange-500">CODES</span>
        </p>

        <p className="mt-3 text-xs text-neutral-600">
          A better learning experience is in the making.
        </p>

        {/* YouTube */}
        <a
          href="https://youtube.com/@colossalcodes"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 text-xs font-medium text-neutral-400 transition-colors hover:text-orange-400"
        >
          Follow our journey on YouTube
          <span className="ml-1 text-orange-500">↗</span>
        </a>

        {/* Footer */}
        <footer className="mt-14 text-[11px] tracking-wide text-neutral-700">
          © {new Date().getFullYear()} ColossalCodes. All rights reserved.
        </footer>
      </div>
    </main>
  );
};

export default UnderMaintenance;
