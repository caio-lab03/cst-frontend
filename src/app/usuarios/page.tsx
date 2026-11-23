import Link from "next/link";
import { UsuariosShell } from "@/components/usuarios/UsuariosShell";
import { SeloUsuario } from "@/components/usuarios/Selos";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { Button } from "@/components/ui/Button";
import { inputClass } from "@/components/ui/Field";
import { api } from "@/lib/api";
import { cursos, perfilLabel, type StatusUsuario } from "@/lib/dados";
import { cursoNomeParaId, usuarioDaApi, type UsuarioApi } from "@/lib/mapeamento";
import { obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Usuários — CST",
};

const statusOpcoes: StatusUsuario[] = ["pendente", "ativo", "recusado", "desativado"];

export default async function UsuariosPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; curso?: string }>;
}) {
  const { status = "", curso = "" } = await searchParams;

  return (
    <UsuariosShell titulo="Usuários" descricao="Pessoas dentro do seu escopo de visão.">
      {async () => {
        const token = await obterToken();
        const dados = await api.get<UsuarioApi[]>("/usuarios", {
          token: token ?? undefined,
          query: { status: status || undefined, curso_id: curso ? cursoNomeParaId(curso) : undefined },
        });
        const lista = dados.map(usuarioDaApi);

        return (
          <>
            <form className="mb-4 flex flex-wrap items-end gap-3">
              <label className="flex flex-col gap-1 text-caption font-semibold">
                Status
                <select name="status" defaultValue={status} className={`${inputClass} !w-auto`}>
                  <option value="">Todos</option>
                  {statusOpcoes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1 text-caption font-semibold">
                Curso
                <select name="curso" defaultValue={curso} className={`${inputClass} !w-auto`}>
                  <option value="">Todos</option>
                  {cursos.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <Button type="submit" variant="outline">
                Filtrar
              </Button>
            </form>

            {lista.length === 0 ? (
              <Vazio>Nenhum usuário encontrado.</Vazio>
            ) : (
              <Tabela colunas={["Nome", "Perfil", "Curso", "Responsável", "Status"]}>
                {lista.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-3">
                      <Link href={`/usuarios/${u.id}`} className="font-semibold text-primary">
                        {u.nome}
                      </Link>
                      <div className="text-ink-muted">{u.email}</div>
                    </td>
                    <td className="px-4 py-3">{perfilLabel[u.perfil]}</td>
                    <td className="px-4 py-3">{u.curso}</td>
                    <td className="px-4 py-3">{u.responsavelNome ?? "—"}</td>
                    <td className="px-4 py-3">
                      <SeloUsuario status={u.status} />
                    </td>
                  </tr>
                ))}
              </Tabela>
            )}
          </>
        );
      }}
    </UsuariosShell>
  );
}
