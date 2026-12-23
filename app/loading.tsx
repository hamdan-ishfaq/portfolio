export default function Loading() {
  return (
    <main className="min-h-screen px-lg pt-28 pb-2xl">
      <div className="max-w-[1200px] mx-auto space-y-6 animate-pulse">
        <div className="glass-card rounded-2xl p-8 md:p-10 space-y-6">
          <div className="h-4 w-32 rounded bg-on-surface/8" />
          <div className="h-12 md:h-16 w-3/4 rounded bg-on-surface/8" />
          <div className="h-5 w-2/3 rounded bg-on-surface/8" />
          <div className="flex gap-3 pt-4">
            <div className="h-11 w-32 rounded-lg bg-on-surface/8" />
            <div className="h-11 w-40 rounded-lg bg-on-surface/8" />
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-6 h-72 " />
          <div className="glass-card rounded-2xl p-6 h-72 " />
        </div>
      </div>
    </main>
  );
}
