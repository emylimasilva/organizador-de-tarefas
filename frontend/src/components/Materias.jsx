import { useEffect, useState } from "react";
import { BookOpen, Plus, Upload, FileText, Trash2, Download } from "lucide-react";
import api from "../services/api";

export default function Materias() {
  const [materias, setMaterias] = useState([]);
  const [nome, setNome] = useState("");
  const [selecionada, setSelecionada] = useState(null);
  const [mensagem, setMensagem] = useState("");

  async function carregar() {
    try {
      const { data } = await api.get("/materias");
      setMaterias(data);
      setMensagem("");
      if (!selecionada && data[0]) setSelecionada(data[0].id);
    } catch (error) {
      setMensagem(error.response?.data?.message || "Não foi possível carregar as matérias.");
    }
  }
  useEffect(() => { carregar(); }, []);

  async function criar(event) {
    event.preventDefault(); if (!nome.trim()) return;
    try { const { data } = await api.post("/materias", { nome }); setNome(""); setSelecionada(data.id); await carregar(); }
    catch (error) { setMensagem(error.response?.data?.message || "Erro ao criar matéria."); }
  }
  async function excluir(id) {
    if (!window.confirm("Excluir matéria e todos os arquivos?")) return;
    try { await api.delete(`/materias/${id}`); setSelecionada(null); await carregar(); }
    catch (error) { setMensagem(error.response?.data?.message || "Não foi possível excluir a matéria."); }
  }
  async function baixar(arquivo) {
    try {
      const response = await api.get(`/materias/arquivos/${arquivo.id}/download`, { responseType: "blob" });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url; link.download = arquivo.nome; link.click();
      URL.revokeObjectURL(url);
    } catch { setMensagem("Não foi possível baixar o arquivo."); }
  }
  async function upload(event, materiaId) {
    const file = event.target.files?.[0]; if (!file) return;
    if (file.type !== "application/pdf") { setMensagem("Envie apenas arquivos PDF."); return; }
    const form = new FormData(); form.append("arquivo", file);
    try { await api.post(`/materias/${materiaId}/arquivos`, form, { headers: { "Content-Type": "multipart/form-data" } }); await carregar(); setMensagem(""); }
    catch (error) { setMensagem(error.response?.data?.message || "Erro ao enviar PDF."); }
    finally { event.target.value = ""; }
  }

  const materia = materias.find((item) => item.id === selecionada);
  return <section id="biblioteca" className="materias-section" aria-labelledby="materias-heading">
    <div className="materias-header"><div><span className="eyebrow">Sua biblioteca</span><h2 id="materias-heading">Materiais de estudo</h2></div></div>
    {mensagem && <p className="alert error-alert" role="alert">{mensagem}</p>}
    <form className="materia-create" onSubmit={criar}><BookOpen size={18}/><input list="materias-escolares" value={nome} onChange={(e)=>setNome(e.target.value)} placeholder="Nova matéria..."/><datalist id="materias-escolares"><option value="Língua Portuguesa"/><option value="Literatura"/><option value="Redação"/><option value="Matemática"/><option value="Física"/><option value="Química"/><option value="Biologia"/><option value="História"/><option value="Geografia"/><option value="Filosofia"/><option value="Sociologia"/><option value="Inglês"/><option value="Espanhol"/><option value="Artes"/><option value="Educação Física"/><option value="Projeto de Vida"/><option value="Ensino Religioso"/></datalist><button type="submit" className="icon-button materia-add" title="Adicionar matéria" aria-label="Adicionar matéria" disabled={!nome.trim()}><Plus size={18}/></button></form>
    {materias.length === 0 ? <div className="materia-empty"><BookOpen/><p>Crie uma matéria para guardar PDFs e conteúdos de prova.</p></div> : <div className="materias-layout"><div className="materia-list">{materias.map((item)=><button type="button" key={item.id} className={`materia-item ${selecionada===item.id ? "active" : ""}`} onClick={()=>setSelecionada(item.id)}><span style={{background:item.cor}}></span><strong>{item.nome}</strong><small>{item.arquivos.length} arquivo(s)</small></button>)}</div>
      {materia && <div className="arquivo-panel"><div className="arquivo-panel-header"><div><h3>{materia.nome}</h3><p>PDFs e conteúdos de prova</p></div><button type="button" className="icon-button delete" onClick={()=>excluir(materia.id)} title="Excluir matéria"><Trash2 size={16}/></button></div>
        <label className="upload-zone"><Upload size={20}/><strong>Adicionar PDF</strong><span>Máximo 10 MB</span><input type="file" accept="application/pdf" onChange={(e)=>upload(e,materia.id)}/></label>
        <div className="arquivo-list">{materia.arquivos.length===0 ? <p className="arquivo-empty">Nenhum material enviado.</p> : materia.arquivos.map((arquivo)=><div className="arquivo-item" key={arquivo.id}><FileText size={18}/><div><strong>{arquivo.nome}</strong><span>{Math.max(1,Math.round(arquivo.tamanho/1024))} KB</span></div><button type="button" className="icon-button" onClick={()=>baixar(arquivo)} title="Baixar"><Download size={16}/></button></div>)}</div>
      </div>}
    </div>}
  </section>;
}
