"use client";
import { useRef } from "react";

const links = [
  ["#etapas", "Etapas de ensino"], ["#pedagogico", "Proposta pedagógica"],
  ["#conquistas", "Conquistas"], ["#cursos", "Cursos"],
  ["#unidades", "Localização"], ["#faq", "Dúvidas"],
] as const;

export default function MobileMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };
  return (
    <details className="menu" ref={menu} onKeyDown={e => {
      if (e.key === "Escape" && menu.current?.open) {
        close();
        menu.current.querySelector("summary")?.focus();
      }
    }}>
      <summary aria-label="Menu de navegação"><span /><span /><span /></summary>
      <nav aria-label="Menu móvel">
        {links.map(([href, label]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a className="btn btn-primary" href="#visita" onClick={close}>Agende uma visita</a>
      </nav>
    </details>
  );
}
