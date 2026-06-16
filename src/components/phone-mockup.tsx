/**
 * Stylized placeholder of the FırınNet mobile app.
 * Intentionally abstract — it should look premium without implying
 * features that do not exist yet.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      {/* soft glow behind the device */}
      <div
        className="absolute -inset-8 -z-10 rounded-[3rem] bg-accent-tint blur-2xl"
        aria-hidden="true"
      />

      <div className="rounded-[2.75rem] border border-line bg-ink p-2.5 shadow-2xl shadow-black/15">
        <div className="overflow-hidden rounded-[2.25rem] bg-cream">
          {/* status / app bar */}
          <div className="flex items-center justify-between bg-white px-5 pb-3 pt-5">
            <span className="text-sm font-semibold tracking-tight text-ink">
              Fırın<span className="text-accent-strong">Net</span>
            </span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-accent-tint text-xs font-bold text-accent-strong">
              FN
            </span>
          </div>

          {/* feed-like placeholder content */}
          <div className="space-y-3 px-4 pb-6 pt-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-accent" />
                <div className="space-y-1.5">
                  <div className="h-2 w-24 rounded-full bg-ink/15" />
                  <div className="h-2 w-16 rounded-full bg-ink/10" />
                </div>
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-full rounded-full bg-ink/10" />
                <div className="h-2 w-4/5 rounded-full bg-ink/10" />
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-20 rounded-full bg-ink/15" />
                <div className="rounded-full bg-accent-tint px-2 py-1">
                  <div className="h-2 w-10 rounded-full bg-accent-strong/50" />
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="h-12 rounded-xl bg-cream-deep" />
                <div className="h-12 rounded-xl bg-cream-deep" />
              </div>
            </div>

            <div className="rounded-2xl bg-ink p-4">
              <div className="h-2.5 w-16 rounded-full bg-white/30" />
              <div className="mt-2.5 h-2 w-28 rounded-full bg-white/15" />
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
  );
}
