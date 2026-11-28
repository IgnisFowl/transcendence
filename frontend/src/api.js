const TOKEN_KEY = "sq_token";

export const PASSWORD_POLICY_MESSAGE = "A senha precisa cumprir todos os requisitos indicados.";

export function getPasswordErrorMessage(password) {
  if (new TextEncoder().encode(password).length > 72) {
    return "A senha ficou muito longa. Reduza o tamanho e tente novamente.";
  }
  return PASSWORD_POLICY_MESSAGE;
}

export function getPasswordRequirements(password) {
  return [
    { id: 'length', label: 'Pelo menos 12 caracteres', met: Array.from(password).length >= 12 },
    { id: 'uppercase', label: 'Uma letra maiúscula', met: /\p{Lu}/u.test(password) },
    { id: 'number', label: 'Um número', met: /\p{N}/u.test(password) },
    { id: 'symbol', label: 'Um símbolo', met: /[\p{P}\p{S}]/u.test(password) }
  ];
}

export function isValidPassword(password) {
  return getPasswordRequirements(password).every((requirement) => requirement.met)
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
