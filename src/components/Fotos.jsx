import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon.jsx";

// Foto ampliada, por cima da página. Fecha com Esc ou clicando fora; setas trocam.
function Ampliada({ fotos, indice, aoMudar, aoFechar }) {
  const foto = fotos[indice];
  const anterior = useCallback(
    () => aoMudar((indice - 1 + fotos.length) % fotos.length),
    [aoMudar, indice, fotos.length]
  );
  const proxima = useCallback(
    () => aoMudar((indice + 1) % fotos.length),
    [aoMudar, indice, fotos.length]
  );

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === "Escape") aoFechar();
      if (e.key === "ArrowLeft") anterior();
      if (e.key === "ArrowRight") proxima();
    };
    window.addEventListener("keydown", tecla);
    document.body.classList.add("no-scroll");
    return () => {
      window.removeEventListener("keydown", tecla);
      document.body.classList.remove("no-scroll");
    };
  }, [aoFechar, anterior, proxima]);

  // Vai direto no <body>: dentro da página, a animação de entrada prenderia o
  // "position: fixed" ao conteúdo em vez da janela.
  return createPortal(
    <div
      className="foto-ampliada"
      role="dialog"
      aria-modal="true"
      aria-label={foto.legenda}
      onClick={aoFechar}
    >
      <button className="foto-ampliada-btn fechar" onClick={aoFechar} aria-label="Fechar foto" autoFocus>
        <Icon name="close" size={20} />
      </button>
      <button
        className="foto-ampliada-btn anterior"
        onClick={(e) => {
          e.stopPropagation();
          anterior();
        }}
        aria-label="Foto anterior"
      >
        <Icon name="arrowLeft" size={20} />
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={foto.src} alt={foto.legenda} />
        <figcaption>
          {foto.legenda}
          <span className="mono">
            {indice + 1} / {fotos.length}
          </span>
        </figcaption>
      </figure>
      <button
        className="foto-ampliada-btn proxima"
        onClick={(e) => {
          e.stopPropagation();
          proxima();
        }}
        aria-label="Próxima foto"
      >
        <Icon name="arrow" size={20} />
      </button>
    </div>,
    document.body
  );
}

// Grade de fotos clicáveis. `variante="mosaico"` destaca a primeira foto.
export default function GradeDeFotos({ fotos, variante = "grade" }) {
  const [aberta, setAberta] = useState(null);
  const fechar = useCallback(() => setAberta(null), []);

  return (
    <>
      <div className={variante === "mosaico" ? "fotos-mosaico" : "fotos-grade"}>
        {fotos.map((f, i) => (
          <button
            key={f.id}
            className="foto-item"
            onClick={() => setAberta(i)}
            aria-label={`Ampliar foto: ${f.legenda}`}
          >
            <img
              src={variante === "mosaico" && i === 0 ? f.src : f.src}
              alt={f.legenda}
              loading="lazy"
            />
          </button>
        ))}
      </div>
      {aberta !== null && (
        <Ampliada fotos={fotos} indice={aberta} aoMudar={setAberta} aoFechar={fechar} />
      )}
    </>
  );
}
