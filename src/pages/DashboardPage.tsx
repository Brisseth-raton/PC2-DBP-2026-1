import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  eliminarCurso,
  obtenerCursoPorId,
  obtenerCursos,
} from "../api/courses.api";
import CourseCard from "../components/CourseCard";
import PageLayout from "../components/PageLayout";
import type { Curso } from "../types";
import { obtenerMensajeError } from "../utils/errorHandler";

export default function DashboardPage() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [cursoBuscado, setCursoBuscado] = useState<Curso | null>(null);
  const [idBusqueda, setIdBusqueda] = useState("");
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);

  const tamanio = 6;

  const cargarCursos = async () => {
    setCargando(true);
    setError("");

    try {
      const data = await obtenerCursos(pagina, tamanio);
      setCursos(data.content);
      setTotalPaginas(data.totalPages || 1);
    } catch (error) {
      setError(obtenerMensajeError(error));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarCursos();
  }, [pagina]);

  const buscarPorId = async () => {
    setError("");
    setMensaje("");
    setCursoBuscado(null);

    if (!idBusqueda.trim()) {
      setError("Ingresa un ID para buscar.");
      return;
    }

    try {
      const curso = await obtenerCursoPorId(Number(idBusqueda));
      setCursoBuscado(curso);
      setMensaje(`Curso con ID ${idBusqueda} encontrado.`);
    } catch (error) {
      setError(obtenerMensajeError(error));
    }
  };

  const limpiarBusqueda = () => {
    setIdBusqueda("");
    setCursoBuscado(null);
    setMensaje("");
    setError("");
  };

  const manejarEliminar = async (id: number) => {
    const confirmar = window.confirm("¿Seguro que deseas eliminar este curso?");
    if (!confirmar) return;

    try {
      await eliminarCurso(id);
      setMensaje("Curso eliminado correctamente.");
      setCursoBuscado(null);
      cargarCursos();
    } catch (error) {
      setError(obtenerMensajeError(error));
    }
  };

  return (
    <PageLayout>
      <section className="mb-8 border-4 border-[#0F2A43] bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-[#0F2A43]">
              Dashboard de Cursos
            </h1>

            <p className="mt-2 text-lg text-[#064E3B]">
              Gestiona tus cursos, notas y progreso académico.
            </p>
          </div>

          <Link
            to="/courses/new"
            className="rounded-sm border-2 border-[#0F2A43] bg-[#064E3B] px-5 py-3 font-black text-white"
          >
            Crear curso
          </Link>
        </div>
      </section>

      <section className="mb-8 border-4 border-[#0F2A43] bg-white p-5">
        <h2 className="text-2xl font-black text-[#0F2A43]">
          Buscar curso por ID
        </h2>

        <div className="mt-4 flex gap-3">
          <input
            type="number"
            className="w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
            placeholder="Ejemplo: 1"
            value={idBusqueda}
            onChange={(e) => setIdBusqueda(e.target.value)}
          />

          <button
            onClick={buscarPorId}
            className="rounded-sm border-2 border-[#0F2A43] bg-[#BDEBFF] px-5 py-3 font-black"
          >
            Buscar
          </button>

          <button
            onClick={limpiarBusqueda}
            className="rounded-sm border-2 border-[#0F2A43] bg-white px-5 py-3 font-black"
          >
            Limpiar
          </button>
        </div>
      </section>

      {mensaje && (
        <p className="mb-6 border-2 border-[#064E3B] bg-green-100 p-4 font-bold text-[#064E3B]">
          {mensaje}
        </p>
      )}

      {error && (
        <p className="mb-6 border-2 border-[#0F2A43] bg-[#BDEBFF] p-4 font-bold">
          {error}
        </p>
      )}

      {cursoBuscado ? (
        <section className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <CourseCard curso={cursoBuscado} onDelete={manejarEliminar} />
        </section>
      ) : cargando ? (
        <p className="text-xl font-bold">Cargando cursos...</p>
      ) : cursos.length === 0 ? (
        <section className="border-4 border-[#0F2A43] bg-white p-8 text-center">
          <h2 className="text-2xl font-black">No tienes cursos registrados</h2>
          <p className="mt-2 text-lg">Crea tu primer curso para empezar.</p>
        </section>
      ) : (
        <>
          <section className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cursos.map((curso) => (
              <CourseCard
                key={curso.id}
                curso={curso}
                onDelete={manejarEliminar}
              />
            ))}
          </section>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              disabled={pagina === 0}
              onClick={() => setPagina(pagina - 1)}
              className="rounded-sm border-2 border-[#0F2A43] bg-white px-5 py-3 font-black disabled:opacity-40"
            >
              Previous
            </button>

            <span className="border-2 border-[#0F2A43] bg-[#BDEBFF] px-5 py-3 font-black">
              Página {pagina + 1} de {totalPaginas}
            </span>

            <button
              disabled={pagina + 1 >= totalPaginas}
              onClick={() => setPagina(pagina + 1)}
              className="rounded-sm border-2 border-[#0F2A43] bg-white px-5 py-3 font-black disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </PageLayout>
  );
}