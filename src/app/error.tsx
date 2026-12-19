"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-10 text-center">
      <div className="surface-raised w-full max-w-md rounded-lg p-8">
        <p className="text-section-title font-semibold text-ink">Algo deu errado</p>
        <p className="text-body mt-2 text-ink-muted">
          Não foi possível concluir essa ação agora. Tente novamente em instantes.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-on-solid transition-colors duration-150 active:scale-[0.98] hover:bg-primary-hover"
          >
            Tentar novamente
          </button>
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-primary bg-surface px-5 py-3 text-sm font-semibold text-primary transition-colors duration-150 active:scale-[0.98] hover:bg-primary-subtle"
          >
            Voltar ao login
          </Link>
        </div>
      </div>
    </div>
  );
}
