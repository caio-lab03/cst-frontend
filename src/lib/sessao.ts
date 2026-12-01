import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, api } from "./api";
import type { Perfil, Usuario } from "./dados";
import { usuarioDaApi, type UsuarioApi } from "./mapeamento";

const COOKIE = "cst_token";

/*
 * Sessão real: o token JWT emitido pelo backend (CST-main) fica num cookie
 * httpOnly. Nunca é exposto ao JS do navegador — só o servidor Next.js o lê,
 * para anexar no header Authorization das chamadas à API.
 */
export async function criarSessao(token: string) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24, // 24h, mesma validade do token (ver ACCESS_TOKEN_EXPIRE_MINUTES no backend)
  });
}

export async function encerrarSessao() {
  (await cookies()).delete(COOKIE);
}

/** Token bruto da sessão atual, para chamadas diretas à API a partir de Server Actions/Components. */
export async function obterToken(): Promise<string | null> {
  return (await cookies()).get(COOKIE)?.value ?? null;
}

export async function obterSessao(): Promise<Usuario | null> {
  const token = await obterToken();
  if (!token) return null;
  try {
    const dados = await api.get<UsuarioApi>("/auth/me", { token });
    return usuarioDaApi(dados);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 401 || e.status === 403)) return null;
    throw e;
  }
}

/** Exige login e, opcionalmente, um dos perfis informados. */
export async function exigirSessao(perfis?: Perfil[]): Promise<Usuario> {
  const sessao = await obterSessao();
  if (!sessao) redirect("/login");
  if (perfis && !perfis.includes(sessao.perfil)) redirect("/nao-autorizado");
  return sessao;
}
