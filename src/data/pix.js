// Dados para colaborar com a TPM por PIX, passados pela diretoria da ONG.
// Mudou a chave ou a conta? Altere aqui e rode `npm run pix` para refazer o
// QR Code (public/assets/pix-qr.svg), que é gerado a partir destes mesmos dados.
export const PIX = {
  chave: "47303293000140",
  chaveFormatada: "47.303.293/0001-40",
  tipoChave: "CNPJ",
  // Nome e cidade vão dentro do QR Code: até 25 e 15 letras, sem acento.
  recebedor: "ASSOCIACAO MULHERES TPM",
  cidade: "IPOJUCA",
  titular: "Associação de Mulheres TPM – Todas Para o Mar",
  banco: "403 – Cora SCD",
  agencia: "0001",
  conta: "2840578-8",
};

const campo = (id, valor) => id + String(valor.length).padStart(2, "0") + valor;

// CRC16-CCITT (polinômio 0x1021, início 0xFFFF), exigido pelo padrão do BR Code.
function crc16(texto) {
  let crc = 0xffff;
  for (let i = 0; i < texto.length; i += 1) {
    crc ^= texto.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b += 1) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

// "PIX copia e cola" estático, sem valor fixo: quem doa escolhe quanto enviar.
export function pixCopiaECola({ chave, recebedor, cidade } = PIX) {
  const semCrc =
    campo("00", "01") +
    campo("26", campo("00", "br.gov.bcb.pix") + campo("01", chave)) +
    campo("52", "0000") +
    campo("53", "986") +
    campo("58", "BR") +
    campo("59", recebedor) +
    campo("60", cidade) +
    campo("62", campo("05", "***")) +
    "6304";
  return semCrc + crc16(semCrc);
}

export const PIX_COPIA_E_COLA = pixCopiaECola();
