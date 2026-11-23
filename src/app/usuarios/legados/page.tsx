import { UsuariosShell } from "@/components/usuarios/UsuariosShell";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { Button } from "@/components/ui/Button";
import { decidirPendente } from "@/lib/acoes";
import { api } from "@/lib/api";
import { perfilLabel } from "@/lib/dados";
import { usuarioDaApi, type UsuarioApi } from "@/lib/mapeamento";
import { obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Cadastros antigos — CST",
};

export default function LegadosPage() {
  return (
    <UsuariosShell
      titulo="Revisar cadastros antigos"
      descricao="Cadastros pendentes há mais de 30 dias. Decida se aprova ou recusa cada um."
      apenasBase
    >
      {async () => {
        const token = await obterToken();
        const dados = await api.get<UsuarioApi[]>("/usuarios/legados", { token: token ?? undefined });
        const lista = dados.map(usuarioDaApi);

        if (lista.length === 0) return <Vazio>Nenhum cadastro antigo para revisar.</Vazio>;
        return (
          <Tabela colunas={["Nome", "Perfil", "CPF", "Decisão"]}>
            {lista.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3">
                  <div className="font-semibold">{u.nome}</div>
                  <div className="text-ink-muted">{u.email}</div>
                </td>
                <td className="px-4 py-3">{perfilLabel[u.perfil]}</td>
                <td className="px-4 py-3">{u.cpf}</td>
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
