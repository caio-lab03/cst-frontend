import Link from "next/link";
import { UsuariosShell } from "@/components/usuarios/UsuariosShell";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { Button } from "@/components/ui/Button";
import { decidirPendente } from "@/lib/acoes";
import { api } from "@/lib/api";
import { formatarData, nomeEstado, perfilLabel } from "@/lib/dados";
import { usuarioDaApi, type UsuarioApi } from "@/lib/mapeamento";
import { obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Aprovações — CST",
};

export default function PendentesPage() {
  return (
    <UsuariosShell
      titulo="Aprovações pendentes"
      descricao="Contas criadas por convite aguardam sua decisão. Só ganham acesso depois de aprovadas."
    >
      {async () => {
        const token = await obterToken();
        const dados = await api.get<UsuarioApi[]>("/usuarios/pendentes", { token: token ?? undefined });
        const lista = dados.map(usuarioDaApi);

        if (lista.length === 0) return <Vazio>Nenhuma conta aguardando aprovação.</Vazio>;
        return (
          <Tabela colunas={["Nome", "Perfil", "Estado", "Cadastro em", "Decisão"]}>
            {lista.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3">
                  <Link href={`/usuarios/${u.id}`} className="font-semibold text-primary">
                    {u.nome}
                  </Link>
                  <div className="text-ink-muted">{u.email}</div>
                </td>
                <td className="px-4 py-3">{perfilLabel[u.perfil]}</td>
                <td className="px-4 py-3">{nomeEstado(u.estado)}</td>
                <td className="px-4 py-3">{formatarData(u.criadoEm)}</td>
                <td className="px-4 py-3">
                  <form action={decidirPendente} className="flex gap-2">
                    <input type="hidden" name="id" value={u.id} />
                    <Button type="submit" name="decisao" value="aprovar" className="!px-4 !py-2">
                      Aprovar
                    </Button>
                    <Button
                      type="submit"
                      name="decisao"
                      value="recusar"
                      variant="danger"
                      className="!px-4 !py-2"
                    >
                      Recusar
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </Tabela>
        );
      }}
    </UsuariosShell>
  );
}
