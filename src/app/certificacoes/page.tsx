import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { api } from "@/lib/api";
import { formatarData, perfilLabel, type Perfil } from "@/lib/dados";
import { decidirCertificacao } from "@/lib/acoes";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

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
};

const statusLabel: Record<SolicitacaoApi["status"], string> = {
  aguardando_aprovacao: "Aguardando sua aprovação",
  aguardando_validacao: "Aguardando validação da Coordenação",
};

export default async function CertificacoesPage() {
  const sessao = await exigirSessao();
  if (consomeJornadaDeCurso(sessao)) redirect("/nao-autorizado");

  const token = await obterToken();
  const pendentes = await api.get<SolicitacaoApi[]>("/avaliacoes/certificacoes/pendentes", {
    token: token ?? undefined,
  });

  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">Formação</p>
      <h1 className="text-section-title mt-1">Certificações pendentes</h1>
      <p className="text-body mt-1 mb-6 text-ink-muted">
        Aprovação em 2 instâncias: o formador direto aprova primeiro, a Coordenação valida depois — só aí o
        certificado é emitido.
      </p>

      {pendentes.length === 0 ? (
        <Vazio>Nenhuma certificação pendente no seu escopo.</Vazio>
      ) : (
        <Tabela colunas={["Pessoa", "Perfil", "Módulo", "Nota", "Etapa", "Decisão"]}>
          {pendentes.map((s) => (
            <tr key={s.id}>
              <td className="px-4 py-3">
                <div className="font-semibold">{s.usuario_nome}</div>
                <div className="text-ink-muted">{formatarData(s.criado_em)}</div>
              </td>
              <td className="px-4 py-3">{perfilLabel[s.usuario_perfil]}</td>
              <td className="px-4 py-3">{s.modulo_titulo}</td>
              <td className="px-4 py-3">{s.nota}%</td>
              <td className="px-4 py-3">
                <Badge tone={s.status === "aguardando_aprovacao" ? "warning" : "primary"}>
                  {statusLabel[s.status]}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <form action={decidirCertificacao} className="flex gap-2">
                  <input type="hidden" name="id" value={s.id} />
                  <Button type="submit" name="decisao" value="aprovar" className="!px-4 !py-2">
                    Aprovar
                  </Button>
                  <Button type="submit" name="decisao" value="recusar" variant="danger" className="!px-4 !py-2">
                    Recusar
                  </Button>
                </form>
              </td>
            </tr>
          ))}
        </Tabela>
      )}
    </AppShell>
  );
}
