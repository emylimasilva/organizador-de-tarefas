import { useEffect, useState } from "react";
import { X } from "lucide-react";

const vazio = { titulo: "", disciplina: "", descricao: "", prazo: "", prioridade: "MEDIA", situacao: "PENDENTE" };

export default function TaskModal({ tarefa, onClose, onSave }) {
  const [form, setForm] = useState(vazio);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(tarefa ? {
      titulo: tarefa.titulo,
      disciplina: tarefa.disciplina,
      descricao: tarefa.descricao || "",
      prazo: tarefa.prazo?.slice(0, 10) || "",
      prioridade: tarefa.prioridade,
      situacao: tarefa.situacao
    } : { ...vazio });
  }, [tarefa]);

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="task-modal-title">
        <div className="modal-header">
          <div><span className="eyebrow">Organize seu estudo</span><h2 id="task-modal-title">{tarefa ? "Editar tarefa" : "Nova tarefa"}</h2></div>
          <button type="button" className="icon-button" onClick={onClose} disabled={saving} aria-label="Fechar formulário"><X size={20} /></button>
        </div>
        <form className="task-form" onSubmit={submit}>
          <label>Título<input name="titulo" value={form.titulo} onChange={e => setForm({...form, titulo: e.target.value})} required maxLength={120} placeholder="Ex: Trabalho de História" /></label>
          <label>Disciplina<input name="disciplina" list="disciplinas-escolares" value={form.disciplina} onChange={e => setForm({...form, disciplina: e.target.value})} required placeholder="Ex: História" />
            <datalist id="disciplinas-escolares"><option value="Língua Portuguesa"/><option value="Literatura"/><option value="Redação"/><option value="Matemática"/><option value="Física"/><option value="Química"/><option value="Biologia"/><option value="História"/><option value="Geografia"/><option value="Filosofia"/><option value="Sociologia"/><option value="Inglês"/><option value="Espanhol"/><option value="Artes"/><option value="Educação Física"/><option value="Projeto de Vida"/><option value="Ensino Religioso"/></datalist>
          </label>
          <label className="full">Descrição<textarea name="descricao" value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} maxLength={2000} placeholder="Detalhes da atividade" /></label>
          <label>Prazo<input name="prazo" type="date" value={form.prazo} onChange={e => setForm({...form, prazo: e.target.value})} required /></label>
          <label>Prioridade<select name="prioridade" value={form.prioridade} onChange={e => setForm({...form, prioridade: e.target.value})}><option value="BAIXA">Baixa</option><option value="MEDIA">Média</option><option value="ALTA">Alta</option></select></label>
          <label>Situação<select name="situacao" value={form.situacao} onChange={e => setForm({...form, situacao: e.target.value})}><option value="PENDENTE">Pendente</option><option value="EM_ANDAMENTO">Em andamento</option><option value="CONCLUIDA">Concluída</option></select></label>
          <div className="modal-actions full"><button type="button" className="button secondary" onClick={onClose} disabled={saving}>Cancelar</button><button type="submit" className="button primary" disabled={saving}>{saving ? "Salvando..." : tarefa ? "Salvar alterações" : "Salvar tarefa"}</button></div>
        </form>
      </section>
    </div>
  );
}
