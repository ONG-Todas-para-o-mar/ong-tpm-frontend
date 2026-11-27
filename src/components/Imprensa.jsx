import Icon from "./Icon.jsx";

// "2022-08-26" -> "26/08/2022" sem passar por Date: new Date() leria meia-noite
// UTC e, no horário de Brasília, a matéria apareceria com a data do dia anterior.
const dataDaMateria = (iso) => iso.split("-").reverse().join("/");

// Lista de matérias de outros veículos (src/data/imprensa.js). Cada item abre a
// matéria original em outra aba.
export default function ListaImprensa({ itens }) {
  return (
    <div style={{ borderTop: "1px solid var(--line)" }}>
      {itens.map((m) => (
        <a
          key={m.url}
          href={m.url}
          target="_blank"
          rel="noreferrer noopener"
          style={{ display: "block", padding: "22px 0", borderBottom: "1px solid var(--line)" }}
        >
          <div className="row gap-8" style={{ marginBottom: 8, flexWrap: "wrap" }}>
            <span className="tag tag-red">{m.veiculo}</span>
            <span className="mono muted" style={{ fontSize: 12 }}>
              {dataDaMateria(m.data)}
            </span>
          </div>
          <h3 className="display" style={{ fontSize: 20, margin: "0 0 6px", lineHeight: 1.3 }}>
            {m.titulo} <Icon name="arrow" size={15} />
          </h3>
          <p style={{ color: "var(--ink-3)", fontSize: 14, margin: 0, lineHeight: 1.55, maxWidth: 760 }}>
            {m.resumo}
          </p>
        </a>
      ))}
    </div>
  );
}
