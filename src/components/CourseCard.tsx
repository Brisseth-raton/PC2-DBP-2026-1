import { Link } from "react-router-dom";
import type { Curso } from "../types";

interface Props {
  curso: Curso;
  onDelete: (id: number) => void;
}

export default function CourseCard({ curso, onDelete }: Props) {
  const estiloEstado =
    curso.status === "APROBADO"
      ? "bg-green-600 text-white"
      : curso.status === "DESAPROBADO"
      ? "bg-red-600 text-white"
      : "bg-yellow-300 text-[#0F2A43]";

  const textoEstado = curso.status === "EN_CURSO" ? "EN CURSO" : curso.status;

  return (
    <article className="border-4 border-[#0F2A43] bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-2xl font-black text-[#0F2A43]">{curso.name}</h3>

        <span className={`border-2 border-[#0F2A43] px-3 py-1 ${estiloEstado}`}>
          {textoEstado}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-lg">
        <p>
          <strong>ID:</strong> {curso.id}
        </p>
        <p>
          <strong>Código:</strong> {curso.code}
        </p>
        <p>
          <strong>Créditos:</strong> {curso.credits}
        </p>
        <p>
          <strong>Nota actual:</strong> {curso.grade}
        </p>
      </div>

      <div className="mt-5 flex gap-3">
        <Link
          to={`/courses/${curso.id}`}
          className="rounded-sm border-2 border-[#0F2A43] bg-[#BDEBFF] px-4 py-2 font-bold"
        >
          Ver / Editar
        </Link>

        <button
          onClick={() => onDelete(curso.id)}
          className="rounded-sm border-2 border-[#0F2A43] bg-[#0F2A43] px-4 py-2 font-bold text-white"
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}