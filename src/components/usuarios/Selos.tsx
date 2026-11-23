import { Badge } from "@/components/ui/Badge";
import type { StatusConvite, StatusUsuario } from "@/lib/dados";

const tonsUsuario = {
  pendente: "warning",
  ativo: "success",
  recusado: "danger",
  desativado: "ink",
} as const;

const tonsConvite = {
  enviado: "primary",
  aberto: "warning",
  usado: "success",
  expirado: "danger",
  cancelado: "ink",
} as const;

export function SeloUsuario({ status }: { status: StatusUsuario }) {
  return <Badge tone={tonsUsuario[status]}>{status}</Badge>;
}

export function SeloConvite({ status }: { status: StatusConvite }) {
  return <Badge tone={tonsConvite[status]}>{status}</Badge>;
}
