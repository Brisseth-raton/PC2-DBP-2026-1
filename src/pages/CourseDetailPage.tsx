import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { actualizarCurso, obtenerCursoPorId } from "../api/courses.api";
import PageLayout from "../components/PageLayout";
import type { EstadoCurso } from "../types";
import { obtenerMensajeError } from "../utils/errorHandler";

export default function CourseDetailPage() {
  const { id } = useParams();
  const navegar = useNavigate();
  const cursoId = Number(id);

  const [nombre, setNombre] = useState("");
  const [codigo, setCodigo] = useState("");
  const [creditos, setCreditos] = useState(0);
  const [nota, setNota] = useState(0);
  const [estado, setEstado] = useState<EstadoCurso>("EN_CURSO");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    const cargarCurso = async () => {
      setCargando(true);
      setError("");

      try {
        const curso = await obtenerCursoPorId(cursoId);
        setNombre(curso.name);
        setCodigo(curso.code);
        setCreditos(curso.credits);
        setNota(curso.grade);
        setEstado(curso.status);
      } catch (error) {
        setError(obtenerMensajeError(error));
      } finally {
        setCargando(false);
      }
    };

    cargarCurso();
  }, [cursoId]);

  const manejarSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setGuardando(true);
    setError("");

    try {
      await actualizarCurso(cursoId, {
        name: nombre,
        code: codigo,
        credits: creditos,
        grade: nota,
        status: estado,
      });

      navegar("/dashboard");
    } catch (error) {
      setError(obtenerMensajeError(error));
    } finally {
      setGuardando(false);
    }
  };

  return (
    <PageLayout>
      <section className="mx-auto max-w-2xl border-4 border-[#0F2A43] bg-white p-8">
        <h1 className="text-4xl font-black">Detalle / Edición</h1>

        {cargando ? (
          <p className="mt-8 text-xl font-bold">Cargando curso...</p>
        ) : (
          <form onSubmit={manejarSubmit} className="mt-8 space-y-5">
            <div>
              <label className="font-bold">Nombre del curso</label>
              <input
                className="mt-1 w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="font-bold">Código</label>
              <input
                className="mt-1 w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
                value={codigo}
                onChange={(e) => setCodigo(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="font-bold">Créditos</label>
              <input
                type="number"
                className="mt-1 w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
                value={creditos}
                onChange={(e) => setCreditos(Number(e.target.value))}
                min={0}
              />
            </div>

            <div>
              <label className="font-bold">Nota</label>
              <input
                type="number"
                className="mt-1 w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
                value={nota}
                onChange={(e) => setNota(Number(e.target.value))}
                min={0}
                max={20}
                step={0.1}
              />
            </div>

            <div>
              <label className="font-bold">Estado</label>
              <select
                className="mt-1 w-full border-2 border-[#0F2A43] bg-white px-4 py-3 outline-none"
                value={estado}
                onChange={(e) => setEstado(e.target.value as EstadoCurso)}
              >
                <option value="EN_CURSO">EN CURSO</option>
                <option value="APROBADO">APROBADO</option>
                <option value="DESAPROBADO">DESAPROBADO</option>
              </select>
            </div>

            {error && (
              <p className="border-2 border-[#0F2A43] bg-[#BDEBFF] p-3 font-bold">
                {error}
              </p>
            )}

            <button
              disabled={guardando}
              className="w-full rounded-sm border-2 border-[#0F2A43] bg-[#0F2A43] px-4 py-3 text-xl font-black text-white"
            >
              {guardando ? "Guardando..." : "Actualizar curso"}
            </button>
          </form>
        )}
      </section>
    </PageLayout>
  );
}