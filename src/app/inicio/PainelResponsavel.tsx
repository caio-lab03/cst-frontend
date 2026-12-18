import Link from "next/link";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { SummaryLedger } from "@/components/ui/SummaryLedger";
import { nomeEstado, type Convite, type Usuario } from "@/lib/dados";
import { nomeCurto, rotuloPerfil } from "@/lib/nome";
import { situacaoUsuario } from "@/lib/status";
import { indicadores, mediaProgresso, type CertificacaoPendente } from "./indicadores";
import { Pendencias } from "./Pendencias";
import { Progresso } from "./TabelasProgresso";

/** Supervisor (forma Instrutores) e Instrutor formador (forma Facilitadores). */
export function PainelResponsavel({
  sessao,
  usuarios,
  convites,
  certificacoes,
}: {
  sessao: Usuario;
  usuarios: Usuario[];
  convites: Convite[];
  certificacoes: CertificacaoPendente[];
}) {
  const ehSupervisor = sessao.perfil === "supervisor";
  const alvo = ehSupervisor ? "instrutor" : "facilitador";
  // O backend já recorta pelo escopo; aqui só tiramos a própria pessoa e perfis fora da formação direta.
  const equipe = usuarios
    .filter((u) => u.id !== sessao.id && u.perfil === alvo)
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  const n = indicadores(equipe, convites, certificacoes);
  const media = mediaProgresso(equipe);
  const progressoDoGrupo = { label: "Progresso do grupo", value: media === null ? "—" : `${media}%` };

  return (
    <>
      <p className="text-label text-ink-muted">{ehSupervisor ? "Supervisão" : "Formação de facilitadores"}</p>
      <h1 className="text-page-title mt-1">Painel de acompanhamento</h1>
      <p className="text-body mt-1 text-ink-muted">
        {nomeCurto(sessao.nome)}, aqui estão {ehSupervisor ? "os instrutores" : "os facilitadores"} sob sua
        responsabilidade e o que aguarda sua decisão.
      </p>

      <SummaryLedger
        className="mt-6"
        items={
          ehSupervisor
            ? [
                { label: "Instrutores em formação", value: n.instrutoresEmFormacao },
                { label: "Instrutores formadores", value: n.instrutoresFormadores },
                progressoDoGrupo,
                { label: "Cadastros aguardando você", value: n.pendentes.total, href: "/usuarios/pendentes", acao: true },
                { label: "Certificações aguardando você", value: n.certificacoesPrimeiraInstancia, href: "/certificacoes", acao: true },
              ]
            : [
                { label: "Facilitadores ativos", value: n.facilitadores },
                progressoDoGrupo,
                { label: "Cadastros aguardando você", value: n.pendentes.total, href: "/usuarios/pendentes", acao: true },
                { label: "Certificações aguardando você", value: n.certificacoesPrimeiraInstancia, href: "/certificacoes", acao: true },
              ]
        }
      />

      <section aria-labelledby="pendencias" className="mt-10">
        <h2 id="pendencias" className="text-subtitle">Aguardando sua decisão</h2>
        <p className="text-caption mt-1 text-ink-muted">
          Sua aprovação de certificação é a 1ª instância; a validação final cabe à coordenação.
        </p>
        <div className="mt-4">
          <Pendencias
            itens={[
              {
                label: "Cadastros aguardando aprovação",
                quantidade: n.pendentes.total,
                href: "/usuarios/pendentes",
                responsavel: ehSupervisor ? "Instrutores convidados por você" : "Facilitadores convidados por você",
              },
              {
                label: "Certificações aguardando 1ª aprovação",
                quantidade: n.certificacoesPrimeiraInstancia,
                href: "/certificacoes",
                responsavel: "Depois seguem para validação da coordenação",
              },
              {
                label: "Convites aguardando cadastro",
                quantidade: n.convitesAguardandoCadastro,
                href: "/usuarios/convites",
                responsavel: "Depende da pessoa convidada concluir o cadastro",
                acao: false,
              },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="equipe" className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="equipe" className="text-subtitle">
            {ehSupervisor ? "Instrutores sob supervisão" : "Facilitadores sob sua responsabilidade"}
          </h2>
          <Link href="/usuarios" className="text-caption font-semibold text-primary hover:underline">
            Ver cadastro completo
          </Link>
        </div>
        <p className="text-caption mt-1 text-ink-muted">
          Progresso é a conclusão dos módulos da trilha. Tutorias, encontro presencial e piloto ainda não entram na conta.
        </p>
        {equipe.length === 0 ? (
          <p className="surface text-caption mt-4 rounded-lg p-5 text-ink-muted">
            Ninguém sob sua responsabilidade ainda. Convide pela área de usuários.
          </p>
        ) : (
          <ul className="surface mt-4 divide-y divide-border rounded-lg">
            {equipe.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3">
                <Link href={`/usuarios/${u.id}`} className="min-w-0 flex-1 hover:underline">
                  <span className="block truncate text-sm font-semibold text-ink">{u.nome}</span>
                  <span className="text-caption block text-ink-muted">
                    {rotuloPerfil(u)} · {nomeEstado(u.estado)}
                  </span>
                </Link>
                {u.status === "ativo" && (
                  <span className="w-full sm:w-48">
                    <Progresso valor={u.progresso} de={u.nome} />
                  </span>
                )}
                <StatusStamp situacao={situacaoUsuario(u.status)} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
