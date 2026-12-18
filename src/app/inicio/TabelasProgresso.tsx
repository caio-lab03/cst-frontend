import Link from "next/link";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { nomeEstado, type Convite, type Usuario } from "@/lib/dados";
import { rotuloPerfil } from "@/lib/nome";
import { progressoPorEquipe, progressoPorEstado } from "./indicadores";

const numero = "px-4 py-3 font-mono tabular-nums";

export function Progresso({ valor, de }: { valor: number | null; de: string }) {
  if (valor === null) return <span className="text-ink-muted">Sem participantes</span>;
  return (
    <span className="flex min-w-32 items-center gap-3">
      <ProgressBar percentual={valor} label={`Progresso de ${de}`} tone={valor >= 100 ? "success" : "primary"} />
      <span className="w-10 shrink-0 text-right font-mono tabular-nums">{valor}%</span>
    </span>
  );
}

export function TabelasProgresso({ usuarios, convites }: { usuarios: Usuario[]; convites: Convite[] }) {
  const estados = progressoPorEstado(usuarios, convites);
  const equipes = progressoPorEquipe(usuarios);

  return (
    <>
      <section aria-labelledby="por-estado" className="mt-10">
        <h2 id="por-estado" className="text-subtitle">Formação por Estado</h2>
        <p className="text-caption mt-1 mb-4 text-ink-muted">
          Progresso é a média de conclusão dos módulos de instrutores e facilitadores ativos. Tutorias, encontro
          presencial e piloto ainda não entram na conta.
        </p>
        {estados.length === 0 ? (
          <Vazio>Nenhum Estado com participantes ou convites em aberto.</Vazio>
        ) : (
          <Tabela colunas={["Estado", "Supervisores", "Instrutores", "Facilitadores", "Convites em aberto", "Progresso"]}>
            {estados.map((e) => (
              <tr key={e.uf ?? "sem-estado"}>
                <td className="px-4 py-3 font-semibold">
                  {e.uf ? (
                    <Link href={`/usuarios?estado=${e.uf}`} className="text-primary hover:underline">
                      {e.nome}
                    </Link>
                  ) : (
                    <span className="text-ink-muted">{e.nome}</span>
                  )}
                </td>
                <td className={numero}>{e.supervisores}</td>
                <td className={numero}>{e.instrutores}</td>
                <td className={numero}>{e.facilitadores}</td>
                <td className={numero}>{e.convites}</td>
                <td className="px-4 py-3">
                  <Progresso valor={e.progresso} de={e.nome} />
                </td>
              </tr>
            ))}
          </Tabela>
        )}
      </section>

      <section aria-labelledby="por-equipe" className="mt-10">
        <h2 id="por-equipe" className="text-subtitle">Formação por equipe</h2>
        <p className="text-caption mt-1 mb-4 text-ink-muted">
          Supervisores formam instrutores; instrutores formadores formam facilitadores.
        </p>
        {equipes.length === 0 ? (
          <Vazio>Nenhum supervisor ou instrutor formador ativo.</Vazio>
        ) : (
          <Tabela colunas={["Responsável", "Estado", "Pessoas em formação", "Progresso"]}>
            {equipes.map(({ responsavel, pessoas, progresso }) => (
              <tr key={responsavel.id}>
                <td className="px-4 py-3">
                  <Link href={`/usuarios/${responsavel.id}`} className="font-semibold text-primary hover:underline">
                    {responsavel.nome}
                  </Link>
                  <div className="text-ink-muted">{rotuloPerfil(responsavel)}</div>
                </td>
                <td className="px-4 py-3">{nomeEstado(responsavel.estado)}</td>
                <td className={numero}>{pessoas}</td>
                <td className="px-4 py-3">
                  <Progresso valor={progresso} de={`equipe de ${responsavel.nome}`} />
                </td>
              </tr>
            ))}
          </Tabela>
        )}
      </section>
    </>
  );
}
