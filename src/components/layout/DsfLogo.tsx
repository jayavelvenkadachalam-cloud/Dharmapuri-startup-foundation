import Link from "next/link";

export function DsfLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dsc-orange rounded-xl"
      aria-label="Dharmapuri Startup Club Home"
    >
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105 ${
          inverted
            ? "bg-white/15 ring-1 ring-white/25"
            : "bg-dsc-forest"
        }`}
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M9 24C9 16.5 14 10 26 9C25 21 19 26 9 24Z" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 24L18 15" stroke="#FAF8F3" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="11" r="2.2" fill="#FAF8F3" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`font-display text-sm sm:text-base font-extrabold tracking-tight ${inverted ? "text-white" : "text-dsc-forest"}`}>
          Dharmapuri
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${inverted ? "text-orange-200" : "text-dsc-orange"}`}>
          Startup Club
        </span>
      </div>
    </Link>
  );
}
