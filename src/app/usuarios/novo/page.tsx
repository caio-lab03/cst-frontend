import { UsuariosShell } from "@/components/usuarios/UsuariosShell";
import { NovoAdminForm } from "./NovoAdminForm";

export const metadata = {
  title: "Novo administrador — CST",
};

export default function NovoAdminPage() {
  return (
    <UsuariosShell
      titulo="Novo administrador"
      descricao="Gestor, Coordenador, Secretário e Supervisor são cadastrados direto, sem convite por link."
      apenasGestor
    >
      {() => <NovoAdminForm />}
    </UsuariosShell>
  );
}
