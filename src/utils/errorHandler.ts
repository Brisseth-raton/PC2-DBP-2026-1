import axios from "axios";

export function obtenerMensajeError(error: unknown, esLogin = false): string {
  if (!axios.isAxiosError(error)) {
    return "Ocurrió un error inesperado.";
  }

  if (!error.response) {
    return "Servidor no disponible o error de red.";
  }

  const estado = error.response.status;

  if (estado === 400) return "Datos inválidos. Revisa los campos.";
  if (estado === 401) {
    return esLogin
      ? "Credenciales incorrectas. Revisa tu usuario/email y contraseña."
      : "Token expirado o inválido. Vuelve a iniciar sesión.";
  }
  if (estado === 404) return "El recurso solicitado no existe.";
  if (estado === 409) return "Datos duplicados. El email o username ya existe.";
  if (estado === 500) return "Error interno del servidor.";

  return "No se pudo completar la operación.";
}