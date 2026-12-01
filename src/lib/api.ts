/**
 * Cliente HTTP para o backend FastAPI (CST-main). Uso exclusivo em Server
 * Components/Actions — o token JWT nunca é exposto ao navegador; ele fica em
 * cookie httpOnly e só é anexado aqui, no servidor Next.js.
 */
const API_URL = process.env.API_URL ?? "http://127.0.0.1:8000/api/v1";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type Options = {
  method?: "GET" | "POST" | "PATCH";
  body?: unknown;
  token?: string;
  query?: Record<string, string | number | undefined>;
};

async function request<T>(path: string, { method = "GET", body, token, query }: Options = {}): Promise<T> {
  const qs = query
    ? "?" +
      Object.entries(query)
        .filter(([, v]) => v !== undefined && v !== "")
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
        .join("&")
    : "";

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}${qs}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(0, "Não foi possível conectar ao servidor. Tente novamente em instantes.");
  }

  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      // Erros não tratados do backend (500 genérico, proxy, etc.) voltam como texto puro, não JSON.
      if (!res.ok) throw new ApiError(res.status, "Erro ao comunicar com o servidor. Tente novamente em instantes.");
      throw new ApiError(res.status, "Resposta inesperada do servidor.");
    }
  }

  if (!res.ok) {
    const detail = (data as { detail?: unknown } | null)?.detail;
    const message = typeof detail === "string" ? detail : "Erro ao comunicar com o servidor.";
    throw new ApiError(res.status, message);
  }

  return data as T;
}

export const api = {
  get: <T>(path: string, opts: Omit<Options, "method" | "body"> = {}) => request<T>(path, { ...opts, method: "GET" }),
  post: <T>(path: string, body?: unknown, opts: Omit<Options, "method" | "body"> = {}) =>
    request<T>(path, { ...opts, method: "POST", body }),
  patch: <T>(path: string, body?: unknown, opts: Omit<Options, "method" | "body"> = {}) =>
    request<T>(path, { ...opts, method: "PATCH", body }),
};
