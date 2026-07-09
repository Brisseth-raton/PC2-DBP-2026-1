export type EstadoCurso = "EN_CURSO" | "APROBADO" | "DESAPROBADO";

export interface Curso {
  id: number;
  name: string;
  code: string;
  credits: number;
  grade: number;
  status: EstadoCurso;
}

export interface CursoRequest {
  name: string;
  code: string;
  credits: number;
  grade: number;
  status: EstadoCurso;
}

export interface PaginaCursos {
  content: Curso[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

export interface AuthResponse {
  token?: string;
  accessToken?: string;
  jwt?: string;
}

export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  fullName: string;
}