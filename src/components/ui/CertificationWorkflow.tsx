import { formatarData } from "@/lib/dados";
import type { StatusCertificacao } from "@/lib/status";

export type SolicitacaoWorkflow = {
  status: StatusCertificacao;
  usuario_perfil?: string;
  nota: number;
  criado_em: string;
  decidido_em?: string | null;
  certificado?: { codigo_validacao: string; data_emissao: string } | null;
};

type Estado = "concluida" | "atual" | "pendente" | "reprovada" | "sem-registro";

type Etapa = { titulo: string; estado: Estado; detalhe: string; data?: string | null };

const estadoTexto: Record<Estado, string> = {
  concluida: "Concluída",
  atual: "Aguardando",
  pendente: "Pendente",
  reprovada: "Reprovada",
  "sem-registro": "Sem registro",
};

const estadoCor: Record<Estado, string> = {
  concluida: "border-stamp-success bg-stamp-success text-on-solid",
  atual: "border-stamp-warning text-stamp-warning",
  pendente: "border-border text-ink-muted",
  reprovada: "border-stamp-danger bg-stamp-danger text-on-solid",
  "sem-registro": "border-border text-ink-muted",
};

function etapas(s: SolicitacaoWorkflow): Etapa[] {
  const formador = s.usuario_perfil === "instrutor" ? "Supervisor" : "Instrutor formador";
  const elegibilidade: Etapa = {
    titulo: "Elegibilidade",
    estado: "concluida",
    detalhe: `Aprovação no módulo final, nota ${s.nota}%`,
  };
  const solicitacao: Etapa = {
    titulo: "Solicitação",
    estado: "concluida",
    detalhe: "Registrada ao concluir a trilha",
    data: s.criado_em,
  };

  // O backend guarda só a última decisão (decidido_em): a data de uma instância
  // anterior não fica registrada, e numa reprovação não se sabe qual instância decidiu.
  switch (s.status) {
    case "aguardando_aprovacao":
      return [
        elegibilidade,
        solicitacao,
        { titulo: `Aprovação — ${formador}`, estado: "atual", detalhe: "Análise pedagógica em curso" },
        { titulo: "Validação da coordenação", estado: "pendente", detalhe: "Depende da 1ª aprovação" },
        { titulo: "Certificação", estado: "pendente", detalhe: "Emitida após as duas instâncias" },
      ];
    case "aguardando_validacao":
      return [
        elegibilidade,
        solicitacao,
        { titulo: `Aprovação — ${formador}`, estado: "concluida", detalhe: "Aprovada", data: s.decidido_em },
        { titulo: "Validação da coordenação", estado: "atual", detalhe: "Validação institucional em curso" },
        { titulo: "Certificação", estado: "pendente", detalhe: "Emitida após a validação" },
      ];
    case "emitido":
      return [
        elegibilidade,
        solicitacao,
        { titulo: `Aprovação — ${formador}`, estado: "concluida", detalhe: "Aprovada" },
        { titulo: "Validação da coordenação", estado: "concluida", detalhe: "Validada", data: s.decidido_em },
        {
          titulo: "Certificação",
          estado: "concluida",
          detalhe: s.certificado ? `Código ${s.certificado.codigo_validacao}` : "Validada",
          data: s.certificado?.data_emissao,
        },
      ];
    case "recusado":
      return [
        elegibilidade,
        solicitacao,
        { titulo: `Aprovação — ${formador}`, estado: "sem-registro", detalhe: "Instância da decisão não registrada" },
        { titulo: "Validação da coordenação", estado: "sem-registro", detalhe: "Instância da decisão não registrada" },
        { titulo: "Certificação", estado: "reprovada", detalhe: "Solicitação reprovada", data: s.decidido_em },
      ];
  }
}

/** Fluxo da certificação em 2 instâncias, com situação e data de cada etapa. */
export function CertificationWorkflow({ solicitacao }: { solicitacao: SolicitacaoWorkflow }) {
  const lista = etapas(solicitacao);
  return (
    <ol className="grid grid-cols-1 gap-0 sm:grid-cols-5" aria-label="Etapas da certificação">
      {lista.map((e, i) => (
        <li
          key={e.titulo}
          aria-current={e.estado === "atual" ? "step" : undefined}
          className="relative flex gap-3 pb-5 sm:flex-col sm:gap-2 sm:pr-4 sm:pb-0"
        >
          {i < lista.length - 1 && (
            <span
              aria-hidden
              className="absolute top-8 bottom-0 left-[15px] w-px bg-border sm:top-[15px] sm:right-0 sm:bottom-auto sm:left-8 sm:h-px sm:w-auto"
            />
          )}
          <span
            aria-hidden
            className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] bg-surface font-mono text-sm tabular-nums ${estadoCor[e.estado]}`}
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <p className="text-label text-ink">{e.titulo}</p>
            <p className="text-caption mt-0.5 font-semibold text-ink">{estadoTexto[e.estado]}</p>
            <p className="text-caption text-ink-muted">{e.detalhe}</p>
            {e.data && <p className="mt-0.5 font-mono text-xs tabular-nums text-ink-muted">{formatarData(e.data)}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
