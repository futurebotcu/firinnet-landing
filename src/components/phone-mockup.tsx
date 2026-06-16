import { NetworkIcon, MarketIcon } from "@/components/icons";

/**
 * Stylized placeholder of the FırınNet mobile app.
 * Intentionally abstract — it should look premium without implying
 * features that do not exist yet.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      {/* layered ambient glow */}
      <div
        className="absolute -inset-10 -z-10 rounded-[3.5rem] bg-gradient-to-tr from-accent-tint via-cream to-white blur-2xl"
        aria-hidden="true"
      />
      <div
        className="animate-glow absolute -right-6 top-10 -z-10 h-40 w-40 rounded-full bg-accent/25 blur-3xl"
        aria-hidden="true"
      />

      {/* device */}
      <div className="animate-float relative rounded-[2.85rem] bg-gradient-to-b from-[#2a2d35] to-ink p-[3px] shadow-float will-change-transform">
        <div className="rounded-[2.7rem] border border-black/40 bg-ink p-2.5">
          <div className="overflow-hidden rounded-[2.25rem] bg-cream">
            {/* notch */}
            <div className="relative bg-white pt-3">
              <div className="mx-auto h-1.5 w-20 rounded-full bg-ink/15" />
            </div>

            {/* app bar */}
            <div className="flex items-center justify-between bg-white px-5 pb-3 pt-3">
              <span className="text-sm font-semibold tracking-tight text-ink">
                Fırın<span className="text-accent-deep">Net</span>
              </span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-[0.6rem] font-bold text-ink">
                FN
              </span>
            </div>

            {/* feed-like placeholder content */}
            <div className="space-y-3 px-4 pb-5 pt-4">
              {/* post card */}
              <div className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-line/70">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-accent to-accent-strong" />
                  <div className="space-y-1.5">
                    <div className="h-2 w-24 rounded-full bg-ink/15" />
                    <div className="h-2 w-16 rounded-full bg-ink/10" />
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2 w-full rounded-full bg-ink/10" />
                  <div className="h-2 w-4/5 rounded-full bg-ink/10" />
                </div>
                <div className="mt-3 flex gap-4">
                  <div className="h-2 w-10 rounded-full bg-ink/10" />
                  <div className="h-2 w-10 rounded-full bg-ink/10" />
                </div>
              </div>

              {/* offer card */}
              <div className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-line/70">
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-20 rounded-full bg-ink/15" />
                  <div className="rounded-full bg-accent-tint px-2.5 py-1 text-[0.55rem] font-bold tracking-wide text-accent-deep">
                    TEKLİF
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="h-12 rounded-xl bg-cream-deep" />
                  <div className="h-12 rounded-xl bg-cream-deep" />
                </div>
              </div>
            </div>

            {/* bottom tab bar */}
            <div className="flex items-center justify-around border-t border-line bg-white px-4 py-3">
              {[true, false, false, false].map((active, i) => (
                <div
                  key={i}
                  className={`h-6 w-6 rounded-lg ${
                    active ? "bg-accent" : "bg-ink/10"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating accent card — connections */}
      <div className="animate-float-slow absolute -left-8 top-20 hidden rounded-2xl border border-white/60 bg-white/75 p-3 shadow-float ring-1 ring-line/60 backdrop-blur-md will-change-transform sm:flex sm:items-center sm:gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-tint text-accent-deep">
          <NetworkIcon className="h-5 w-5" />
        </span>
        <div>
          <div className="text-xs font-semibold text-ink">Yeni bağlantı</div>
          <div className="text-[0.65rem] text-ink-faint">Sektör ağında</div>
        </div>
      </div>

      {/* floating accent card — offer */}
      <div className="animate-float absolute -right-6 bottom-16 hidden rounded-2xl border border-white/60 bg-white/75 p-3 shadow-float ring-1 ring-line/60 backdrop-blur-md will-change-transform [animation-delay:1.5s] sm:flex sm:items-center sm:gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-accent">
          <MarketIcon className="h-5 w-5" />
        </span>
        <div>
          <div className="text-xs font-semibold text-ink">Teklif geldi</div>
          <div className="text-[0.65rem] text-ink-faint">Pazar ağından</div>
        </div>
      </div>
    </div>
  );
}
