import { StatusStamp } from "@/components/ui/StatusStamp";
import type { StatusConvite, StatusUsuario } from "@/lib/dados";
import { situacaoConvite, situacaoUsuario } from "@/lib/status";

export function SeloUsuario({ status }: { status: StatusUsuario }) {
  return <StatusStamp situacao={situacaoUsuario(status)} />;
}

export function SeloConvite({ status }: { status: StatusConvite }) {
  return <StatusStamp situacao={situacaoConvite(status)} />;
}
