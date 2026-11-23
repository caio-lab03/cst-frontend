import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { AreaFacilitador } from "@/components/ui/AreaFacilitador";
import { Card } from "@/components/ui/Card";
import { api } from "@/lib/api";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Agenda — CST",
};

type EventoApi = {
  id: number;
  titulo: string;
  descricao?: string | null;
  data_inicio: string;
  data_fim: string;
  tipo: string;
};

type AgendaApi = { mes: number; ano: number; eventos: EventoApi[] };

const semana = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];
const meses = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

function buildCalendarDays(ano: number, mes: number) {
  const daysInMonth = new Date(ano, mes, 0).getDate();
  const firstWeekday = (new Date(ano, mes - 1, 1).getDay() + 6) % 7; // 0 = segunda
  const days: (number | null)[] = Array.from({ length: firstWeekday }, () => null);
  for (let day = 1; day <= daysInMonth; day++) days.push(day);
  return days;
}

function mesAdjacente(ano: number, mes: number, delta: number) {
  const data = new Date(ano, mes - 1 + delta, 1);
  return { ano: data.getFullYear(), mes: data.getMonth() + 1 };
}

export default async function AgendaPage({
  searchParams,
}: {
  searchParams: Promise<{ mes?: string; ano?: string }>;
}) {
  const sessao = await exigirSessao();

  if (!consomeJornadaDeCurso(sessao)) {
    return (
      <AppShell>
        <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
          Agenda da formação
        </p>
        <h1 className="text-section-title mt-1">Encontros e atividades</h1>
        <AreaFacilitador titulo="A agenda" />
      </AppShell>
    );
  }

  const hoje = new Date();
  const { mes: hojeMes, ano: hojeAno } = { mes: hoje.getMonth() + 1, ano: hoje.getFullYear() };
  const sp = await searchParams;
  const mes = Number(sp.mes) || hojeMes;
  const ano = Number(sp.ano) || hojeAno;

  const token = await obterToken();
  const agenda = await api.get<AgendaApi>("/agenda", {
    token: token ?? undefined,
    query: { mes, ano },
  });

  const eventosPorDia = new Map<number, EventoApi[]>();
  for (const ev of agenda.eventos) {
    const dia = new Date(ev.data_inicio).getDate();
    eventosPorDia.set(dia, [...(eventosPorDia.get(dia) ?? []), ev]);
  }
  const proximoEvento = agenda.eventos
    .filter((e) => new Date(e.data_inicio) >= hoje)
    .sort((a, b) => a.data_inicio.localeCompare(b.data_inicio))[0];
  const proximosCompromissos = agenda.eventos
    .slice()
    .sort((a, b) => a.data_inicio.localeCompare(b.data_inicio));

  const dias = buildCalendarDays(ano, mes);
  const { ano: anoAnterior, mes: mesAnterior } = mesAdjacente(ano, mes, -1);
  const { ano: anoProximo, mes: mesProximo } = mesAdjacente(ano, mes, 1);

  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Agenda da formação
      </p>
      <h1 className="text-section-title mt-1">Encontros e atividades</h1>
      <p className="text-body mt-1 text-ink-muted">
        Consulte compromissos, prazos e registros da sua jornada.
      </p>

      <div className="mt-6 rounded-2xl bg-[#546af0] p-6 text-white">
        <p className="text-caption font-semibold uppercase tracking-wide text-white/70">
          Próximo encontro
        </p>
        <h2 className="text-subtitle mt-2">{proximoEvento?.titulo ?? "Nenhum encontro agendado"}</h2>
        <p className="text-caption mt-1 text-white/80">
          {proximoEvento
            ? new Date(proximoEvento.data_inicio).toLocaleString("pt-BR", { dateStyle: "long", timeStyle: "short" })
            : "Os encontros marcados aparecem aqui."}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr]">
        <Card glass>
          <div className="flex items-center justify-between">
            <Link
              href={`/agenda?mes=${mesAnterior}&ano=${anoAnterior}`}
              className="rounded-lg px-2 py-1 text-ink-muted hover:bg-white/60"
              aria-label="Mês anterior"
            >
              ←
            </Link>
            <p className="text-body font-semibold capitalize">
              {meses[mes - 1]} de {ano}
            </p>
            <Link
              href={`/agenda?mes=${mesProximo}&ano=${anoProximo}`}
              className="rounded-lg px-2 py-1 text-ink-muted hover:bg-white/60"
              aria-label="Próximo mês"
            >
              →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-2 text-center">
            {semana.map((dia) => (
              <span key={dia} className="text-[11px] font-semibold text-ink-muted">
                {dia}
              </span>
            ))}
            {dias.map((dia, index) => {
              if (dia === null) return <span key={`empty-${index}`} />;
              const hojeEmDestaque = dia === hoje.getDate() && mes === hojeMes && ano === hojeAno;
              const temEvento = eventosPorDia.has(dia);
              return (
                <span
                  key={dia}
                  className={`relative flex h-8 w-8 items-center justify-center justify-self-center rounded-full text-caption ${
                    hojeEmDestaque ? "bg-[#546af0] font-bold text-white" : "text-ink hover:bg-[#e5e9fd]"
                  }`}
                >
                  {dia}
                  {temEvento && !hojeEmDestaque && (
                    <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#41ac42]" />
                  )}
                </span>
              );
            })}
          </div>
        </Card>

        <Card glass>
          <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
            Compromissos do mês
          </p>
          {proximosCompromissos.length === 0 ? (
            <p className="text-caption mt-3 text-ink-muted">Nenhum compromisso agendado.</p>
          ) : (
            <ul className="mt-3 flex flex-col gap-3">
              {proximosCompromissos.map((ev) => (
                <li key={ev.id} className="rounded-xl border border-border p-3">
                  <p className="text-caption font-semibold uppercase tracking-wide text-primary">{ev.tipo}</p>
                  <p className="text-body font-semibold">{ev.titulo}</p>
                  <p className="text-caption mt-1 text-ink-muted">
                    {new Date(ev.data_inicio).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
                  </p>
                  {ev.descricao && <p className="text-caption mt-1 text-ink-muted">{ev.descricao}</p>}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </AppShell>
  );
}
