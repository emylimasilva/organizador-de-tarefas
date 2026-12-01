import { LayoutDashboard, ClipboardCheck, BookOpen, LogOut, GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();
  const [aberta, setAberta] = useState(false);

  function logout() {
    sair();
    navigate("/login");
  }

  function irPara(id) {
    setAberta(false);
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <button type="button" className="mobile-menu-button" onClick={() => setAberta(true)} aria-label="Abrir menu"><Menu size={20} /></button>
      {aberta && <button type="button" className="sidebar-overlay" onClick={() => setAberta(false)} aria-label="Fechar menu" />}
      <aside className={`sidebar ${aberta ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <div className="logo"><span><GraduationCap size={23} /></span><strong>Nubia</strong></div>
          <button type="button" className="sidebar-close" onClick={() => setAberta(false)} aria-label="Fechar menu"><X size={20} /></button>
        </div>
        <nav className="sidebar-nav" aria-label="Navegação principal">
          <span className="nav-label">Workspace</span>
          <button type="button" className="nav-item active" onClick={() => irPara("inicio")}><LayoutDashboard size={19} /><span>Visão geral</span></button>
          <button type="button" className="nav-item" onClick={() => irPara("tarefas")}><ClipboardCheck size={19} /><span>Minhas tarefas</span></button>
          <button type="button" className="nav-item" onClick={() => irPara("biblioteca")}><BookOpen size={19} /><span>Biblioteca</span></button>
        </nav>
        <div className="sidebar-footer" id="conta">
          <div className="profile"><div className="avatar">{usuario?.nome?.charAt(0).toUpperCase()}</div><div><strong>{usuario?.nome}</strong><span>{usuario?.email}</span></div></div>
          <button type="button" className="nav-item logout-item" onClick={logout}><LogOut size={18} /><span>Sair da conta</span></button>
        </div>
      </aside>
    </>
  );
}
