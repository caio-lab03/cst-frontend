// Constantes puras, seguras para componentes cliente (não importam a base de dados).
import type { Perfil } from "./dados";

export const cursos = ["Cuidadores em Saúde", "Desenvolvimento Infantil"];

export const perfilLabel: Record<Perfil, string> = {
  gestor: "Gestor(a) geral",
  coordenador: "Coordenador(a)",
  secretario: "Secretário(a)",
  supervisor: "Supervisor(a)",
  instrutor: "Instrutor(a)",
  facilitador: "Facilitador(a)",
};

export const escolaridades = [
  { value: "fundamental", label: "Ensino fundamental" },
  { value: "medio", label: "Ensino médio" },
  { value: "graduacao", label: "Graduação" },
  { value: "pos", label: "Pós-graduação" },
];

export const escolaridadeLabel: Record<string, string> = Object.fromEntries(
  escolaridades.map((e) => [e.value, e.label]),
);
