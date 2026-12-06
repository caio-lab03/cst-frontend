import { AppShell } from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import {
  conviteDaApi,
  usuarioDaApi,
  type ConviteApi,
  type DashboardApi,
  type ModuloApi,
  type UsuarioApi,
} from "@/lib/mapeamento";
import { consomeJornadaDeCurso, perfisBase } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";
import type { StatusCertificacao } from "@/lib/status";
import type { CertificacaoPendente } from "./indicadores";
import { PainelAprendiz } from "./PainelAprendiz";
import { PainelGestao } from "./PainelGestao";
import { PainelResponsavel } from "./PainelResponsavel";

export const metadata = {
  title: "Início — CST",
};

export default async function InicioPage() {
  const sessao = await exigirSessao();
  const opcoes = { token: (await obterToken()) ?? undefined };

  if (consomeJornadaDeCurso(sessao)) {
    // `total_pendencias` de /dashboard é fixo no backend: não é exibido.
    const [dashboard, modulos, certificacoes] = await Promise.all([
      api.get<DashboardApi>("/dashboard", opcoes),
      api.get<ModuloApi[]>("/dashboard/modulos", opcoes),
      api.get<{ status: StatusCertificacao; criado_em: string }[]>("/avaliacoes/certificacoes/minhas", opcoes),
    ]);
    return (
      <AppShell>
        <PainelAprendiz sessao={sessao} dashboard={dashboard} modulos={modulos} certificacoes={certificacoes} />
      </AppShell>
    );
  }

  // /usuarios já traz todos os status dentro do escopo — os pendentes saem daqui.
  const [usuariosApi, convitesApi, certificacoes] = await Promise.all([
    api.get<UsuarioApi[]>("/usuarios", opcoes),
    api.get<ConviteApi[]>("/usuarios/convites", opcoes),
    api.get<CertificacaoPendente[]>("/avaliacoes/certificacoes/pendentes", opcoes),
  ]);
  const props = {
    sessao,
    usuarios: usuariosApi.map(usuarioDaApi),
    convites: convitesApi.map(conviteDaApi),
    certificacoes,
  };

  return (
    <AppShell>
      {perfisBase.includes(sessao.perfil) ? <PainelGestao {...props} /> : <PainelResponsavel {...props} />}
    </AppShell>
  );
}
