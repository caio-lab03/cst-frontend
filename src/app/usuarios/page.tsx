import Link from "next/link";
import { UsuariosShell } from "@/components/usuarios/UsuariosShell";
import { SeloUsuario } from "@/components/usuarios/Selos";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { Button } from "@/components/ui/Button";
import { inputClass } from "@/components/ui/Field";
import { api } from "@/lib/api";
import { estados, nomeEstado, type StatusUsuario } from "@/lib/dados";
import { usuarioDaApi, type UsuarioApi } from "@/lib/mapeamento";
import { rotuloPerfil } from "@/lib/nome";
import { obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Usuários — CST",
};

const statusOpcoes: StatusUsuario[] = ["pendente", "ativo", "recusado", "desativado"];

export default async function UsuariosPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; estado?: string }>;
}) {
  const { status = "", estado = "" } = await searchParams;

  return (
    <UsuariosShell titulo="Usuários" descricao="Pessoas dentro do seu escopo de visão.">
      {async () => {
        const token = await obterToken();
        const dados = await api.get<UsuarioApi[]>("/usuarios", {
          token: token ?? undefined,
          query: { status: status || undefined },
        });
        const lista = dados.map(usuarioDaApi).filter((u) => !estado || u.estado === estado);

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
                Estado
                <select name="estado" defaultValue={estado} className={`${inputClass} !w-auto`}>
                  <option value="">Todos</option>
                  {Object.entries(estados).map(([uf, nome]) => (
                    <option key={uf} value={uf}>
                      {nome}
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
              <Tabela colunas={["Nome", "Perfil", "Estado", "Responsável", "Status"]}>
                {lista.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-3">
                      <Link href={`/usuarios/${u.id}`} className="font-semibold text-primary">
                        {u.nome}
                      </Link>
                      <div className="text-ink-muted">{u.email}</div>
                    </td>
                    <td className="px-4 py-3">{rotuloPerfil(u)}</td>
                    <td className="px-4 py-3">{nomeEstado(u.estado)}</td>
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
