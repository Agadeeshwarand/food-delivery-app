const API_URL = import.meta.env.VITE_API_URL as string | undefined;

export const JWT_STORAGE_KEY = 'foodexpress_jwt_v1';
export const USER_STORAGE_KEY = 'foodexpress_user_v1';

type ApiError = {
  success?: boolean;
  message?: string;
  details?: unknown;
};

export function getApiUrl() {
  if (!API_URL) {
    throw new Error('Missing VITE_API_URL in .env');
  }
  return API_URL.replace(/\/+$/, '');
}

export function getJwt() {
  return localStorage.getItem(JWT_STORAGE_KEY);
}

export function setAuth(jwt: string | null, user: unknown | null) {
  if (jwt) localStorage.setItem(JWT_STORAGE_KEY, jwt);
  else localStorage.removeItem(JWT_STORAGE_KEY);

  if (user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(USER_STORAGE_KEY);
}

export function readStoredUser<T>() {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function parseJsonOrText(res: Response) {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function apiFetch<T>(
  path: string,
  opts: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  const url = `${getApiUrl()}${path.startsWith('/') ? '' : '/'}${path}`;
  const headers = new Headers(opts.headers);
  headers.set('Content-Type', 'application/json');

  if (opts.auth !== false) {
    const jwt = getJwt();
    if (jwt) headers.set('Authorization', `Bearer ${jwt}`);
  }

  const res = await fetch(url, { ...opts, headers });
  const payload = await parseJsonOrText(res);

  if (!res.ok) {
    const e = new Error(
      (payload as ApiError)?.message || `Request failed (${res.status})`
    ) as Error & { status?: number; details?: unknown };
    e.status = res.status;
    e.details = (payload as ApiError)?.details;
    throw e;
  }

  // Backend uses { success, message, data }
  if (payload && typeof payload === 'object' && 'data' in (payload as any)) {
    return (payload as any).data as T;
  }
  return payload as T;
}

