import Link from "next/link";

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <path
        fill="#00d3ff"
        d="M48 59.49v393a4.33 4.33 0 0 0 7.37 3.07L260 256 55.37 56.42A4.33 4.33 0 0 0 48 59.49Z"
      />
      <path
        fill="#00f076"
        d="m345.8 174 76.66-44.23L86.4 58.66a4.31 4.31 0 0 0-4.95 1.07L260 256Z"
      />
      <path
        fill="#ffce00"
        d="M345.8 338 260 256l85.8-82 76.36 44.05a4.34 4.34 0 0 1 0 7.52Z"
      />
      <path
        fill="#ff3c4c"
        d="m81.45 452.27 4.95 1.07L422.46 382.2 345.8 338 260 256Z"
      />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 512" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
      />
    </svg>
  );
}

type Props = {
  className?: string;
};

export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.firinnet.firin_defter";

export function GooglePlayButton({ className = "" }: Props) {
  return (
    <Link
      href={GOOGLE_PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-ink px-5 py-3.5 text-white shadow-float transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_26px_70px_-22px_rgba(21,23,28,0.55)] active:translate-y-0 active:scale-[0.98] ${className}`}
    >
      {/* subtle top shine */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent"
        aria-hidden="true"
      />
      <GooglePlayIcon className="h-7 w-7 shrink-0" />
      <span className="relative flex flex-col text-left leading-tight">
        <span className="text-[0.65rem] font-medium tracking-wide text-white/65">
          ŞİMDİ İNDİR
        </span>
        <span className="text-base font-semibold">Google Play</span>
      </span>
    </Link>
  );
}

export function AppStoreButton({ className = "" }: Props) {
  return (
    <span
      className={`inline-flex cursor-default items-center gap-3 rounded-2xl border border-line-strong bg-white px-5 py-3.5 shadow-soft ${className}`}
      aria-disabled="true"
    >
      <AppleIcon className="h-7 w-7 shrink-0 text-ink" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[0.65rem] font-medium tracking-wide text-ink-faint">
          YAKINDA
        </span>
        <span className="text-base font-semibold text-ink">App Store</span>
      </span>
    </span>
  );
}

export function StoreButtons({ className = "" }: Props) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <GooglePlayButton />
      <AppStoreButton />
    </div>
  );
}
