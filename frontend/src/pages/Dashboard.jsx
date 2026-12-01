import { useEffect, useMemo, useState } from "react";
import { Search, Plus, Pencil, Trash2, CalendarDays, CheckCircle2, Clock3, TrendingUp, Circle, LoaderCircle, ArrowUpRight, Bell, Sparkles } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import TaskModal from "../components/TaskModal";
import Materias from "../components/Materias";

export default function Dashboard() {
  const { usuario } = useAuth();
  const [tarefas, setTarefas] = useState([]);
  const [tarefasGlobais, setTarefasGlobais] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [filtro, setFiltro] = useState("");
  const [modal, setModal] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [toast, setToast] = useState(null);
  const [excluirConfirmacao, setExcluirConfirmacao] = useState(null);

  async function carregar() {
    setCarregando(true);
    try {
      const params = {};
      if (pesquisa) params.pesquisa = pesquisa;
      if (filtro) params.situacao = filtro;
      const [filtradas, todas] = await Promise.all([
        api.get("/tarefas", { params }),
        api.get("/tarefas")
      ]);
      setTarefas(filtradas.data);
      setTarefasGlobais(todas.data);
    } catch (error) {
      mostrarToast(error.response?.data?.message || "Erro ao carregar tarefas.", "erro");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(carregar, 250);
    return () => clearTimeout(timer);
  }, [pesquisa, filtro]);

  function mostrarToast(texto, tipo = "sucesso") {
    setToast({ texto, tipo });
    window.setTimeout(() => setToast(null), 3500);
  }

  function irParaTarefas() {
    document.getElementById("tarefas")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const contadores = useMemo(() => ({
    total: tarefasGlobais.length,
    pendentes: tarefasGlobais.filter(t => t.situacao === "PENDENTE").length,
    andamento: tarefasGlobais.filter(t => t.situacao === "EM_ANDAMENTO").length,
    concluidas: tarefasGlobais.filter(t => t.situacao === "CONCLUIDA").length
  }), [tarefasGlobais]);

  const percentual = contadores.total ? Math.round((contadores.concluidas / contadores.total) * 100) : 0;

  const proximas = useMemo(() => [...tarefasGlobais]
    .filter(tarefa => tarefa.situacao !== "CONCLUIDA")
    .sort((a, b) => new Date(a.prazo) - new Date(b.prazo))
    .slice(0, 4), [tarefasGlobais]);

  const recentes = useMemo(() => [...tarefas]
    .sort((a, b) => new Date(b.criadoEm) - new Date(a.criadoEm))
    .slice(0, 6), [tarefas]);

  async function salvar(dados) {
    try {
      if (modal?.id) {
        await api.put(`/tarefas/${modal.id}`, dados);
        mostrarToast("Tarefa atualizada com sucesso.");
      } else {
        await api.post("/tarefas", dados);
        mostrarToast("Nova tarefa adicionada.");
      }
      setModal(null);
      await carregar();
    } catch (error) {
      mostrarToast(error.response?.data?.message || "Não foi possível salvar a tarefa.", "erro");
      throw error;
    }
  }

  async function confirmarExclusao() {
    if (!excluirConfirmacao) return;
    try {
      await api.delete(`/tarefas/${excluirConfirmacao.id}`);
      mostrarToast("Tarefa excluída.");
      setExcluirConfirmacao(null);
      await carregar();
    } catch (error) {
      mostrarToast(error.response?.data?.message || "Não foi possível excluir.", "erro");
    }
  }

  async function concluir(tarefa) {
    const novaSituacao = tarefa.situacao === "CONCLUIDA" ? "PENDENTE" : "CONCLUIDA";
    try {
      await api.put(`/tarefas/${tarefa.id}`, { situacao: novaSituacao });
      mostrarToast(novaSituacao === "CONCLUIDA" ? "Tarefa concluída!" : "Tarefa reaberta.");
      await carregar();
    } catch (error) {
      mostrarToast(error.response?.data?.message || "Não foi possível atualizar.", "erro");
    }
  }

  const dataAtual = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long" }).format(new Date());
  const frases = [
    "Um passo pequeno hoje também é progresso.",
    "Organize a rotina, sem perder o equilíbrio.",
    "Sua dedicação está construindo resultados.",
    "Continue. Você está mais perto do objetivo."
  ];
  const frase = frases[new Date().getDate() % frases.length];

  return (
    <div className="orbia-dashboard" id="inicio">
      <Sidebar />
      <main className="orbia-main">
        <header className="orbia-header">
          <div>
            <span className="orbia-date">{dataAtual}</span>
            <h1>Olá, {usuario?.nome?.split(" ")[0]} <span className="header-spark"><Sparkles size={18} /></span></h1>
            <p>{frase}</p>
          </div>
          <div className="header-actions">
            <button type="button" className="notification-button" aria-label="Ver tarefas pendentes" title="Ver tarefas pendentes" onClick={() => { setFiltro("PENDENTE"); irParaTarefas(); }}><Bell size={19} /><span /></button>
            <button type="button" className="orbia-primary-button" onClick={() => setModal({})}><Plus size={18} /> Nova tarefa</button>
          </div>
        </header>

        <section className="summary-grid">
          <article className="summary-card progress-card"><div className="summary-heading"><span className="summary-icon purple"><TrendingUp size={20} /></span><div><span>Progresso geral</span><strong>{percentual}% concluído</strong></div></div><div className="progress-track"><span style={{ width: `${percentual}%` }} /></div><small>{contadores.concluidas} de {contadores.total} tarefas concluídas</small></article>
          <article className="summary-card"><div className="summary-heading"><span className="summary-icon yellow"><Circle size={18} /></span><div><span>Pendentes</span><strong>{contadores.pendentes}</strong></div></div><small>Preparadas para começar</small></article>
          <article className="summary-card"><div className="summary-heading"><span className="summary-icon blue"><LoaderCircle size={19} /></span><div><span>Em andamento</span><strong>{contadores.andamento}</strong></div></div><small>Em foco neste momento</small></article>
          <article className="summary-card"><div className="summary-heading"><span className="summary-icon green"><CheckCircle2 size={19} /></span><div><span>Concluídas</span><strong>{contadores.concluidas}</strong></div></div><small>Mais uma conquista</small></article>
        </section>

        <section className="dashboard-columns">
          <div className="task-column" id="tarefas">
            <div className="section-heading"><div><span className="section-kicker">Organização</span><h2>Tarefas recentes</h2></div></div>
            <div className="orbia-toolbar">
              <label className="orbia-search"><Search size={18} /><input value={pesquisa} onChange={e => setPesquisa(e.target.value)} placeholder="Pesquisar tarefas ou disciplinas" /></label>
              <select aria-label="Filtrar por situação" value={filtro} onChange={e => setFiltro(e.target.value)}><option value="">Todas as situações</option><option value="PENDENTE">Pendente</option><option value="EM_ANDAMENTO">Em andamento</option><option value="CONCLUIDA">Concluída</option></select>
            </div>

            {carregando ? <div className="task-list-skeleton">{[1,2,3].map(item => <div className="task-skeleton" key={item}><span /><div><i /><i /></div></div>)}</div> : tarefas.length === 0 ? <div className="orbia-empty"><span><CheckCircle2 size={28} /></span><h3>Sua rotina está livre</h3><p>Crie uma tarefa e comece a organizar seus estudos.</p><button type="button" className="orbia-primary-button" onClick={() => setModal({})}><Plus size={18} /> Adicionar tarefa</button></div> : <div className="recent-task-list">{recentes.map(tarefa => <article className={`orbia-task ${tarefa.situacao.toLowerCase()}`} key={tarefa.id}>
              <button type="button" className="orbia-check" onClick={() => concluir(tarefa)} aria-label="Alterar situação">{tarefa.situacao === "CONCLUIDA" && <CheckCircle2 size={17} />}</button>
              <div className="orbia-task-info"><h3>{tarefa.titulo}</h3><div><span className="discipline-dot" />{tarefa.disciplina}</div></div>
              <span className={`priority-badge ${tarefa.prioridade.toLowerCase()}`}>{tarefa.prioridade.toLowerCase()}</span>
              <span className={`status-badge ${tarefa.situacao.toLowerCase()}`}>{tarefa.situacao === "EM_ANDAMENTO" ? "Em andamento" : tarefa.situacao === "CONCLUIDA" ? "Concluída" : "Pendente"}</span>
              <span className="orbia-due"><CalendarDays size={15} />{new Date(tarefa.prazo).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
              <div className="orbia-task-actions"><button type="button" onClick={() => setModal(tarefa)} title="Editar"> <Pencil size={16} /></button><button type="button" className="delete-action" onClick={() => setExcluirConfirmacao(tarefa)} title="Excluir"><Trash2 size={16} /></button></div>
            </article>)}</div>}
          </div>

          <aside className="deadline-column">
            <div className="section-heading deadline-heading"><div><span className="section-kicker">Calendário</span><h2>Próximos prazos</h2></div><button type="button" aria-label="Ir para tarefas" title="Ir para tarefas" onClick={irParaTarefas}><ArrowUpRight size={17} /></button></div>
            <div className="deadline-card">{proximas.length === 0 ? <p className="deadline-empty">Nenhuma tarefa próxima do prazo.</p> : proximas.map(tarefa => { const prazo = new Date(tarefa.prazo); return <article className="deadline-item" key={tarefa.id}><div className="deadline-date"><strong>{prazo.getUTCDate()}</strong><span>{prazo.toLocaleString("pt-BR", { month: "short", timeZone: "UTC" }).replace(".", "")}</span></div><div><h3>{tarefa.titulo}</h3><p>{tarefa.disciplina}</p></div><span className={`deadline-dot ${tarefa.prioridade.toLowerCase()}`} /></article>; })}</div>
          </aside>
        </section>

        <Materias />
      </main>

      {modal && <TaskModal key={modal.id ?? "nova-tarefa"} tarefa={modal.id ? modal : null} onClose={() => setModal(null)} onSave={salvar} />}
      {excluirConfirmacao && <div className="confirm-backdrop"><section className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="confirm-delete-title"><span className="confirm-icon"><Trash2 size={21} /></span><h2 id="confirm-delete-title">Excluir tarefa?</h2><p>“{excluirConfirmacao.titulo}” será removida permanentemente.</p><div><button type="button" onClick={() => setExcluirConfirmacao(null)}>Cancelar</button><button type="button" className="confirm-delete" onClick={confirmarExclusao}>Excluir tarefa</button></div></section></div>}
      {toast && <div className={`orbia-toast ${toast.tipo}`} role="status"><span>{toast.tipo === "erro" ? "!" : <CheckCircle2 size={18} />}</span>{toast.texto}</div>}
    </div>
  );
}
