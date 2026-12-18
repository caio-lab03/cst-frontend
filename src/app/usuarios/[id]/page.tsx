import { notFound, redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { SeloUsuario } from "@/components/usuarios/Selos";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { liberarTentativasTutoria } from "@/lib/acoes";
import { ApiError, api } from "@/lib/api";
import { escolaridadeLabel, formatarData, nomeEstado } from "@/lib/dados";
import { usuarioDaApi, type ModuloApi, type UsuarioApi } from "@/lib/mapeamento";
import { consomeJornadaDeCurso, perfisGestao } from "@/lib/permissoes";
import { rotuloPerfil } from "@/lib/nome";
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
  const sessaoAtual = await exigirSessao(perfisGestao);
  // Instrutor em formação (aluno) não administra ninguém — mesmo bloqueio do UsuariosShell.
  if (consomeJornadaDeCurso(sessaoAtual)) redirect("/nao-autorizado");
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

  const consomeTrilha = usuario.perfil === "instrutor" || usuario.perfil === "facilitador";
  const campos: [string, string | undefined][] = [
    ["E-mail", usuario.email],
    ["CPF", usuario.cpf],
    ["Perfil", rotuloPerfil(usuario)],
    ["Estado", nomeEstado(usuario.estado)],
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
    ["Progresso na formação", consomeTrilha ? `${usuario.progresso}%` : undefined],
    ["Cadastrado em", formatarData(usuario.criadoEm)],
  ];

  const modulos = consomeTrilha
    ? await api.get<ModuloApi[]>("/dashboard/modulos", { token: token ?? undefined })
    : [];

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

      {consomeTrilha && modulos.length > 0 && (
        <Card className="mt-6">
          <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
            Tutoria
          </p>
          <p className="text-body mt-1 text-ink-muted">
            Libera novas tentativas de avaliação para {usuario.nome} num módulo específico, após o limite de 3
            tentativas ser atingido.
          </p>
          <form action={liberarTentativasTutoria} className="mt-4 flex flex-wrap items-end gap-3">
            <input type="hidden" name="usuarioId" value={usuario.id} />
            <label className="flex flex-col gap-1 text-caption font-semibold">
              Módulo
              <select name="moduloId" className="rounded-md border border-border px-3 py-2 text-body">
                {modulos.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.titulo}
                  </option>
                ))}
              </select>
            </label>
            <Button type="submit" variant="outline">
              Liberar tentativas
            </Button>
          </form>
        </Card>
      )}

      <Button href="/usuarios" variant="outline" className="mt-6">
        Voltar à lista
      </Button>
    </AppShell>
  );
}
