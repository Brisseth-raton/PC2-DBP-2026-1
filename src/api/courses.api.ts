import api from "./axios";
import type { Curso, CursoRequest, PaginaCursos } from "../types";

export async function obtenerCursos(
  pagina: number,
  tamanio: number
): Promise<PaginaCursos> {
  const respuesta = await api.get<PaginaCursos | Curso[]>("/courses", {
    params: {
      page: pagina,
      size: tamanio,
    },
  });

  if (Array.isArray(respuesta.data)) {
    return {
      content: respuesta.data,
      totalPages: 1,
      totalElements: respuesta.data.length,
      number: 0,
      size: respuesta.data.length,
    };
  }

  return respuesta.data;
}

export async function obtenerCursoPorId(id: number): Promise<Curso> {
  const respuesta = await api.get<Curso>(`/courses/${id}`);
  return respuesta.data;
}

export async function crearCurso(data: CursoRequest): Promise<Curso> {
  const respuesta = await api.post<Curso>("/courses", data);
  return respuesta.data;
}

export async function actualizarCurso(
  id: number,
  data: CursoRequest
): Promise<Curso> {
  const respuesta = await api.put<Curso>(`/courses/${id}`, data);
  return respuesta.data;
}

export async function eliminarCurso(id: number): Promise<void> {
  await api.delete(`/courses/${id}`);
}