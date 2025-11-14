const BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

export const api = {
  get: (path, options = {}) => fetch(`${BASE}${path}`, options),
  post: (path, body, options = {}) =>
    fetch(`${BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      ...options,
    }),
  put: (path, body, options = {}) =>
    fetch(`${BASE}${path}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      ...options,
    }),
  delete: (path, options = {}) =>
    fetch(`${BASE}${path}`, { method: "DELETE", ...options }),
};
