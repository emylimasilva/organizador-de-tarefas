import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, ArrowRight, UserRound, Mail, LockKeyhole, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Cadastro() {
  const [form, setForm] = useState({ nome:"", email:"", senha:"", confirmacao:"" });
  const [erro, setErro] = useState("");
  const { cadastrar, loading } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setErro("");
    if (form.senha !== form.confirmacao) return setErro("As senhas não coincidem.");
    try { await cadastrar({ nome:form.nome, email:form.email, senha:form.senha }); navigate("/"); }
    catch (error) { setErro(error.response?.data?.message || "Não foi possível cadastrar."); }
  }

  return (
    <main className="auth-shell cadastro-shell">
      <section className="auth-showcase">
        <Link className="auth-brand" to="/"><span><GraduationCap size={23}/></span><strong>Nubia</strong></Link>
        <div className="showcase-copy">
          <span className="showcase-kicker">Comece com clareza</span>
          <h1>Seu espaço para aprender com foco.</h1>
          <p>Reúna tarefas, matérias e materiais de estudo em uma rotina organizada do seu jeito.</p>
        </div>
        <div className="feature-preview" aria-hidden="true">
          <div className="feature-card"><span className="feature-icon purple"><GraduationCap size={18}/></span><div><strong>17 matérias</strong><small>Organizadas para você</small></div></div>
          <div className="feature-card"><span className="feature-icon peach"><ShieldCheck size={18}/></span><div><strong>Seu progresso</strong><small>Acompanhamento em tempo real</small></div></div>
          <div className="feature-card"><span className="feature-icon mint"><LockKeyhole size={18}/></span><div><strong>Estudo privado</strong><small>Conteúdo ligado à sua conta</small></div></div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-mobile-brand"><span><GraduationCap size={20}/></span><strong>Nubia</strong></div>
        <div className="auth-form-wrap cadastro-wrap">
          <span className="auth-kicker">Nova conta</span>
          <h2>Comece agora</h2>
          <p className="auth-subtitle">Crie seu espaço pessoal de organização.</p>
          {erro && <p className="auth-error">{erro}</p>}
          <form className="auth-form" onSubmit={submit}>
            <label><span>Nome completo</span><div className="auth-input"><UserRound size={17}/><input value={form.nome} onChange={e=>setForm({...form,nome:e.target.value})} required placeholder="Seu nome" autoComplete="name" /></div></label>
            <label><span>E-mail</span><div className="auth-input"><Mail size={17}/><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required placeholder="seu@email.com" autoComplete="email" /></div></label>
            <label><span>Senha</span><div className="auth-input"><LockKeyhole size={17}/><input type="password" value={form.senha} onChange={e=>setForm({...form,senha:e.target.value})} required minLength={6} placeholder="Mínimo 6 caracteres" autoComplete="new-password" /></div></label>
            <label><span>Confirmar senha</span><div className="auth-input"><ShieldCheck size={17}/><input type="password" value={form.confirmacao} onChange={e=>setForm({...form,confirmacao:e.target.value})} required placeholder="Repita a senha" autoComplete="new-password" /></div></label>
            <button className="auth-submit" disabled={loading}>{loading ? "Criando conta..." : "Criar conta"}<ArrowRight size={18}/></button>
          </form>
          <p className="auth-switch">Já possui conta? <Link to="/login">Entrar</Link></p>
        </div>
      </section>
    </main>
  );
}
