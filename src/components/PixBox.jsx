import { useState } from "react";
import Icon from "./Icon.jsx";
import { PIX, PIX_COPIA_E_COLA } from "../data/pix.js";

async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Navegadores sem a API de área de transferência (ou fora de HTTPS).
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(campo);
    return ok;
  }
}

// Bloco com o QR Code e os dados do PIX da ONG. `detalhado` mostra também os
// dados bancários, para quem prefere transferência.
export default function PixBox({ detalhado = false }) {
  const [copiado, setCopiado] = useState(null);

  const aoCopiar = async (qual, texto) => {
    if (await copiar(texto)) {
      setCopiado(qual);
      window.setTimeout(() => setCopiado((atual) => (atual === qual ? null : atual)), 2500);
    }
  };

  return (
    <div className="pix-box">
      <div className="pix-qr">
        <img
          src="/assets/pix-qr.svg"
          alt="QR Code do PIX da TPM – Todas Para o Mar"
          width="220"
          height="220"
        />
        <span>Aponte a câmera do app do seu banco</span>
      </div>

      <div className="pix-dados">
        <span className="eyebrow">Chave PIX · {PIX.tipoChave}</span>
        <div className="pix-chave">{PIX.chaveFormatada}</div>
        <p className="pix-titular">{PIX.titular}</p>

        <div className="row gap-8" style={{ flexWrap: "wrap", marginTop: 18 }}>
          <button className="btn btn-primary" onClick={() => aoCopiar("chave", PIX.chave)}>
            <Icon name={copiado === "chave" ? "check" : "pix"} size={15} />
            {copiado === "chave" ? "Chave copiada" : "Copiar chave"}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => aoCopiar("codigo", PIX_COPIA_E_COLA)}
          >
            {copiado === "codigo" && <Icon name="check" size={15} />}
            {copiado === "codigo" ? "Código copiado" : "PIX copia e cola"}
          </button>
        </div>
        <span className="pix-aviso" role="status" aria-live="polite">
          {copiado ? "Copiado. Agora é só colar no app do seu banco." : ""}
        </span>

        {detalhado && (
          <dl className="pix-conta">
            <div>
              <dt>Banco</dt>
              <dd>{PIX.banco}</dd>
            </div>
            <div>
              <dt>Agência</dt>
              <dd>{PIX.agencia}</dd>
            </div>
            <div>
              <dt>Conta corrente</dt>
              <dd>{PIX.conta}</dd>
            </div>
            <div>
              <dt>CNPJ</dt>
              <dd>{PIX.chaveFormatada}</dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}
