import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { rotuloPerfil } from "@/lib/nome";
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
      <h1 className="text-section-title">Meus dados</h1>
      <p className="text-body mt-1 text-ink-muted">Atualize seus dados e sua senha.</p>
      <dl className="mt-4 mb-6 flex flex-wrap gap-x-8 gap-y-2">
        <div>
          <dt className="text-label text-ink-muted">Perfil institucional</dt>
          <dd className="text-body font-semibold text-ink">{rotuloPerfil(sessao)}</dd>
        </div>
      </dl>

      <Card>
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
