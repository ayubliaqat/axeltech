
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-6xl">
          Welcome to{" "}
          <span className="text-burnt-orange">AxelTech</span>
        </h1>

        <p className="text-lg text-slate">
          Digital Marketing & Software Development
        </p>

        <button className="rounded-lg bg-amber px-8 py-3 font-semibold text-navy transition-colors hover:bg-burnt-orange hover:text-white">
          Get Started
        </button>
      </div>
    </main>
  );
}
