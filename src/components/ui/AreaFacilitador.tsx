import Link from "next/link";
import { Card } from "./Card";

/** Conteúdo exibido a Gestor/Coordenador/Instrutor nas áreas de consumo de curso, exclusivas do Facilitador. */
export function AreaFacilitador({ titulo }: { titulo: string }) {
  return (
    <Card className="mt-6">
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Área do Facilitador
      </p>
      <p className="text-body mt-2 text-ink-muted">
        {titulo} é a jornada de curso do Facilitador. Como seu perfil gerencia
        pessoas, não cuidadores, essa área não se aplica a você.
      </p>
      <Link
        href="/inicio"
        className="text-caption mt-4 inline-block font-semibold text-primary"
      >
        Voltar ao painel de gestão
      </Link>
    </Card>
  );
}
