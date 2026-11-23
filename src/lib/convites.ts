import { ApiError, api } from "./api";
import type { PerfilConvidado, StatusConvite } from "./dados";
import { cursoIdParaNomeFn } from "./mapeamento";

export { perfilLabel } from "./dados";

export type ConviteValido = {
  token: string;
  nome: string;
  email: string;
  cpf: string;
  perfil: PerfilConvidado;
  curso: string;
};

type ValidacaoConviteApi = {
  token: string;
  valido: boolean;
  status: StatusConvite;
  nome?: string | null;
  email?: string | null;
  cpf?: string | null;
  perfil?: PerfilConvidado | null;
  curso_id?: number | null;
  mensagem?: string | null;
};

/**
 * Consulta o token do convite. Devolve `null` se for inválido, expirado,
 * cancelado ou já usado (o chamador redireciona para /convite/invalido).
 */
export async function buscarConvite(token: string): Promise<ConviteValido | null> {
  try {
    const dados = await api.get<ValidacaoConviteApi>(`/convite/${encodeURIComponent(token)}`);
    if (!dados.valido || !dados.nome || !dados.email || !dados.cpf || !dados.perfil) return null;
    return {
      token: dados.token,
      nome: dados.nome,
      email: dados.email,
      cpf: dados.cpf,
      perfil: dados.perfil,
      curso: cursoIdParaNomeFn(dados.curso_id),
    };
  } catch (e) {
    if (e instanceof ApiError) return null;
    throw e;
  }
}
