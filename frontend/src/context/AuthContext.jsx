import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    try {
      const usuario = localStorage.getItem("nubia_user") || localStorage.getItem("nuvia_user");
      return usuario ? JSON.parse(usuario) : null;
    } catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  async function cadastrar(dados) {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/cadastro", dados);
      salvarSessao(data); return data;
    } finally { setLoading(false); }
  }

  async function entrar(dados) {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", dados);
      salvarSessao(data); return data;
    } finally { setLoading(false); }
  }

  function salvarSessao(data) {
    localStorage.setItem("nubia_token", data.token);
    localStorage.setItem("nubia_user", JSON.stringify(data.usuario));
    localStorage.removeItem("nuvia_token");
    localStorage.removeItem("nuvia_user");
    setUsuario(data.usuario);
  }

  function sair() {
    localStorage.removeItem("nubia_token");
    localStorage.removeItem("nubia_user");
    localStorage.removeItem("nuvia_token");
    localStorage.removeItem("nuvia_user");
    setUsuario(null);
  }

  return <AuthContext.Provider value={{ usuario, loading, cadastrar, entrar, sair, autenticado: Boolean(usuario) }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
