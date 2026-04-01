function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-6 py-12">
        <div className="w-full rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
          <span className="mb-3 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
            Projeto 01
          </span>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Bin2Dec</h1>

          <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
            Conversor de binário para decimal desenvolvido com React, TypeScript, Vite e Tailwind
            CSS.
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
