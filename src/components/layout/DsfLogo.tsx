import Link from "next/link";

export function DsfLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl shadow-sm transition-transform group-hover:scale-105 ${
          inverted
            ? "bg-gradient-to-br from-dsf-gold/20 via-dsf-indigo to-dsf-cyan/30 border border-dsf-gold/40"
            : "bg-gradient-to-br from-dsf-midnight via-dsf-indigo to-dsf-midnight border border-dsf-gold/30"
        }`}
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M7 24L14 14L20.5 20.5L29 9.5"
            stroke="#06B6D4"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="9.5" r="3" fill="#E5A93B" />
          <path
            d="M7 27.5H29"
            stroke="#F6D58E"
            strokeOpacity="0.6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-base font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-dsf-midnight"
          }`}
        >
          DSF <span className="text-dsf-gold">.hub</span>
        </span>
        <span
          className={`text-[10px] font-medium uppercase tracking-wider ${
            inverted ? "text-slate-300" : "text-dsf-muted"
          }`}
        >
          Dharmapuri
        </span>
      </div>
    </Link>
  );
}
