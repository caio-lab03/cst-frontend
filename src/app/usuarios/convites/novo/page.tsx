import { redirect } from "next/navigation";
import { UsuariosShell } from "@/components/usuarios/UsuariosShell";
import { api } from "@/lib/api";
import { usuarioDaApi, type UsuarioApi } from "@/lib/mapeamento";
import { perfisBase, perfisConvidaveis, podeSerResponsavel } from "@/lib/permissoes";
import { obterToken } from "@/lib/sessao";
import { NovoConviteForm } from "./NovoConviteForm";

export const metadata = {
  title: "Novo convite — CST",
};

export default function NovoConvitePage() {
  return (
    <UsuariosShell
      titulo="Novo convite"
      descricao="Cada pessoa recebe um link único, com validade, ligado ao e-mail e ao CPF informados."
    >
      {async (sessao) => {
        const perfis = perfisConvidaveis(sessao.perfil, sessao.etapaInstrutor);
        if (perfis.length === 0) redirect("/nao-autorizado");

        const token = await obterToken();
        const dados = await api.get<UsuarioApi[]>("/usuarios", {
          token: token ?? undefined,
          query: { status: "ativo" },
        });
        const responsaveis = dados
          .map(usuarioDaApi)
          .filter(podeSerResponsavel)
          .map((u) => ({ id: u.id, nome: u.nome, perfil: u.perfil }));

        return (
          <NovoConviteForm
            perfis={perfis}
            responsaveis={responsaveis}
            responsavelFixo={!perfisBase.includes(sessao.perfil)}
            estadoPadrao={sessao.estado}
          />
        );
      }}
    </UsuariosShell>
  );
}
