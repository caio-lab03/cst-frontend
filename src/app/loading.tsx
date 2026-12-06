// Esqueleto no formato real das telas autenticadas: menu, título, linha de indicadores e lista.
export default function Loading() {
  return (
    <div className="flex min-h-screen" aria-busy="true" aria-live="polite">
      <span className="sr-only">Carregando…</span>
      <div className="surface-raised hidden h-screen w-64 shrink-0 flex-col gap-3 border-y-0 border-l-0 p-5 md:flex">
        <div className="skeleton h-10 w-28" />
        <div className="mt-6 flex flex-col gap-2">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="skeleton h-8 w-full" />
          ))}
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <div className="skeleton h-8 w-72" />
        <div className="skeleton mt-3 h-4 w-96 max-w-full" />
        <div className="surface mt-6 flex flex-wrap rounded-lg">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="min-w-[9.5rem] flex-1 border-r border-border p-5 last:border-r-0">
              <div className="skeleton h-3 w-24" />
              <div className="skeleton mt-3 h-7 w-14" />
            </div>
          ))}
        </div>
        <div className="surface mt-8 divide-y divide-border rounded-lg">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-4">
              <div className="skeleton h-8 w-8 rounded-full" />
              <div className="flex-1">
                <div className="skeleton h-4 w-2/3" />
                <div className="skeleton mt-2 h-3 w-1/3" />
              </div>
              <div className="skeleton h-5 w-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
