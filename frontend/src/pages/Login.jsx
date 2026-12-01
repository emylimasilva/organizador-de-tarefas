import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, ArrowRight, BookOpen, CheckCircle2, Clock3, Mail, LockKeyhole } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", senha: "" });
  const [erro, setErro] = useState("");
  const { entrar, loading } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setErro("");
    try { await entrar(form); navigate("/"); }
    catch (error) { setErro(error.response?.data?.message || "Não foi possível entrar."); }
  }

  return (
    <main className="auth-shell">
      <section className="auth-showcase">
        <Link className="auth-brand" to="/"><span><GraduationCap size={23} /></span><strong>Nubia</strong></Link>
        <div className="showcase-copy">
          <span className="showcase-kicker">Organize seu caminho</span>
          <h1>Transforme seus estudos em uma rotina leve.</h1>
          <p>Organize tarefas, acompanhe prazos e mantenha todos os materiais das suas matérias em um só lugar.</p>
        </div>
        <div className="study-preview" aria-hidden="true">
          <div className="preview-top"><div><span></span><strong>Hoje</strong></div><small>3 atividades</small></div>
          <div className="preview-task"><span className="preview-check"><CheckCircle2 size={15}/></span><div><strong>Revisar conteúdo</strong><small>Matemática</small></div><Clock3 size={16}/></div>
          <div className="preview-task"><span className="preview-dot"></span><div><strong>Lista de exercícios</strong><small>Física</small></div><span className="preview-badge">Hoje</span></div>
          <div className="preview-task"><span className="preview-dot blue"></span><div><strong>Ler capítulo 4</strong><small>Literatura</small></div><Clock3 size={16}/></div>
        </div>
        <div className="showcase-orbit orbit-one"><BookOpen size={18}/></div>
        <div className="showcase-orbit orbit-two"><CheckCircle2 size={16}/></div>
      </section>

      <section className="auth-panel">
        <div className="auth-mobile-brand"><span><GraduationCap size={20}/></span><strong>Nubia</strong></div>
        <div className="auth-form-wrap">
          <span className="auth-kicker">Bem-vindo de volta</span>
          <h2>Entre na sua conta</h2>
          <p className="auth-subtitle">Continue de onde parou nos seus estudos.</p>
          {erro && <p className="auth-error">{erro}</p>}
          <form className="auth-form" onSubmit={submit}>
            <label><span>E-mail</span><div className="auth-input"><Mail size={17}/><input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} required placeholder="seu@email.com" autoComplete="email" /></div></label>
            <label><span>Senha</span><div className="auth-input"><LockKeyhole size={17}/><input type="password" value={form.senha} onChange={e => setForm({...form, senha:e.target.value})} required placeholder="Sua senha" autoComplete="current-password" /></div></label>
            <button className="auth-submit" disabled={loading}>{loading ? "Entrando..." : "Entrar"}<ArrowRight size={18}/></button>
          </form>
          <p className="auth-switch">Ainda não tem conta? <Link to="/cadastro">Criar conta gratuita</Link></p>
        </div>
      </section>
    </main>
  );
}
