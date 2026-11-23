import { redirect } from "next/navigation";

/** Rota do mapa de fluxo; o conteúdo do dashboard vive em /inicio. */
export default function DashboardPage() {
  redirect("/inicio");
}
