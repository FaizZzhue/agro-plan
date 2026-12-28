export type ApiEnvelope<T> = {
  success: boolean;
  data?: T;
  error?: { code?: string; message: string };
};

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function apiRequest<T>(url: string, init?: RequestInit, fallbackError = "Terjadi kesalahan saat memproses permintaan."): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, init);
    const json = (await res.json()) as ApiEnvelope<T>;
    if (!res.ok || !json.success) {
      const dataMessage = typeof json.data === "object" && json.data !== null && "message" in json.data ? String((json.data as { message?: unknown }).message ?? "") : "";
      return { ok: false, error: json.error?.message || dataMessage || fallbackError };
    }
    return { ok: true, data: json.data as T };
  } catch {
    return { ok: false, error: "Tidak dapat terhubung ke server." };
  }
}

export const apiGet = <T>(url: string, fallbackError?: string) => apiRequest<T>(url, undefined, fallbackError);

export const apiPost = <T>(url: string, body?: unknown, fallbackError?: string) =>
  apiRequest<T>(url, { method: "POST", ...(body !== undefined ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}) }, fallbackError);

export const apiPatch = <T>(url: string, body: unknown, fallbackError?: string) =>
  apiRequest<T>(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }, fallbackError);

export const apiDelete = <T>(url: string, fallbackError?: string) =>
  apiRequest<T>(url, { method: "DELETE" }, fallbackError);
