import { notFound, redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { SeloUsuario } from "@/components/usuarios/Selos";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ApiError, api } from "@/lib/api";
import { escolaridadeLabel, formatarData, perfilLabel } from "@/lib/dados";
import { usuarioDaApi, type UsuarioApi } from "@/lib/mapeamento";
import { perfisGestao } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Detalhe do usuário — CST",
};

export default async function UsuarioDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await exigirSessao(perfisGestao);
  const token = await obterToken();

  let usuario;
  try {
    const dados = await api.get<UsuarioApi>(`/usuarios/${encodeURIComponent(id)}`, { token: token ?? undefined });
    usuario = usuarioDaApi(dados);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    // Fora do escopo: acesso negado (o backend responde 403).
    if (e instanceof ApiError && e.status === 403) redirect("/nao-autorizado");
    throw e;
  }

  const campos: [string, string | undefined][] = [
    ["E-mail", usuario.email],
    ["CPF", usuario.cpf],
    ["Perfil", perfilLabel[usuario.perfil]],
    ["Curso", usuario.curso],
    ["Responsável", usuario.responsavelNome],
    ["Telefone", usuario.telefone],
    ["Data de nascimento", usuario.dataNascimento ? formatarData(usuario.dataNascimento) : undefined],
    ["Município/UF", usuario.municipio ? `${usuario.municipio}/${usuario.uf}` : undefined],
    ["Tempo de graduação", usuario.tempoGraduacao !== undefined ? `${usuario.tempoGraduacao} ano(s)` : undefined],
    [
      "Experiência com desenvolvimento infantil",
      usuario.tempoExperiencia !== undefined ? `${usuario.tempoExperiencia} ano(s)` : undefined,
    ],
    ["Escolaridade", usuario.escolaridade ? escolaridadeLabel[usuario.escolaridade] : undefined],
    ["Graduação", usuario.graduacao],
    ["Instituição", usuario.instituicao],
    ["Formação", usuario.formacao],
    ["Cadastrado em", formatarData(usuario.criadoEm)],
  ];

  return (
    <AppShell perfis={perfisGestao}>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-section-title">{usuario.nome}</h1>
        <SeloUsuario status={usuario.status} />
      </div>
      <Card className="mt-6">
        <dl className="grid gap-5 sm:grid-cols-2">
          {campos
            .filter(([, valor]) => valor)
            .map(([rotulo, valor]) => (
              <div key={rotulo}>
                <dt className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
                  {rotulo}
                </dt>
                <dd className="text-body mt-1">{valor}</dd>
              </div>
            ))}
        </dl>
      </Card>
      <Button href="/usuarios" variant="outline" className="mt-6">
        Voltar à lista
      </Button>
    </AppShell>
  );
}
