import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();
  const navegar = useNavigate();

  const cerrarSesion = () => {
    logout();
    navegar("/login");
  };

  return (
    <header className="border-b-4 border-[#0F2A43] bg-white px-6 py-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <Link to="/dashboard" className="text-3xl font-black text-[#0F2A43]">
          StudyTrack
        </Link>

        <div className="flex gap-4 text-lg font-bold">
          <Link to="/dashboard" className="text-[#0F2A43]">
            Dashboard
          </Link>

          <Link to="/courses/new" className="text-[#064E3B]">
            Nuevo curso
          </Link>

          <button
            onClick={cerrarSesion}
            className="rounded-sm border-2 border-[#0F2A43] bg-[#BDEBFF] px-4 py-2"
          >
            Salir
          </button>
        </div>
      </nav>
    </header>
  );
}