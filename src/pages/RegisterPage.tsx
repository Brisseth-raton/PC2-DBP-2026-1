import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registrar } from "../api/auth.api";
import { obtenerMensajeError } from "../utils/errorHandler";

export default function RegisterPage() {
  const navegar = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [nombreCompleto, setNombreCompleto] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setMensaje("");
    setCargando(true);

    try {
      await registrar({
        username,
        email,
        password: contrasena,
        fullName: nombreCompleto,
      });

      setMensaje("Cuenta creada correctamente. Redirigiendo al login...");
      setTimeout(() => navegar("/login"), 900);
    } catch (error) {
      setError(obtenerMensajeError(error));
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <section className="w-full max-w-md border-4 border-[#0F2A43] bg-white p-8">
        <h1 className="text-center text-4xl font-black text-[#0F2A43]">
          Registro
        </h1>

        <form onSubmit={manejarSubmit} className="mt-8 space-y-5">
          <div>
            <label className="font-bold">Username</label>
            <input
              className="mt-1 w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="font-bold">Email</label>
            <input
              type="email"
              className="mt-1 w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="font-bold">Nombre completo</label>
            <input
              className="mt-1 w-full border-2 border-[#0F2A43] px-4 py-3 outline-none"
              value={nombreCompleto}
              onChange={(e) => setNombreCompleto(e.target.value)}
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

          {mensaje && (
            <p className="border-2 border-[#064E3B] bg-green-100 p-3 font-bold text-[#064E3B]">
              {mensaje}
            </p>
          )}

          {error && (
            <p className="border-2 border-[#0F2A43] bg-[#BDEBFF] p-3 font-bold">
              {error}
            </p>
          )}

          <button
            disabled={cargando}
            className="w-full rounded-sm border-2 border-[#0F2A43] bg-[#064E3B] px-4 py-3 text-xl font-black text-white"
          >
            {cargando ? "Registrando..." : "Crear cuenta"}
          </button>
        </form>

        <p className="mt-6 text-center">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="font-black text-[#064E3B]">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}