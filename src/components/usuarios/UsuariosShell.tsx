import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { consomeJornadaDeCurso, itensUsuarios, perfisBase, perfisGestao } from "@/lib/permissoes";
import { exigirSessao } from "@/lib/sessao";
import type { Perfil, Usuario } from "@/lib/dados";
import { UsuariosNav } from "./UsuariosNav";

/** Moldura das telas de gestão de usuários: exige perfil e mostra o cabeçalho com abas. */
export async function UsuariosShell({
  titulo,
  descricao,
  apenasBase = false,
  apenasGestor = false,
  children,
}: {
  titulo: string;
  descricao?: string;
  /** Restringe a Gestor, Coordenador e Secretário. */
  apenasBase?: boolean;
  /** Restringe só ao Gestor geral (ex.: cadastro administrativo direto). */
  apenasGestor?: boolean;
  children: (sessao: Usuario) => ReactNode | Promise<ReactNode>;
}) {
  const perfis: Perfil[] = apenasGestor ? ["gestor"] : apenasBase ? perfisBase : perfisGestao;
  const sessao = await exigirSessao(perfis);
  // "instrutor" está no array acima pra cobrir o Instrutor-formador — mas o
  // Instrutor em formação (aluno) não administra ninguém, então precisa do
  // mesmo bloqueio que as páginas de Formação/Agenda/Materiais já aplicam.
  if (consomeJornadaDeCurso(sessao)) redirect("/nao-autorizado");
  const conteudo = await children(sessao);

  return (
    <AppShell perfis={perfis}>
      <h1 className="text-section-title">{titulo}</h1>
      {descricao && <p className="text-body mt-1 mb-6 text-ink-muted">{descricao}</p>}
      <div className="md:hidden">
        <UsuariosNav itens={itensUsuarios(sessao.perfil)} />
      </div>
      {conteudo}
    </AppShell>
  );
}
