import type { EstadoForm } from "@/lib/acoes";
import { StatusBanner } from "./StatusBanner";

/** Mostra o resultado de uma Server Action (erro ou sucesso, com detalhes por linha). */
export function Aviso({ estado }: { estado: EstadoForm }) {
  if (!estado.erro && !estado.ok) return null;
  return (
    <div role={estado.erro ? "alert" : "status"} className="flex flex-col gap-2">
      <StatusBanner
        tone={estado.erro ? "danger" : "success"}
        title={estado.erro ?? estado.ok ?? ""}
        description={estado.link ? `Link do convite (modo demonstração): ${estado.link}` : ""}
      />
      {estado.detalhes && estado.detalhes.length > 0 && (
        <ul className="list-disc pl-6 text-caption text-ink-muted">
          {estado.detalhes.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
