const FOTO = (n) => `/assets/photos/DSC_0${n}.webp`;

export const FOTO_SOBRE = FOTO("387");
export const FOTO_CAPA = FOTO("266");

// Legenda de cada foto (vira o texto alternativo e aparece na galeria).
const LEGENDAS = {
  266: "Roda de aquecimento na areia, com as pranchas no centro",
  267: "Roda de aquecimento na areia antes da aula",
  268: "Alongamento em roda antes de entrar no mar",
  269: "Crianças se alongando ao lado das pranchas",
  270: "Turma de braços para o alto antes de entrar no mar",
  271: "Aquecimento em grupo à beira-mar",
  272: "Aquecimento em grupo à beira-mar",
  273: "Exercício de equilíbrio na areia",
  274: "Crianças e adolescentes se aquecendo na areia",
  275: "A roda de aquecimento e as pranchas, vistas de cima",
  276: "Turma reunida na praia com as pranchas",
  277: "Turma reunida na praia com as pranchas",
  278: "Sorrisos na foto da turma",
  279: "A turma depois da aula",
  280: "Crianças, adolescentes e equipe juntos na areia",
  281: "Turma reunida na praia, de braços para o alto",
  282: "Turma reunida na praia com as pranchas",
  283: "Festa na hora da foto da turma",
  284: "Hora de pegar as pranchas",
  285: "Aluna com a prancha, olhando o mar",
  286: "Aluno surfando uma onda",
  287: "Menina correndo para o mar com a prancha",
  387: "Instrutora ajudando uma criança na prancha",
  389: "Criança sorrindo ao lado da instrutora, na beira do mar",
  391: "Meninos jogando bola na beira do mar",
};

// Ordem em que as fotos aparecem na página Galeria.
const ORDEM_GALERIA = [
  "281", "387", "286", "270", "389", "278", "287", "275", "285", "269",
  "280", "391", "273", "284", "266", "274", "279", "271", "283", "268",
  "276", "272", "282", "267", "277",
];

export const FOTOS = ORDEM_GALERIA.map((n) => ({
  id: n,
  src: FOTO(n),
  legenda: LEGENDAS[n],
}));

export const fotoDe = (n) => FOTOS.find((f) => f.id === String(n));

const GALERIA = [
  "266", "267", "268", "269", "270", "271", "272", "273", "274", "275",
  "276", "277", "278", "279", "280", "281", "282", "283", "284", "285",
  "286", "287", "387", "389", "391",
].map(FOTO);

export const FOTO_POR_PROJETO = {
  "Surf na Baía": FOTO("266"),
  "Mulheres do Mar": FOTO("270"),
  "Onda Antirracista": FOTO("274"),
  "Mães da Maré": FOTO("278"),
  "Pequenas Surfistas": FOTO("282"),
  "Bem-Viver Costeiro": FOTO("286"),
};

function indiceEstavel(chave) {
  const texto = String(chave || "");
  let hash = 0;
  for (let i = 0; i < texto.length; i += 1) {
    hash = (hash * 31 + texto.charCodeAt(i)) % 100000;
  }
  return hash % GALERIA.length;
}

export function imagemDe({ imagem, titulo }) {
  if (imagem) return imagem;
  if (FOTO_POR_PROJETO[titulo]) return FOTO_POR_PROJETO[titulo];
  return GALERIA[indiceEstavel(titulo)];
}

export const REGIAO_PADRAO = "Ipojuca · PE";
