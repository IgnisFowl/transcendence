const TOKEN_KEY = "sq_token";

export const PASSWORD_POLICY_MESSAGE = "A senha deve ter pelo menos 12 caracteres, uma letra maiúscula, um número, um símbolo e no máximo 72 bytes UTF-8.";

export function isValidPassword(password) {
  return Array.from(password).length >= 12
    && /\p{Lu}/u.test(password)
    && /\p{N}/u.test(password)
    && /[\p{P}\p{S}]/u.test(password)
    && new TextEncoder().encode(password).length <= 72;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(path, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = data.detail;
    throw new Error(typeof detail === "string" ? detail : "Não foi possível concluir a ação.");
  }
  return data;
}

export async function apiForm(path, formData) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(path, { method: 'POST', headers, body: formData });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = data.detail;
    throw new Error(typeof detail === 'string' ? detail : 'Não foi possível enviar o arquivo.');
  }
  return data;
}
