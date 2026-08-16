const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const TOKEN_KEY = "sfas_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const setToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
};

export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export async function api(path, options = {}) {
  const headers = {
    ...(options.headers || {}),
  };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  if (options.body && !(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  let data = null;
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (response.status === 401) {
    window.dispatchEvent(new Event("sfas:unauthorized"));
  }

  if (!response.ok) {
    const error = new Error(
      (data && data.message) || "Request failed. Please try again."
    );
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export default api;
