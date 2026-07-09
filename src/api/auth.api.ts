import api from "./axios";
import type { AuthResponse, LoginRequest, RegisterRequest } from "../types";

function extraerToken(data: AuthResponse): string {
  const token = data.token || data.accessToken || data.jwt;

  if (!token) {
    throw new Error("El backend no devolvió token.");
  }

  return token;
}

export async function login(data: LoginRequest): Promise<string> {
  const posiblesBodies = [
    { usernameOrEmail: data.usernameOrEmail, password: data.password },
    { email: data.usernameOrEmail, password: data.password },
    { username: data.usernameOrEmail, password: data.password },
  ];

  let ultimoError: unknown;

  for (const body of posiblesBodies) {
    try {
      const respuesta = await api.post<AuthResponse>("/auth/login", body);
      return extraerToken(respuesta.data);
    } catch (error) {
      ultimoError = error;
    }
  }

  throw ultimoError;
}

export async function registrar(data: RegisterRequest): Promise<void> {
  await api.post("/auth/register", data);
}