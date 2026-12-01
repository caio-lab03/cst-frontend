"use client";

// Fallback de último nível: só dispara se o próprio layout raiz quebrar.
// Precisa renderizar <html>/<body> porque substitui o layout inteiro — por
// isso usa cores literais em vez dos tokens do tema (podem não estar disponíveis aqui).
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui, sans-serif", background: "#fff", color: "#1e2749", textAlign: "center", padding: "2rem" }}>
        <div>
          <p style={{ fontSize: "1.25rem", fontWeight: 600 }}>Algo deu errado</p>
          <p style={{ marginTop: "0.5rem", color: "#6b7280" }}>
            Não foi possível carregar a aplicação agora. Tente novamente.
          </p>
          <button
            onClick={() => reset()}
            style={{ marginTop: "1.5rem", borderRadius: "0.75rem", background: "#1e2749", color: "#fff", padding: "0.75rem 1.25rem", fontWeight: 600, border: "none", cursor: "pointer" }}
          >
            Tentar novamente
          </button>
        </div>
      </body>
    </html>
  );
}
