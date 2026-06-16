import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 font-semibold tracking-tight text-ink ${className}`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent shadow-sm">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          {/* minimal network node mark */}
          <circle cx="6" cy="6" r="2.4" fill="#16181d" />
          <circle cx="18" cy="6" r="2.4" fill="#16181d" />
          <circle cx="12" cy="18" r="2.4" fill="#16181d" />
          <path
            d="M6 6 18 6 12 18Z"
            fill="none"
            stroke="#16181d"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-lg">
        Fırın<span className="text-accent-strong">Net</span>
      </span>
    </Link>
  );
}
