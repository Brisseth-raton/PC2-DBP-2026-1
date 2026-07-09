import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/auth.api";
import { useAuth } from "../auth/AuthContext";
import { obtenerMensajeError } from "../utils/errorHandler";

export default function LoginPage() {
  const navegar = useNavigate();
  const { saveToken } = useAuth();

  const [usuarioOCorreo, setUsuarioOCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setCargando(true);

    try {
      const token = await login({
        usernameOrEmail: usuarioOCorreo,
        password: contrasena,
      });

      saveToken(token);
      navegar("/dashboard");
    } catch (error) {
      setError(obtenerMensajeError(error, true));
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <section className="w-full max-w-md border-4 border-[#0F2A43] bg-white p-8">
        <h1 className="text-center text-4xl font-black text-[#0F2A43]">
          StudyTrack
        </h1>

        <form onSubmit={manejarSubmit} className="mt-8 space-y-5">
          <div>
            <label className="font-bold">Email o username</label>
            <input
              className="mt-1 w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
              value={usuarioOCorreo}
              onChange={(e) => setUsuarioOCorreo(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="font-bold">Contraseña</label>
            <div className="mt-1 flex border-2 border-[#0F2A43]">
              <input
                type={mostrarContrasena ? "text" : "password"}
                className="w-full px-4 py-3 outline-none"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setMostrarContrasena(!mostrarContrasena)}
                className="rounded-sm border-l-2 border-[#0F2A43] bg-[#BDEBFF] px-4 font-bold"
              >
                {mostrarContrasena ? "Ocultar" : "Ver"}
              </button>
            </div>
          </div>

          {error && (
            <p className="border-2 border-[#0F2A43] bg-[#BDEBFF] p-3 font-bold">
              {error}
            </p>
          )}

          <button
            disabled={cargando}
            className="w-full rounded-sm border-2 border-[#0F2A43] bg-[#0F2A43] px-4 py-3 text-xl font-black text-white"
          >
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <p className="mt-6 text-center">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="font-black text-[#064E3B]">
            Regístrate
          </Link>
        </p>
      </section>
    </main>
  );
}