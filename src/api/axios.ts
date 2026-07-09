import axios from "axios";

let manejarNoAutorizado: (() => void) | null = null;

export function setUnauthorizedHandler(handler: () => void) {
  manejarNoAutorizado = handler;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("studytrack_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const url = error.config?.url || "";
    const esAuth = url.includes("/auth/login") || url.includes("/auth/register");

    if (error.response?.status === 401 && !esAuth) {
      localStorage.removeItem("studytrack_token");
      manejarNoAutorizado?.();
    }

    return Promise.reject(error);
  }
);

export default api;