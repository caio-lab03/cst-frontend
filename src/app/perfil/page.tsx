import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { perfilLabel } from "@/lib/dados";
import { sair } from "@/lib/acoes";
import { exigirSessao } from "@/lib/sessao";
import { PerfilForm } from "./PerfilForm";

export const metadata = {
  title: "Meus dados — CST",
};

export default async function PerfilPage() {
  const sessao = await exigirSessao();

  return (
    <AppShell>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-section-title">Meus dados</h1>
        <Badge tone="primary">{perfilLabel[sessao.perfil]}</Badge>
      </div>
      <p className="text-body mt-1 mb-6 text-ink-muted">Atualize seus dados e sua senha.</p>

      <Card glass>
        <PerfilForm
          key={`${sessao.nome}-${sessao.cpf}`}
          nome={sessao.nome}
          cpf={sessao.cpf}
          email={sessao.email}
          telefone={sessao.telefone ?? ""}
          perfil={sessao.perfil}
          podeEditarNomeCpf={sessao.perfil === "gestor"}
          instituicao={sessao.instituicao}
          formacao={sessao.formacao}
          municipio={sessao.municipio}
          uf={sessao.uf}
          tempoGraduacao={sessao.tempoGraduacao}
          tempoExperiencia={sessao.tempoExperiencia}
          escolaridade={sessao.escolaridade}
          graduacao={sessao.graduacao}
        />
      </Card>

      <form action={sair} className="mt-6">
        <button type="submit" className="text-caption font-semibold text-danger">
          Sair da conta
        </button>
      </form>
    </AppShell>
  );
}
