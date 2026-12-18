"use client";
import { useEffect, useRef, useState } from "react";

const sections = [
  ["inicio","Início"],["essencia","Essência"],["etapas","Etapas de ensino"],
  ["pedagogico","Proposta pedagógica"],["conquistas","Conquistas"],["cursos","Cursos"],
  ["visita","Visita"],["redes","Redes sociais"],["unidades","Localização"],["faq","Dúvidas"],
] as const;

export default function Review() {
  const [mode, setMode] = useState<"desktop"|"mobile">("desktop");
  const [section, setSection] = useState("inicio");
  const [available, setAvailable] = useState(1440);
  const viewport = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!viewport.current) return;
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);
  const width = mode === "desktop" ? 1440 : 390;
  const height = mode === "desktop" ? 900 : 844;
  const scale = Math.min(1, available / width);
  function go(id: string) {
    setSection(id);
    if (frame.current) frame.current.src = "/#" + id;
  }
  return (
    <main className="review-page">
      <header className="review-header">
        <div><strong>Colégio Avance</strong><h1>Revisão da landing page</h1></div>
        <a className="btn btn-primary" href="/" target="_blank" rel="noopener noreferrer">Abrir site publicado ↗</a>
      </header>
      <div className="review-controls">
        <div className="review-toggle" aria-label="Formato da tela">
          <button type="button" aria-pressed={mode === "desktop"} onClick={() => setMode("desktop")}>Desktop</button>
          <button type="button" aria-pressed={mode === "mobile"} onClick={() => setMode("mobile")}>Mobile</button>
        </div>
        <label>Seção <select value={section} onChange={e=>go(e.target.value)}>{sections.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
        <p>{width} × {height} px · página real, com rolagem e interações</p>
      </div>
      <div className="review-view" ref={viewport}>
        <div className="review-frame" style={{width:width*scale,height:height*scale}}>
          <iframe ref={frame} title={"Site Avance em " + mode} src="/#inicio" style={{width,height,transform:"scale("+scale+")"}} allowFullScreen />
        </div>
      </div>
      <p className="review-foot">Role dentro da prévia para testar a experiência. Use “Abrir site publicado” para testar em um dispositivo real.</p>
    </main>
  );
}
