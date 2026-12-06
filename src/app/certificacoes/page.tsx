import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { SummaryLedger } from "@/components/ui/SummaryLedger";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { api } from "@/lib/api";
import { decidirCertificacao } from "@/lib/acoes";
import { formatarData, perfilLabel, type Perfil } from "@/lib/dados";
import { consomeJornadaDeCurso, perfisBase } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";
import { situacaoCertificacao } from "@/lib/status";

export const metadata = {
  title: "Certificações — CST",
};

type SolicitacaoApi = {
  id: number;
  usuario_nome: string;
  usuario_perfil: Perfil;
  modulo_titulo: string;
  nota: number;
  status: "aguardando_aprovacao" | "aguardando_validacao";
  criado_em: string;
  decidido_em?: string | null;
};

function Fila({
  titulo,
  descricao,
  itens,
  podeDecidir,
  vazio,
}: {
  titulo: string;
  descricao: string;
  itens: SolicitacaoApi[];
  podeDecidir: boolean;
  vazio: string;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-subtitle">{titulo}</h2>
      <p className="text-caption mt-1 mb-4 text-ink-muted">{descricao}</p>
      {itens.length === 0 ? (
        <Vazio>{vazio}</Vazio>
      ) : (
        <Tabela colunas={["Nº", "Participante", "Módulo final", "Nota", "Situação", podeDecidir ? "Decisão" : ""]}>
          {itens.map((s) => (
            <tr key={s.id}>
              <td className="px-4 py-3 font-mono tabular-nums text-ink-muted">{String(s.id).padStart(5, "0")}</td>
              <td className="px-4 py-3">
                <div className="font-semibold text-ink">{s.usuario_nome}</div>
                <div className="text-ink-muted">{perfilLabel[s.usuario_perfil]}</div>
                <div className="font-mono text-xs tabular-nums text-ink-muted">
                  registrada em {formatarData(s.criado_em)}
                </div>
              </td>
              <td className="px-4 py-3">{s.modulo_titulo}</td>
              <td className="px-4 py-3 font-mono tabular-nums">{s.nota}%</td>
              <td className="px-4 py-3">
                <StatusStamp situacao={situacaoCertificacao(s.status, s.usuario_perfil)} />
                {s.status === "aguardando_validacao" && s.decidido_em && (
                  <div className="mt-1 font-mono text-xs tabular-nums text-ink-muted">
                    1ª aprovação em {formatarData(s.decidido_em)}
                  </div>
                )}
              </td>
              <td className="px-4 py-3">
                {podeDecidir && (
                  <form action={decidirCertificacao} className="flex flex-wrap gap-2">
                    <input type="hidden" name="id" value={s.id} />
                    <Button type="submit" name="decisao" value="aprovar" className="!min-h-9 !px-4 !py-1.5">
                      {s.status === "aguardando_validacao" ? "Validar" : "Aprovar"}
                    </Button>
                    <Button
                      type="submit"
                      name="decisao"
                      value="recusar"
                      variant="outline"
                      className="!min-h-9 !border-stamp-danger !px-4 !py-1.5 !text-stamp-danger hover:!bg-danger-subtle"
                    >
                      Reprovar
                    </Button>
                  </form>
                )}
              </td>
            </tr>
          ))}
        </Tabela>
      )}
    </section>
  );
}

export default async function CertificacoesPage() {
  const sessao = await exigirSessao();
  if (consomeJornadaDeCurso(sessao)) redirect("/nao-autorizado");

  const token = await obterToken();
  const pendentes = await api.get<SolicitacaoApi[]>("/avaliacoes/certificacoes/pendentes", {
    token: token ?? undefined,
  });

  const primeira = pendentes.filter((s) => s.status === "aguardando_aprovacao");
  const segunda = pendentes.filter((s) => s.status === "aguardando_validacao");
  // Só a Coordenação (Gestor, Coordenador, Secretário) valida a 2ª instância — regra do backend.
  const coordenacao = perfisBase.includes(sessao.perfil);

  return (
    <AppShell>
      <h1 className="text-section-title">Certificações</h1>
      <p className="text-body mt-1 max-w-2xl text-ink-muted">
        Cada certificação passa por duas instâncias obrigatórias: a aprovação do formador direto e a validação da
        Coordenação. A primeira aprovação não é a certificação final.
      </p>

      <SummaryLedger
        className="mt-6"
        items={[
          { label: "Aguardando 1ª aprovação", value: primeira.length, acao: true },
          { label: "Aguardando validação", value: segunda.length, acao: coordenacao },
        ]}
      />

      <Fila
        titulo="1ª instância — aprovação do formador"
        descricao="Instrutor formador aprova Facilitadores; Supervisor aprova Instrutores. A Coordenação também pode decidir nesta etapa."
        itens={primeira}
        podeDecidir
        vazio="Não há certificações aguardando aprovação."
      />

      <Fila
        titulo="2ª instância — validação da coordenação"
        descricao={
          coordenacao
            ? "Somente após esta validação o certificado é emitido."
            : "Etapa exclusiva da Coordenação. Você acompanha, mas não decide aqui."
        }
        itens={segunda}
        podeDecidir={coordenacao}
        vazio="Não há certificações aguardando validação."
      />
    </AppShell>
  );
}
