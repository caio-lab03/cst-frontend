import { UsuariosShell } from "@/components/usuarios/UsuariosShell";
import { api } from "@/lib/api";
import { usuarioDaApi, type UsuarioApi } from "@/lib/mapeamento";
import { obterToken } from "@/lib/sessao";
import { ImportarForm } from "./ImportarForm";

export const metadata = {
  title: "Importar lista — CST",
};

export default function ImportarPage() {
  return (
    <UsuariosShell
      titulo="Importar lista do curso"
      descricao="Suba um CSV e gere os convites em lote. Cada linha vira um convite individual."
      apenasBase
    >
      {async () => {
        const token = await obterToken();
        const dados = await api.get<UsuarioApi[]>("/usuarios", {
          token: token ?? undefined,
          query: { status: "ativo" },
        });
        const responsaveis = dados
          .map(usuarioDaApi)
          .filter((u) => u.perfil === "coordenador" || u.perfil === "instrutor")
          .map((u) => ({ id: u.id, nome: u.nome, perfil: u.perfil }));
        return <ImportarForm responsaveis={responsaveis} />;
      }}
    </UsuariosShell>
  );
}
