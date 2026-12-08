export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-navy">
          <span className="text-burnt-orange">Coming</span> Soon
        </h1>

        <p className="text-base text-slate">
          Something great is on its way.
        </p>

        <div className="h-1 w-20 rounded-full bg-amber" />
      </div>
    </main>
  );
}
