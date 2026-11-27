import SEO from "../../components/SEO.jsx";
import Icon from "../../components/Icon.jsx";
import GradeDeFotos from "../../components/Fotos.jsx";
import { FOTOS } from "../../data/fotos.js";
import { CONTATO, PARTICIPE } from "../../data/contato.js";

const externo = { target: "_blank", rel: "noreferrer noopener" };
const voluntariado = PARTICIPE.find((p) => p.id === "voluntariado");

export default function Gallery() {
  return (
    <div data-screen-label="Public — Galeria" className="fade-up">
      <SEO
        title="Galeria"
        description="Fotos das aulas de surf e dos encontros da TPM – Todas Para o Mar na Baía de Maracaípe."
      />
      <section style={{ padding: "64px 0 40px" }}>
        <div className="wrap">
          <span className="eyebrow">Galeria</span>
          <h1 className="display" style={{ fontSize: "clamp(36px, 5vw, 68px)", margin: "18px 0 16px", maxWidth: 860 }}>
            Galeria de fotos
          </h1>
          <p style={{ fontSize: 17, color: "var(--ink-2)", maxWidth: 620, margin: 0, lineHeight: 1.6 }}>
            Fotos das aulas de surf e das atividades da TPM na praia. Clique em uma foto para
            ampliar.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 0 72px" }}>
        <div className="wrap">
          <GradeDeFotos fotos={FOTOS} />
        </div>
      </section>

      <section style={{ padding: "0 0 96px" }}>
        <div className="wrap">
          <div className="faixa-convite">
            <div>
              <h2 className="display" style={{ fontSize: "clamp(24px, 2.6vw, 36px)", margin: "0 0 8px" }}>
                Quer participar?
              </h2>
              <p style={{ margin: 0, maxWidth: 520, lineHeight: 1.55 }}>
                A TPM recebe voluntárias e voluntários. Preencha o formulário e conte como você
                pode ajudar.
              </p>
            </div>
            <div className="row gap-12" style={{ flexWrap: "wrap" }}>
              <a href={voluntariado.url} {...externo} className="btn btn-claro">
                <Icon name="heart" size={15} /> {voluntariado.acao}
              </a>
              <a href={CONTATO.instagram.url} {...externo} className="btn btn-contorno-claro">
                <Icon name="instagram" size={15} /> Mais fotos no Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
