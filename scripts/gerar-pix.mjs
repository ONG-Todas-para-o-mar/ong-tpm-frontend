// Gera o QR Code do PIX da TPM a partir de src/data/pix.js.
// Uso: npm run pix
import QRCode from "qrcode";
import { writeFile } from "node:fs/promises";
import { PIX_COPIA_E_COLA } from "../src/data/pix.js";

const svg = await QRCode.toString(PIX_COPIA_E_COLA, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 2,
  color: { dark: "#000000", light: "#ffffff" },
});

await writeFile("public/assets/pix-qr.svg", svg);
console.log("public/assets/pix-qr.svg");
console.log(PIX_COPIA_E_COLA);
