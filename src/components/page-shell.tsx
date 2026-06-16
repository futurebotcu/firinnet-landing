export function PageShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-gradient-to-b from-white to-cream">
      <div className="container-page max-w-3xl py-16 lg:py-24">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>
        ) : null}
        <div className="mt-10 space-y-6 leading-relaxed text-ink-soft">
          {children}
        </div>
      </div>
    </section>
  );
}
