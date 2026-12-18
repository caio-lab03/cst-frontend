import Link from "next/link";
import { UsuariosShell } from "@/components/usuarios/UsuariosShell";
import { SeloConvite } from "@/components/usuarios/Selos";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { Button } from "@/components/ui/Button";
import { cancelarConvite, reenviarConvite } from "@/lib/acoes";
import { api } from "@/lib/api";
import { formatarData, nomeEstado, perfilLabel } from "@/lib/dados";
import { conviteDaApi, usuarioDaApi, type ConviteApi, type UsuarioApi } from "@/lib/mapeamento";
import { convitePodeSerCancelado, convitePodeSerReenviado, perfisConvidaveis } from "@/lib/permissoes";
import { obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Convites — CST",
};

export default function ConvitesPage() {
  return (
    <UsuariosShell
      titulo="Convites enviados"
      descricao="Acompanhe se cada convite foi enviado, aberto, usado ou expirou."
    >
      {async (sessao) => {
        const token = await obterToken();
        const [convitesApi, usuariosApi] = await Promise.all([
          api.get<ConviteApi[]>("/usuarios/convites", { token: token ?? undefined }),
          api.get<UsuarioApi[]>("/usuarios", { token: token ?? undefined }),
        ]);
        const nomePorId = new Map(usuariosApi.map((u) => [String(u.id), u.nome]));
        const lista = convitesApi
          .map(conviteDaApi)
          .slice()
          .sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));

        return (
          <>
            {perfisConvidaveis(sessao.perfil, sessao.etapaInstrutor).length > 0 && (
              <Button href="/usuarios/convites/novo" className="mb-4">
                Novo convite
              </Button>
            )}
            {lista.length === 0 ? (
              <Vazio>Nenhum convite enviado.</Vazio>
            ) : (
              <Tabela colunas={["Convidado", "Perfil", "Estado", "Enviado por", "Responsável", "Validade", "Status", "Ações"]}>
                {lista.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{c.nome}</div>
                      <div className="text-ink-muted">{c.email}</div>
                      {(c.status === "enviado" || c.status === "aberto") && (
                        <Link href={`/convite/${c.token}`} className="text-primary underline">
                          Abrir link (demo)
                        </Link>
                      )}
                    </td>
                    <td className="px-4 py-3">{perfilLabel[c.perfil]}</td>
                    <td className="px-4 py-3">{nomeEstado(c.estado)}</td>
                    <td className="px-4 py-3">{(c.criadoPorId && nomePorId.get(c.criadoPorId)) ?? "—"}</td>
                    <td className="px-4 py-3">{(c.responsavelId && nomePorId.get(c.responsavelId)) ?? "—"}</td>
                    <td className="px-4 py-3">{formatarData(c.expiraEm)}</td>
                    <td className="px-4 py-3">
                      <SeloConvite status={c.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {convitePodeSerReenviado(c) && (
                          <form action={reenviarConvite}>
                            <input type="hidden" name="id" value={c.id} />
                            <Button type="submit" variant="outline" className="!px-4 !py-2">
                              Reenviar
                            </Button>
                          </form>
                        )}
                        {convitePodeSerCancelado(c) && (
                          <form action={cancelarConvite}>
                            <input type="hidden" name="id" value={c.id} />
                            <Button type="submit" variant="danger" className="!px-4 !py-2">
                              Cancelar
                            </Button>
                          </form>
                        )}
                      </div>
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
