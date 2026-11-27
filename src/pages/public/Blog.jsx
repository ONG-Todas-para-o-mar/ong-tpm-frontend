import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../../components/Icon.jsx";
import SEO from "../../components/SEO.jsx";
import {
  PH,
  LoadingState,
  ErrorState,
  EmptyState,
} from "../../components/Shared.jsx";
import { imagemDe } from "../../data/fotos.js";
import { dataBR } from "../../lib/format.js";
import { secaoVisivel } from "../../lib/secoes.js";
import { useNoticias } from "../../hooks/useQueries.js";
import { IMPRENSA } from "../../data/imprensa.js";
import ListaImprensa from "../../components/Imprensa.jsx";

const COM_TRANSPARENCIA = secaoVisivel("transparencia");

const CATEGORIAS = [
  { id: "", label: "Todas" },
  { id: "transparencia", label: "Transparência", secao: "transparencia" },
  { id: "projeto", label: "Projeto" },
  { id: "formacao", label: "Formação" },
  { id: "parceria", label: "Parceria" },
  { id: "evento", label: "Evento" },
].filter((c) => !c.secao || secaoVisivel(c.secao));

export default function Blog() {
  const [categoria, setCategoria] = useState("");
  const { data, isLoading, isError, refetch } = useNoticias({
    publicada: true,
    categoria: categoria || undefined,
  });

  const noticias = useMemo(() => data || [], [data]);
  const destaque = noticias.find((n) => n.destaque) || noticias[0];
  const restantes = noticias.filter((n) => n.id !== destaque?.id);
  // Sem nenhuma publicação da equipe no painel, a aba mostra só a imprensa.
  const semPublicacoes = !isLoading && !isError && !categoria && noticias.length === 0;

  return (
    <div data-screen-label="Public — Notícias" className="fade-up">
      <SEO
        title="Notícias"
        description="Notícias da TPM – Todas Para o Mar e matérias publicadas na imprensa sobre a ONG e Nuala Costa."
      />
      <section style={{ padding: "64px 0 32px", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <span className="eyebrow">{COM_TRANSPARENCIA ? "Notícias e transparência" : "Notícias"}</span>
          <h1 className="display" style={{ fontSize: "clamp(34px, 5vw, 72px)", margin: "18px 0 0" }}>
            {COM_TRANSPARENCIA ? "Notícias, relatórios e a TPM na imprensa." : "Notícias e a TPM na imprensa."}
          </h1>
        </div>
      </section>

      <section style={{ padding: "32px 0 96px" }}>
        <div className="wrap">
          {!semPublicacoes && (
          <div
            className="row gap-8"
            style={{
              padding: "16px 0 24px",
              borderBottom: "1px solid var(--line)",
              flexWrap: "wrap",
            }}
          >
            {CATEGORIAS.map((c) => (
              <button
                key={c.id || "todas"}
                className={"btn btn-sm " + (categoria === c.id ? "btn-dark" : "btn-ghost")}
                onClick={() => setCategoria(c.id)}
              >
                {c.label}
              </button>
            ))}
            <div className="spacer" />
            <span className="mono muted" style={{ fontSize: 12 }}>
              {noticias.length} {noticias.length === 1 ? "publicação" : "publicações"}
            </span>
          </div>
          )}

          {isLoading && <LoadingState label="Carregando notícias…" />}
          {isError && <ErrorState onRetry={refetch} />}

          {!isLoading && !isError && noticias.length === 0 && !semPublicacoes && (
            <EmptyState
              title="Nenhuma publicação nesta categoria"
              description="Assim que a equipe publicar novidades, elas aparecem aqui."
            />
          )}

          {destaque && (
            <article
              className="split"
              style={{
                gap: 56,
                alignItems: "center",
                padding: "40px 0 48px",
                borderBottom: restantes.length ? "1px solid var(--line)" : "none",
              }}
            >
              <Link to={`/noticias/${destaque.slug}`}>
                <PH
                  label={destaque.titulo}
                  src={imagemDe({ imagem: destaque.imagem, titulo: destaque.slug })}
                  ratio="4/3"
                />
              </Link>
              <div>
                <div className="row gap-8" style={{ marginBottom: 14, flexWrap: "wrap" }}>
                  <span className="tag tag-red">{destaque.categoria_display}</span>
                  <span className="mono muted" style={{ fontSize: 12 }}>
                    {dataBR(destaque.publicada_em)}
                  </span>
                </div>
                <h2
                  className="display"
                  style={{ fontSize: "clamp(26px, 3vw, 40px)", margin: "0 0 16px", lineHeight: 1.15 }}
                >
                  <Link to={`/noticias/${destaque.slug}`}>{destaque.titulo}</Link>
                </h2>
                <p
                  style={{
                    color: "var(--ink-2)",
                    fontSize: 16,
                    margin: 0,
                    lineHeight: 1.6,
                    maxWidth: 520,
                  }}
                >
                  {destaque.resumo}
                </p>
                <Link
                  to={`/noticias/${destaque.slug}`}
                  className="btn btn-secondary"
                  style={{ marginTop: 24 }}
                >
                  Ler matéria completa <Icon name="arrow" size={14} />
                </Link>
              </div>
            </article>
          )}

          {restantes.length > 0 && (
            <div className="g3" style={{ marginTop: 48, gap: 32 }}>
              {restantes.map((n) => (
                <article key={n.id}>
                  <Link to={`/noticias/${n.slug}`}>
                    <PH
                      label={n.titulo}
                      src={imagemDe({ imagem: n.imagem, titulo: n.slug })}
                      ratio="4/3"
                    />
                  </Link>
                  <div className="row gap-8" style={{ marginTop: 18, flexWrap: "wrap" }}>
                    <span className="tag">{n.categoria_display}</span>
                    <span className="mono muted" style={{ fontSize: 12 }}>
                      {dataBR(n.publicada_em)}
                    </span>
                  </div>
                  <h3
                    className="display"
                    style={{ fontSize: 21, margin: "10px 0 8px", lineHeight: 1.25 }}
                  >
                    <Link to={`/noticias/${n.slug}`}>{n.titulo}</Link>
                  </h3>
                  <p style={{ color: "var(--ink-3)", fontSize: 14, margin: 0, lineHeight: 1.55 }}>
                    {n.resumo}
                  </p>
                </article>
              ))}
            </div>
          )}

          {!categoria && IMPRENSA.length > 0 && (
            <div style={{ marginTop: semPublicacoes ? 8 : 72 }}>
              <span className="eyebrow">Na imprensa</span>
              <h2 className="display" style={{ fontSize: "clamp(24px, 2.6vw, 36px)", margin: "10px 0 8px" }}>
                O que saiu sobre a TPM e Nuala Costa
              </h2>
              <p style={{ color: "var(--ink-3)", fontSize: 14, margin: "0 0 24px", maxWidth: 620, lineHeight: 1.55 }}>
                Matérias de outros veículos, da mais recente para a mais antiga. Cada link abre a
                publicação original.
              </p>
              <ListaImprensa itens={IMPRENSA} />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
