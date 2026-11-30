(function(){
"use strict";
/* =====================================================================
   CONFIGURAÇÃO DA MARCA  (troque aqui: nome, links, vídeo)
   ===================================================================== */
const BRAND = {
  nome: "PC Certo",
  persona: "o Montador",            // aparece em "Deixa o Montador decidir"
  slogan: "preços de exemplo dos últimos 30 dias",
  videoId: "",                      // ID de um vídeo do YouTube (opcional). Vazio = mostra o "como funciona" em texto
  videoStart: 0,
  whatsapp: "",                     // link do grupo de ofertas
  telegram: "",                     // link do canal de ofertas
  radar: "",                        // link de um site de histórico de preços
  consultoria: "",                  // link da consultoria pessoal
  siteOfertas: "seusite.com.br/ofertas"
};

/* =====================================================================
   CATÁLOGO DE EXEMPLO
   Cada peça: n (nome), p (preço atual), a (atributos), url (link da oferta, opcional).
   As estatísticas do mês (menor preço, faixa normal, nº de ofertas) são geradas
   aqui só para a demonstração. Em produção, troque este bloco pela sua fonte de preços
   (um JSON com a mesma forma: ver função mk()).
   ===================================================================== */
const HOJE = new Date();
const iso = (off) => {
  const d = new Date(HOJE.getTime() - off * 864e5);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
const hsh = (s) => {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const LOJAS = ["Loja A", "Loja B", "Loja C", "Loja D"];
function mk(n, p, a, o) {
  const h = hsh(n),
    mode = h % 4;
  const f = [
    [0.985, 1.03, 1.1],
    [0.93, 1.04, 1.12],
    [0.92, 0.97, 1.06],
    [0.9, 0.88, 0.96],
  ][mode];
  return Object.assign(
    {
      n,
      p,
      a: a || {},
      lo: Math.round(p * f[0]),
      p25: Math.round(p * f[1]),
      p75: Math.round(p * f[2]),
      med: Math.round(p * (f[1] + f[2]) * 0.5),
      np: 6 + (h % 44),
      d: iso(h % 5),
      loja: LOJAS[h % LOJAS.length],
      url: "",
      cup: "",
      rid: slug(n),
    },
    o || {}
  );
}
const CAT = { cpu: [], gpu: [], mobo: [], ram: [], ssd: [], psu: [], cooler: [], case: [], mon: [], kb: [], mouse: [], head: [] };
const add = (c, list) => list.forEach((x) => CAT[c].push(mk(x[0], x[1], x[2], x[3])));

add("cpu", [
  ["Ryzen 5 5500", 560], ["Ryzen 5 5600", 690], ["Ryzen 7 5700X", 830], ["Ryzen 7 5800X3D", 1490],
  ["Ryzen 5 7500F", 820], ["Ryzen 5 7600", 990], ["Ryzen 5 9600X", 1290], ["Ryzen 7 7700", 1390],
  ["Ryzen 7 9700X", 1690], ["Ryzen 7 7800X3D", 2390], ["Ryzen 7 9800X3D", 2990],
  ["Ryzen 9 7900", 1990], ["Ryzen 9 9900X", 2290],
  ["Ryzen 5 8500G", 950], ["Ryzen 5 8600G", 1150], ["Ryzen 7 8700G", 1550],
]);
add("gpu", [
  ["RX 9050", 1640], ["RX 7600", 1670], ["RTX 5050", 1650], ["RTX 5060", 2440], ["RX 9060 XT 8GB", 2600],
  ["RTX 5060 Ti 8GB", 2900], ["RX 9060 XT 16GB", 3050], ["RTX 5060 Ti 16GB", 3500], ["RX 9070 GRE", 4300],
  ["RTX 5070", 4700], ["RX 9070", 4900], ["RX 9070 XT", 5600], ["RTX 5070 Ti", 7000], ["RTX 5080", 10500],
]);
add("mobo", [
  ["MSI PRO A520M-A", 290, { pl: "AM4", chip: "A520", size: "mATX", ddr: 4, wifi: 0, entry: 1 }],
  ["Gigabyte B550M DS3H", 540, { pl: "AM4", chip: "B550", size: "mATX", ddr: 4, wifi: 0 }],
  ["ASUS TUF Gaming B550M-Plus WiFi II", 880, { pl: "AM4", chip: "B550", size: "mATX", ddr: 4, wifi: 1, tier: 2 }],
  ["ASRock B650M-HDV/M.2", 560, { pl: "AM5", chip: "B650", size: "mATX", ddr: 5, wifi: 0, entry: 1 }],
  ["MSI PRO B650M-P", 590, { pl: "AM5", chip: "B650", size: "mATX", ddr: 5, wifi: 0 }],
  ["Gigabyte B650M WiFi", 612, { pl: "AM5", chip: "B650", size: "mATX", ddr: 5, wifi: 1 }],
  ["ASUS TUF Gaming B650M-Plus WiFi", 880, { pl: "AM5", chip: "B650", size: "mATX", ddr: 5, wifi: 1, tier: 2 }],
  ["Gigabyte B850M Aorus Elite WiFi", 1190, { pl: "AM5", chip: "B850", size: "mATX", ddr: 5, wifi: 1, tier: 2 }],
  ["ASUS TUF Gaming B850-Plus WiFi", 1480, { pl: "AM5", chip: "B850", size: "ATX", ddr: 5, wifi: 1, tier: 3 }],
]);
add("ram", [
  ["Kingston Fury Beast DDR4 2x8GB 3200MHz", 290, { ddr: 4, cap: 16, mhz: 3200 }],
  ["Corsair Vengeance LPX DDR4 2x8GB 3200MHz", 320, { ddr: 4, cap: 16, mhz: 3200 }],
  ["Kingston Fury Beast DDR4 2x16GB 3200MHz", 560, { ddr: 4, cap: 32, mhz: 3200 }],
  ["Corsair Vengeance LPX DDR4 2x16GB 3200MHz", 600, { ddr: 4, cap: 32, mhz: 3200 }],
  ["Crucial DDR5 2x8GB 5600MHz", 1598, { ddr: 5, cap: 16, mhz: 5600 }],
  ["Kingston Fury Beast DDR5 2x8GB 5600MHz", 1650, { ddr: 5, cap: 16, mhz: 5600 }],
  ["Kingston Fury Beast DDR5 2x16GB 6000MHz", 2990, { ddr: 5, cap: 32, mhz: 6000 }],
  ["Corsair Vengeance DDR5 2x16GB 6000MHz", 3190, { ddr: 5, cap: 32, mhz: 6000 }],
]);
add("ssd", [
  ["CUSU CV3500Q 500GB NVMe", 300, { cap: 500, gen: 3 }],
  ["Kingston NV3 500GB NVMe", 360, { cap: 500, gen: 3 }],
  ["Kingston NV3 1TB NVMe", 560, { cap: 1000, gen: 3 }],
  ["Crucial P3 1TB NVMe", 590, { cap: 1000, gen: 3 }],
  ["WD Black SN770 1TB NVMe Gen4", 690, { cap: 1000, gen: 4 }],
  ["XPG Gammix S70 Lite 1TB Gen4", 720, { cap: 1000, gen: 4 }],
  ["Crucial P3 Plus 2TB NVMe Gen4", 1250, { cap: 2000, gen: 4 }],
  ["WD Black SN850X 2TB NVMe Gen4", 1450, { cap: 2000, gen: 4 }],
]);
add("psu", [
  ["MSI MAG A550BN 550W Bronze", 290, { w: 550, cert: "Bronze" }],
  ["Cooler Master MWE 650W Bronze", 360, { w: 650, cert: "Bronze" }],
  ["MSI MAG A650BN 650W Bronze", 380, { w: 650, cert: "Bronze" }],
  ["Corsair CX650 650W Bronze", 420, { w: 650, cert: "Bronze" }],
  ["Cooler Master MWE Gold 750W", 520, { w: 750, cert: "Gold" }],
  ["XPG Kyber 850W Gold", 391, { w: 850, cert: "Gold" }],
  ["Corsair RM850e 850W Gold", 720, { w: 850, cert: "Gold", mod: 1 }],
  ["MSI MAG A1000G 1000W Gold", 980, { w: 1000, cert: "Gold", mod: 1 }],
]);
add("cooler", [
  ["Redragon AK400", 126, { tipo: "air", h: 155 }],
  ["DeepCool AK400", 140, { tipo: "air", h: 155 }],
  ["Cooler Master Hyper 212 Black", 190, { tipo: "air", h: 159 }],
  ["DeepCool AK620", 260, { tipo: "air", h: 160 }],
  ["Redragon Ymir 240", 300, { tipo: "water", rad: 240 }],
  ["MSI MAG CoreLiquid A12 360", 480, { tipo: "water", rad: 360 }],
  ["DeepCool LS720 360", 540, { tipo: "water", rad: 360 }],
  ["Arctic Liquid Freezer III 360", 620, { tipo: "water", rad: 360 }],
]);
add("case", [
  ["G-Storm Raider", 210, { tam: "Mini Tower", mobo: ["mATX", "ITX"], rad: 240, ar: 155, gpu: 300, tier: 1 }],
  ["Mancer CV450", 240, { tam: "Mini Tower", mobo: ["mATX", "ITX"], rad: 240, ar: 155, gpu: 300, tier: 1 }],
  ["Kalkan Asgard", 293, { tam: "Mid Tower", mobo: ["ATX", "mATX", "ITX"], rad: 360, ar: 160, gpu: 330, tier: 3 }],
  ["Mancer CV700L", 320, { tam: "Mid Tower", mobo: ["ATX", "mATX", "ITX"], rad: 360, ar: 160, gpu: 330, tier: 3 }],
  ["Montech Air 903 Max", 420, { tam: "Mid Tower", mobo: ["ATX", "mATX", "ITX"], rad: 360, ar: 165, gpu: 400, tier: 3 }],
  ["Lian Li Lancool 216", 780, { tam: "Mid Tower", mobo: ["ATX", "mATX", "ITX"], rad: 360, ar: 180, gpu: 392, tier: 4 }],
  ["Lian Li O11 Dynamic EVO", 1190, { tam: "Mid Tower", mobo: ["E-ATX", "ATX", "mATX", "ITX"], rad: 360, ar: 167, gpu: 426, tier: 4 }],
]);
add("mon", [
  ['LG 24MS500 24" Full HD 75Hz IPS', 520, { res: "fhd", hz: 75, size: 24, panel: "IPS" }],
  ['AOC Hero 24G2SP 24" Full HD 165Hz IPS', 720, { res: "fhd", hz: 165, size: 24, panel: "IPS" }],
  ['Gigabyte GS25F2 25" Full HD 200Hz', 800, { res: "fhd", hz: 200, size: 25, panel: "IPS" }],
  ['Acer Nitro KG272 27" Full HD 180Hz', 850, { res: "fhd", hz: 180, size: 27, panel: "VA" }],
  ['LG 27GS60F 27" Full HD 180Hz IPS', 880, { res: "fhd", hz: 180, size: 27, panel: "IPS" }],
  ['AOC Q27G2S 27" QHD 165Hz IPS', 1250, { res: "qhd", hz: 165, size: 27, panel: "IPS" }],
  ['Gigabyte GS27Q 27" QHD 180Hz', 1380, { res: "qhd", hz: 180, size: 27, panel: "IPS" }],
  ['LG 27GS75Q 27" QHD 200Hz IPS', 1650, { res: "qhd", hz: 200, size: 27, panel: "IPS" }],
  ['AOC Q32G3S 32" QHD 165Hz', 1550, { res: "qhd", hz: 165, size: 32, panel: "IPS" }],
  ['LG 27UP550 27" 4K 60Hz IPS', 1900, { res: "uhd", hz: 60, size: 27, panel: "IPS" }],
  ['Gigabyte M27U 27" 4K 160Hz', 3100, { res: "uhd", hz: 160, size: 27, panel: "IPS" }],
  ['AOC U32G3X 32" 4K 144Hz', 3300, { res: "uhd", hz: 144, size: 32, panel: "IPS" }],
]);
add("kb", [
  ["Redragon Kumara K552", 170, { sf: 0 }],
  ["Redragon Dark Avenger K568", 190, { sf: 0 }],
  ["Redragon Fizz K617 60%", 150, { sf: 0 }],
  ["Logitech G413 SE", 290, { sf: 0 }],
]);
add("mouse", [
  ["Redragon Cobra M711", 90, { sf: 0 }],
  ["Logitech G203", 120, { sf: 0 }],
  ["Razer DeathAdder Essential", 140, { sf: 0 }],
  ["Redragon M711-PRO sem fio", 170, { sf: 1 }],
  ["Logitech G305 Lightspeed sem fio", 190, { sf: 1 }],
  ["Razer Viper V3 HyperSpeed sem fio", 380, { sf: 1 }],
]);
add("head", [
  ["Redragon Zeus Lite", 160, { sf: 0 }],
  ["HyperX Cloud Stinger 2", 240, { sf: 0 }],
  ["Logitech G435 Lightspeed sem fio", 280, { sf: 1 }],
  ["HyperX Cloud Stinger 2 Wireless sem fio", 330, { sf: 1 }],
]);
const DATA = { gen: iso(0), parts: CAT };

/* =====================================================================
   MOTOR DE RECOMENDAÇÃO
   ===================================================================== */
const P = DATA.parts;

/* desempenho relativo em jogos (g), núcleos (c), 3D V-Cache (x3d), vídeo integrado básico (igb), APU (apu) com força gráfica (ig) */
const CPU = {
  "Ryzen 5 5500": { pl: "AM4", g: 70, c: 6, d: "6 núcleos e 12 threads, o mais barato que ainda segura uma placa de vídeo de entrada" },
  "Ryzen 5 5600": { pl: "AM4", g: 80, c: 6, d: "6 núcleos e 12 threads, com PCIe 4.0 e mais cache que o 5500" },
  "Ryzen 7 5700X": { pl: "AM4", g: 85, c: 8, d: "8 núcleos e 16 threads: boa base pra jogo e multitarefa, e envelhece bem" },
  "Ryzen 7 5800X3D": { pl: "AM4", g: 108, c: 8, x3d: 1, d: "8 núcleos com 3D V-Cache, o melhor processador de jogo do AM4" },
  "Ryzen 5 7500F": { pl: "AM5", g: 100, c: 6, d: "6 núcleos Zen 4 no AM5, a porta de entrada da plataforma nova" },
  "Ryzen 5 7600": { igb: 1, ig: 8, pl: "AM5", g: 100, c: 6, d: "6 núcleos Zen 4 no AM5, com vídeo integrado pra emergência" },
  "Ryzen 5 9600X": { igb: 1, ig: 8, pl: "AM5", g: 110, c: 6, d: "6 núcleos Zen 5, muito forte por núcleo" },
  "Ryzen 7 7700": { igb: 1, ig: 8, pl: "AM5", g: 108, c: 8, d: "8 núcleos e 16 threads no AM5: joga bem, trabalha bem e aguenta upgrade de placa de vídeo" },
  "Ryzen 7 9700X": { igb: 1, ig: 8, pl: "AM5", g: 115, c: 8, d: "8 núcleos Zen 5, excelente pra jogo e trabalho" },
  "Ryzen 7 7800X3D": { igb: 1, ig: 8, pl: "AM5", g: 135, c: 8, x3d: 1, d: "8 núcleos com 3D V-Cache, referência em FPS" },
  "Ryzen 7 9800X3D": { igb: 1, ig: 8, pl: "AM5", g: 150, c: 8, x3d: 1, d: "o processador de jogo mais forte da lista" },
  "Ryzen 9 7900": { igb: 1, ig: 8, pl: "AM5", g: 110, c: 12, d: "12 núcleos pra quem edita, renderiza e joga" },
  "Ryzen 9 9900X": { igb: 1, ig: 8, pl: "AM5", g: 118, c: 12, d: "12 núcleos Zen 5, muito forte em edição e 3D" },
  "Ryzen 5 8500G": { pl: "AM5", g: 78, c: 6, apu: "Radeon 740M", ig: 28, d: "6 núcleos com vídeo integrado (Radeon 740M): dá pra jogar leve sem placa de vídeo" },
  "Ryzen 5 8600G": { pl: "AM5", g: 85, c: 6, apu: "Radeon 760M", ig: 40, d: "6 núcleos com o vídeo integrado mais equilibrado da linha (Radeon 760M)" },
  "Ryzen 7 8700G": { pl: "AM5", g: 92, c: 8, apu: "Radeon 780M", ig: 50, d: "8 núcleos com Radeon 780M integrada, a APU mais forte da lista" },
};
/* i = desempenho 1080p, q = 1440p (RX 7600 em 1080p = 100); v = VRAM; w = fonte mínima; ln = linhas PCIe; tdp em watts */
const GPU = {
  "RX 9050": { i: 90, q: 71, v: 8, w: 650, ln: 0, tdp: 0, inc: 1 },
  "RX 7600": { i: 100, q: 79, v: 8, w: 650, ln: 8, tdp: 165, mem: "GDDR6 128-bit", pcie: "PCIe 4.0" },
  "RTX 5050": { i: 99, q: 79, v: 8, w: 550, ln: 8, tdp: 130, mem: "GDDR6 128-bit", pcie: "PCIe 5.0" },
  "RTX 5060": { i: 127, q: 104, v: 8, w: 550, ln: 8, tdp: 145, mem: "GDDR7 128-bit", pcie: "PCIe 5.0" },
  "RX 9060 XT 8GB": { i: 133, q: 109, v: 8, w: 650, ln: 16, tdp: 160, mem: "GDDR6 128-bit", pcie: "PCIe 5.0" },
  "RTX 5060 Ti 8GB": { i: 144, q: 120, v: 8, w: 650, ln: 8, tdp: 180, mem: "GDDR7 128-bit", pcie: "PCIe 5.0" },
  "RX 9060 XT 16GB": { i: 141, q: 117, v: 16, w: 650, ln: 16, tdp: 160, mem: "GDDR6 128-bit", pcie: "PCIe 5.0" },
  "RTX 5060 Ti 16GB": { i: 150, q: 128, v: 16, w: 650, ln: 8, tdp: 180, mem: "GDDR7 128-bit", pcie: "PCIe 5.0" },
  "RX 9070 GRE": { i: 173, q: 151, v: 12, w: 750, ln: 16, tdp: 220, mem: "GDDR6 192-bit", pcie: "PCIe 5.0" },
  "RTX 5070": { i: 190, q: 168, v: 12, w: 750, ln: 16, tdp: 250, mem: "GDDR7 192-bit", pcie: "PCIe 5.0" },
  "RX 9070": { i: 201, q: 181, v: 16, w: 750, ln: 16, tdp: 220, mem: "GDDR6 256-bit", pcie: "PCIe 5.0" },
  "RX 9070 XT": { i: 224, q: 203, v: 16, w: 850, ln: 16, tdp: 304, mem: "GDDR6 256-bit", pcie: "PCIe 5.0" },
  "RTX 5070 Ti": { i: 222, q: 203, v: 16, w: 850, ln: 16, tdp: 300, mem: "GDDR7 256-bit", pcie: "PCIe 5.0" },
  "RTX 5080": { i: 239, q: 224, v: 16, w: 850, ln: 16, tdp: 360, mem: "GDDR7 256-bit", pcie: "PCIe 5.0" },
};
Object.values(GPU).forEach((g) => (g.x8 = g.ln === 8 ? 1 : 0));

const GPU_PESO = 0.45; // quanto o desempenho bruto da placa de vídeo pesa na nota
const OCTA_ORC = 9000; // a partir daqui só entram processadores de 8+ núcleos
const QUENTE = /X3D|9900X|7900|7700X/; // processadores que pedem water cooler 360
const CPU_JOGO = {
  mix: /^Ryzen (5 5500|5 5600|7 5700X|7 5800X3D|5 7500F|5 7600|7 7700|7 9700X)$/,
  aaa: /^Ryzen (5 5500|5 5600|7 5700X|7 5800X3D|5 7500F|5 7600|7 7700|7 9700X)$/,
  fps: /^Ryzen (5 5500|5 5600|7 5700X|7 5800X3D|5 7500F|5 7600|7 7700|7 9700X|7 7800X3D|7 9800X3D)$/,
};

/* ---------- utilidades ---------- */
const by = (c, f) => (P[c] || []).filter(f);
const idade = (it) => (it && it.d ? Math.max(0, Math.round((Date.parse(DATA.gen) - Date.parse(it.d)) / 864e5)) : 0);
// oferta velha "custa" ~1% a mais por dia depois de 2 dias: dou preferência às recentes
const efetivo = (it) => it.p * (1 + 0.01 * Math.max(0, idade(it) - 2));
const cheapest = (L) => L.slice().sort((a, b) => efetivo(a) - efetivo(b))[0];
const parcPct = (s) => (s.pag === "cartao" ? 100 : s.pag === "misto" ? s.parc || 0 : 0);
const fator = (s) => 1 - (0.08 * parcPct(s)) / 100; // ~8% a mais, em média, no que for parcelado
const faixaDe = (L, k1, k2) => [Math.min(...L.map((x) => x[k1])), Math.max(...L.map((x) => x[k2]))];

/* ---------- seletores de peças ---------- */
function pickRam(ddr, total) {
  const L = by("ram", (x) => x.a.ddr === ddr && x.a.cap === total);
  const it = cheapest(L);
  return it ? { it, preco: it.p, fx: faixaDe(L, "p25", "p75") } : null;
}
function pickMobo(pl, s, cpu, ctx, wifi) {
  let L = by("mobo", (x) => x.a.pl === pl && (!wifi || x.a.wifi));
  const C = CPU[cpu];
  if (pl === "AM4") {
    const chip = ctx.orc < 4500 && !C.x3d && C.c <= 6 ? /A520|B550/ : /B550/;
    L = L.filter((x) => chip.test(x.a.chip));
    if (C.x3d || ctx.orc >= 8000) {
      const T = L.filter((x) => (x.a.tier || 0) >= 2);
      if (T.length) L = T;
    }
  } else {
    // processador forte (8 núcleos ou X3D) não vai em placa de entrada
    if (C.c >= 8 || C.x3d) {
      const F = L.filter((x) => !x.a.entry);
      if (F.length) L = F;
    }
    if (ctx.orc >= 10000) {
      const T = L.filter((x) => (x.a.tier || 0) >= 2);
      if (T.length) L = T;
    }
  }
  const it = cheapest(L);
  if (!it) return null;
  const cls = by("mobo", (x) => x.a.pl === pl && x.a.chip === it.a.chip);
  return { it, preco: it.p, fx: faixaDe(cls, "p25", "p75") };
}
function pickSsd(kind) {
  const cap = kind === "500" ? 500 : kind === "2t" ? 2000 : 1000;
  const g4 = kind === "1t4";
  const L = by("ssd", (x) => x.a.cap === cap && (g4 ? x.a.gen === 4 : true));
  const it = cheapest(L);
  return it ? { it, preco: it.p, fx: faixaDe(L, "p25", "p75"), kind } : null;
}
function pickPsu(w, gold) {
  let L = by("psu", (x) => x.a.w >= w && (!gold || x.a.cert === "Gold"));
  if (!L.length) L = by("psu", (x) => x.a.w >= w);
  const it = cheapest(L);
  return it ? { it, preco: it.p, fx: faixaDe(L, "p25", "p75"), w, gold } : null;
}
function pickCooler(wc, premium) {
  let L = wc
    ? by("cooler", (x) => x.a.tipo === "water" && x.a.rad === 360 && (!premium || /Arctic|DeepCool LS/.test(x.n)))
    : by("cooler", (x) => x.a.tipo === "air" && x.a.h <= 160);
  if (wc && premium && !L.length) return pickCooler(true, false);
  let it = cheapest(L);
  if (!it) return null;
  if (!wc) {
    const ak = L.find((x) => /AK400/.test(x.n));
    if (ak && ak.p <= it.p + 30) it = ak;
  }
  return { it, preco: it.p, fx: faixaDe(L, "p25", "p75"), wc };
}
const moboTam = (it) => it.a.size || "mATX";
function caseTier(orc) {
  return orc >= 12000 ? 4 : orc >= 7000 ? 3 : orc >= 5500 ? 2 : 1;
}
function pickCase(aq, wc, premium, need) {
  const ok = (x) => {
    const c = x.a;
    return c.mobo.includes(need.mobo) && (!need.rad || c.rad >= need.rad) && c.gpu >= need.gpuMm && c.tier >= need.tier && c.ar >= 155;
  };
  let L = by("case", ok);
  if (aq && !premium) {
    const A = L.filter((x) => x.a.tier >= 3);
    if (A.length) L = A;
  }
  if (premium) {
    const T = L.filter((x) => x.a.tier >= 4);
    if (T.length) L = T;
  }
  const it = premium ? L.slice().sort((a, b) => b.p - a.p)[0] : cheapest(L);
  return it ? { it, preco: it.p, fx: [it.p25, it.p75], spec: it.a } : null;
}
const tamOk = (x, t) => (t === "24" ? x.a.size >= 23 && x.a.size <= 25 : t === "27" ? x.a.size === 27 : t === "32" ? x.a.size >= 31 : true);
function pickMon(res, plus, hz, pan, tam, jogo, orc) {
  const hzOk = (x) =>
    hz === "60" ? x.a.hz <= 100 : hz === "144" ? x.a.hz >= 144 && x.a.hz < 200 : hz === "200" ? x.a.hz >= 200 : res === "uhd" || x.a.hz >= 144;
  const ord = !tam || tam === "auto" ? (jogo === "fps" ? ["24", "27"] : orc >= 8000 ? ["32", "27"] : ["27", "32"]) : [tam];
  const base = (x, t) => x.a.res === res && tamOk(x, t);
  const panOk = (x) => !pan || pan === "auto" || x.a.panel === pan;
  let L = [],
    relax = "";
  for (const t of ord) {
    L = by("mon", (x) => base(x, t) && hzOk(x) && panOk(x));
    if (L.length) break;
  }
  if (!L.length && pan && pan !== "auto") {
    for (const t of ord) {
      L = by("mon", (x) => base(x, t) && hzOk(x));
      if (L.length) break;
    }
    relax = "painel";
  }
  if (!L.length) {
    for (const t of ord) {
      L = by("mon", (x) => base(x, t));
      if (L.length) break;
    }
    relax = "taxa";
  }
  if (!L.length) {
    L = by("mon", (x) => x.a.res === res);
    relax = "tamanho";
  }
  if (plus && (!hz || hz === "auto")) {
    const T = L.filter((x) => x.a.hz >= 200 || res === "uhd");
    if (T.length) L = T;
  }
  const it = cheapest(L);
  return it ? { it, preco: it.p, fx: [it.p25, it.p75], res, relax } : null;
}
// teclado mecânico com fio (R$ 90–210); mouse sem fio sempre que couber; headset sem fio (até ~R$ 270) se couber
function pickPer(cat, plus) {
  let L;
  if (cat === "kb") L = by(cat, (x) => x.p >= 90 && x.p <= 210);
  else if (cat === "mouse") L = by(cat, (x) => (plus ? x.a.sf && x.p <= 220 : true));
  else L = by(cat, (x) => (plus ? x.a.sf && x.p <= 270 : !x.a.sf));
  const it = cheapest(L);
  return it ? { it, preco: it.p, fx: [it.p25, it.p75], semfio: !!it.a.sf } : null;
}

/* ---------- vídeo integrado / upgrade futuro ---------- */
const itipo = (s) => (s.itipo && s.itipo !== "auto" ? s.itipo : "apu");
function futGpu(s) {
  const gf = +s.gfut || 0;
  if (!gf) return null;
  let best = null;
  for (const n in GPU) {
    const g = GPU[n],
      it = (P.gpu || []).find((x) => x.n === n);
    if (!it || it.p > gf) continue;
    if ((s.mon === "qhd" || s.mon === "uhd") && g.v <= 8) continue;
    const v = s.mon === "qhd" ? g.q || g.i * 0.8 : g.i;
    if (!best || v > best.v || (v === best.v && it.p < best.it.p)) best = { n, g, it, v };
  }
  return best;
}

/* ---------- nota de cada combinação ---------- */
function score(cpu, gpu, s, ram, ssd) {
  const c = CPU[cpu],
    g = gpu === "iGPU" ? { i: c.ig, v: 0, w: 500 } : GPU[gpu];
  if (gpu === "iGPU" && s.gmodo === "igpu") {
    const f = futGpu(s),
      need = f ? 0.3 * f.g.i + 52 : 115;
    let base =
      itipo(s) === "cpu"
        ? Math.min(c.g, need + 12) * 2 + 0.03 * c.g + (c.c >= 8 ? 4 : 0) + (s.jogo === "fps" && c.x3d ? 6 : 0)
        : Math.min(c.ig, 40) * 2 + c.g * 0.6 + (cpu === "Ryzen 5 8600G" ? 3 : 0);
    if (itipo(s) === "cpu" && s.jogo !== "fps") {
      if (c.x3d) base -= 10;
      if (cpu === "Ryzen 7 9700X") base += 6;
      else if (cpu === "Ryzen 7 7700") base += 3;
      if (c.c < 8) base -= 6;
    }
    return base + (ram === 32 ? (s.orc >= 7500 ? 6 : 3) : 0) + (ssd === "1t" || ssd === "1t4" ? 4 : ssd === "2t" ? 5.5 : 0);
  }
  let gi = g.i;
  if (s.mon === "qhd") gi = (g.q || g.i * 0.8) * 0.9;
  if (s.mon === "uhd") {
    gi *= 0.46;
    if (g.v <= 8) gi *= 0.7;
    else if (g.v <= 12) gi *= 0.9;
  }
  let mult = { fps: 1.25, aaa: 1.9, mix: 1.55 }[s.jogo] || 1.55;
  if (s.mon === "qhd") mult *= 1.3;
  if (s.mon === "uhd") mult *= 1.75;
  if (s.mon === "fhd60" || s.hz60) mult *= 1.4;
  const cg = s.jogo === "mix" && c.pl === "AM5" && c.x3d ? Math.min(c.g, 115) : c.g; // jogador casual não aproveita o 3D V-Cache
  let sc = Math.min(gi, cg * mult) + 0.12 * Math.max(gi, cg * mult);
  if (gpu !== "iGPU") sc += GPU_PESO * (s.mon === "qhd" || s.mon === "uhd" ? g.q || g.i * 0.8 : g.i);
  if (c.c >= 8) sc += 3;
  if (s.jogo === "fps" && c.x3d) sc += 6;
  if (s.jogo === "mix" && c.pl === "AM5") {
    if (c.x3d) sc -= 8;
    if (cpu === "Ryzen 7 9700X") sc += 4;
    else if (cpu === "Ryzen 7 7700") sc += 2;
  }
  if (ram === 32) sc += s.mon === "uhd" ? 4.5 : 2.5;
  if (ssd === "1t" || ssd === "1t4") sc += 8;
  if (ssd === "2t") sc += 9.5;
  if (ssd === "1t4") sc += 0.5;
  if (s.plat === "auto" && c.pl === "AM5") sc += 2; // empate técnico: AM5 vence pela vida útil
  // o processador não pode segurar demais a placa de vídeo
  if (gpu !== "iGPU") {
    const thr = Math.min(108, 0.3 * g.i * (s.mon === "qhd" ? 0.8 : s.mon === "uhd" ? 0.6 : 1) + 40);
    const thrC = s.jogo === "mix" || s.jogo === "aaa" ? Math.min(thr, 85) : thr;
    if (c.g < thrC) sc -= (thrC - c.g) * 3;
  }
  return sc;
}

/* ---------- busca da melhor combinação dentro do orçamento ---------- */
function monta(s) {
  const teto = s.orc * fator(s);
  const plats = s.plat === "am4" ? ["AM4"] : s.plat === "am5" ? ["AM5"] : ["AM4", "AM5"];
  const ctx = { orc: s.orc };
  const aq = s.vis !== "perf",
    est = s.vis === "estetica";
  const memo = {};
  const M = (k, f) => (k in memo ? memo[k] : (memo[k] = f()));
  let best = null;
  for (const cpu in CPU) {
    const C = CPU[cpu],
      cI = (P.cpu || []).find((x) => x.n === cpu);
    if (!cI || !plats.includes(C.pl)) continue;
    if (C.c >= 12 && s.jogo !== "work") continue;
    if (s.orc >= OCTA_ORC && s.gmodo !== "igpu" && C.c < 8) continue;
    if (s.gmodo !== "igpu" && CPU_JOGO[s.jogo] && !CPU_JOGO[s.jogo].test(cpu)) continue;
    if (s.gmodo === "dgpu" && C.apu) continue;
    const itp = itipo(s);
    if (s.gmodo === "igpu") {
      if (C.pl !== "AM5") continue;
      if (itp === "apu" && !C.apu) continue;
      if (itp === "cpu" && !C.igb) continue;
    }
    // Wi-Fi é preferência: tento a placa com Wi-Fi; se não couber sem sacrificar o resto, vai sem
    const mobos = [];
    if (s.net === "wifi") {
      const mw = pickMobo(C.pl, s, cpu, ctx, true);
      if (mw) mobos.push(mw);
    }
    const mn = pickMobo(C.pl, s, cpu, ctx, false);
    if (mn && !mobos.some((m) => m.it.n === mn.it.n)) mobos.push(mn);
    for (const mobo of mobos) {
      const temWifi = !!mobo.it.a.wifi;
      const pcie3 = /^Ryzen 5 5500$/.test(cpu) || /A520|B450/.test(mobo.it.a.chip || "");
      for (const gpu of C.apu || s.gmodo === "igpu" ? ["iGPU"] : Object.keys(GPU)) {
        const gI = gpu === "iGPU" ? { p: 0, n: "iGPU" } : (P.gpu || []).find((x) => x.n === gpu);
        if (!gI) continue;
        const G = gpu === "iGPU" ? { i: C.ig, v: 0, w: 500 } : GPU[gpu];
        if (gpu !== "iGPU" && (s.mon === "qhd" || s.mon === "uhd") && G.v <= 8) continue; // QHD/4K pede mais de 8GB
        if (gpu === "iGPU" && s.gmodo !== "igpu" && (s.mon === "qhd" || s.mon === "uhd")) continue;
        if (pcie3 && G.i >= 175) continue; // plataforma PCIe 3.0 não casa com placa grande
        const lanePen = pcie3 && (G.x8 || G.inc) ? 0.98 : 1;
        for (const ram of [16, 32]) {
          if (s.gmodo !== "igpu" && C.apu && ram === 32) continue;
          const rr = M("ram" + C.pl + ram, () => pickRam(C.pl === "AM4" ? 4 : 5, ram));
          if (!rr) continue;
          for (const sk of ["500", "1t", "1t4", "2t"]) {
            if (sk === "1t4" && C.pl !== "AM5") continue;
            if (sk === "500" && s.orc >= 12000) continue; // 1TB sempre que der; 500GB só pra não derrubar CPU/GPU
            if (sk === "2t" && s.orc < 10000) continue;
            const ss = M("ssd" + sk, () => pickSsd(sk));
            if (!ss) continue;
            const top = s.orc >= 12000;
            const gold = (s.orc >= 5500 && !C.apu) || G.w >= 750;
            const fut = s.gmodo === "igpu" ? M("fut", () => futGpu(s)) : null;
            const w = Math.max(C.pl === "AM5" || s.orc >= 8000 ? Math.max(G.w, 850) : G.w, fut ? fut.g.w : 0);
            const ps = M("psu" + w + gold, () => pickPsu(w, gold));
            if (!ps) continue;
            const wc = est || QUENTE.test(cpu) || s.orc >= 10000;
            const co =
              (C.apu || (/^Ryzen 5 (5500|5600|7600)$/.test(cpu) && s.orc < 5000)) && !wc && !aq
                ? { box: 1, preco: 0, wc: false, it: null }
                : M("co" + wc + (top || (est && s.orc >= 8000)), () => pickCooler(wc, top || (est && s.orc >= 8000)));
            if (!co) continue;
            const gMax = Math.max(G.i, fut ? fut.g.i : 0);
            const need = {
              mobo: moboTam(mobo.it),
              rad: co.wc ? 360 : 0,
              gpuMm: gMax >= 175 ? 330 : gMax >= 135 ? 290 : 250,
              tier: Math.max(caseTier(s.orc), fut ? (fut.g.i >= 170 ? 3 : 2) : 0, (C.x3d || C.c >= 8) && s.orc >= 5000 ? 2 : 0),
            };
            const ca = M("ca" + JSON.stringify(need) + aq + ((top && aq) || (est && s.orc >= 6000)), () =>
              pickCase(aq, co.wc, (top && aq) || (est && s.orc >= 6000), need)
            );
            if (!ca) continue;
            const tot = cI.p + gI.p + mobo.preco + rr.preco + ss.preco + ps.preco + co.preco + ca.preco;
            const folga = s.orc >= 7000 ? 250 : 0; // acima de 7 mil um gabinete decente é obrigatório
            if (tot > teto + folga) continue;
            const sc =
              score(cpu, gpu, s, ram, sk) * lanePen -
              (tot > teto ? 100 : 0) +
              (s.net === "wifi" && temWifi ? 3 : 0) -
              (s.gmodo === "igpu" ? tot * 0.004 : 0); // no integrado, o que sobra vira placa de vídeo
            if (!best || sc > best.sc + 0.01 || (Math.abs(sc - best.sc) <= 0.01 && tot < best.tot))
              best = { sc, tot, cpu, gpu, cI, gI, mobo, rr, ss, ps, co, ca, ram, pl: C.pl, teto, apu: !!C.apu || s.gmodo === "igpu", wifi: temWifi, fut, itp };
          }
        }
      }
    }
  }
  return best;
}

/* tenta com e sem periféricos sem fio; fica com o sem fio só se o PC não perder nada por isso */
function setup(s) {
  const it = s.itens || {};
  const res = s.mon === "auto" ? (s.orc >= 10000 ? "qhd" : "fhd") : s.mon;
  let melhor = null;
  for (const [pm, ph] of [[true, true], [true, false], [false, false]]) {
    const acc = {};
    let ok = true,
      soma = 0;
    if (it.mon) {
      acc.mon = pickMon(res, pm && s.orc >= 10000, s.mhz, s.mpan, s.mtam, s.jogo, s.orc);
      if (!acc.mon) ok = false;
    }
    if (it.kb) {
      acc.kb = pickPer("kb", true);
      if (!acc.kb) ok = false;
    }
    if (it.mouse) {
      acc.mouse = pickPer("mouse", pm) || pickPer("mouse", false);
      if (!acc.mouse) ok = false;
    }
    if (it.head) {
      acc.head = pickPer("head", ph) || pickPer("head", false);
      if (!acc.head) ok = false;
    }
    if (!ok) continue;
    for (const k in acc) soma += acc[k].preco;
    const pcOrc = s.orc * fator(s) - soma;
    const hz60 = it.mon ? acc.mon && acc.mon.it.a.hz <= 100 : s.mhz === "60";
    const b = monta(Object.assign({}, s, { orc: pcOrc, pag: "pix", mon: it.mon ? res : s.mon, hz60 }));
    if (!b) continue;
    b.acc = acc;
    b.accTot = soma;
    b.res = it.mon ? res : s.mon;
    b.pcOrc = pcOrc;
    b.geral = b.tot + soma;
    const nota = b.sc + (acc.mouse && acc.mouse.semfio ? 1.5 : 0) + (acc.head && acc.head.semfio ? 1.5 : 0);
    if (!melhor || nota > melhor.nota + 0.01) melhor = { b, nota };
  }
  return melhor ? melhor.b : null;
}

/* =====================================================================
   INTERFACE: utilidades, ilustrações, perguntas
   ===================================================================== */
const app = document.getElementById("app");
const FRAMED = (() => { try { return window.self !== window.top; } catch (_) { return true; } })();
const R = (v) => "R$ " + Math.round(v).toLocaleString("pt-BR");
const R2 = (v) => "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const r50 = (v) => Math.round(v / 50) * 50;
const faixa = (a, b) => {
  a = r50(a);
  b = r50(b);
  if (b <= a) b = a + 50;
  return R(a) + "–" + b.toLocaleString("pt-BR");
};
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const dia = (d) => (d ? d.slice(8, 10) + "/" + d.slice(5, 7) : "");
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const lsGet = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
const toTop = () => { const y = app.getBoundingClientRect().top + scrollY - 80; if (scrollY > y) scrollTo({ top: y, behavior: "smooth" }); };

/* ---------- ícones e ilustrações (todos desenhados aqui, sem imagens externas) ---------- */
const AC = "#c084fc", AC2 = "#7e3fc4";
const sv = (w, h, b, sw) => `<svg viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="${sw || 2.2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
const IC = {
  sun: sv(24, 24, '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: sv(24, 24, '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>'),
  tool: sv(24, 24, '<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.6 2.6-2.4-.6-.6-2.4z"/>'),
  pdf: sv(24, 24, '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5M9 13h6M9 17h6"/>'),
  link: sv(24, 24, '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  redo: sv(24, 24, '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),
  grid: sv(24, 24, '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>'),
  cube: sv(24, 24, '<path d="M12 2.5 21 7.5v9l-9 5-9-5v-9z"/><path d="M3 7.5l9 5 9-5M12 12.5v9"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l15 8-15 8z" fill="currentColor"/></svg>',
  chart: sv(24, 24, '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>'),
  ok: sv(24, 24, '<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.6),
  no: sv(24, 24, '<path d="M6 6l12 12M18 6L6 18"/>', 2.6),
  warn: sv(24, 24, '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'),
  cal: sv(24, 24, '<rect x="3" y="4.5" width="15" height="14" rx="2"/><path d="M3 9h15M8 2.5v4M13 2.5v4"/><circle cx="18" cy="17" r="4.5" fill="var(--ac2)" stroke="currentColor"/><path d="M18 14.8V17l1.4.9"/>', 1.8),
  wa: sv(24, 24, '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/><path d="M9 9.5c.3 1.8 2.6 4.3 4.6 4.8l1.2-1.1 1.7.8"/>', 2),
  tg: sv(24, 24, '<path d="M21.5 3.5 2.8 10.7c-.9.4-.9 1.6.1 1.9l4.7 1.5 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.7 3.5c.7.5 1.7.1 1.9-.7L23 4.9c.2-1-.7-1.8-1.5-1.4z"/><path d="m7.6 14.1 9.9-6.6-7.4 8.2"/>', 2),
  radar: sv(24, 24, '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5" opacity=".6"/><circle cx="12" cy="12" r="2" opacity=".4"/><path d="M12 12 18.4 5.6"/><circle cx="16" cy="9" r="1.2" fill="currentColor"/>', 1.8),
  map: sv(120, 90, '<path d="M8 20l34-8 36 10 34-9v56l-34 9-36-10-34 8z" fill="none" stroke-width="3"/><path d="M42 12v56M78 22v56" stroke-width="2.4"/><path d="M18 52c14-14 22 6 36-8 10-10 14-8 22 4" stroke="var(--ac)" stroke-dasharray="3 6" stroke-width="2.4"/><circle cx="86" cy="36" r="6" fill="var(--ac)" stroke="var(--ac)"/>', 2.4),
};
const LOGO = `<svg class="logo" viewBox="0 0 48 48" aria-label="${esc(BRAND.nome)}"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8a8ff"/><stop offset="1" stop-color="#7e3fc4"/></linearGradient></defs><path d="M24 2l19 11v22L24 46 5 35V13z" fill="url(#lg)"/><path d="M24 2l19 11-19 11L5 13z" fill="#fff" opacity=".16"/><text x="24" y="31" text-anchor="middle" font-family="Readex Pro,system-ui,sans-serif" font-size="17" font-weight="700" fill="#1a0b2a">PC</text></svg>`;
const AVATAR = `<svg class="bri" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="url(#lg2)"/><defs><linearGradient id="lg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8a8ff"/><stop offset="1" stop-color="#6d2fb3"/></linearGradient></defs><path d="M17 14h14v9a7 7 0 0 1-14 0z" fill="#1a0b2a"/><circle cx="21" cy="19" r="1.6" fill="#d8a8ff"/><circle cx="27" cy="19" r="1.6" fill="#d8a8ff"/><path d="M19 38c1-5 4-6 5-6s4 1 5 6" stroke="#1a0b2a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const bill = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="34" height="18" rx="3" fill="${AC}22"/><circle cx="17" cy="9" r="4.5" fill="${AC}55" stroke="${AC}"/></g>`;
const cardI = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="36" height="23" rx="4" fill="${AC2}33"/><path d="M0 7h36" stroke-width="3.2" stroke="${AC}"/><rect x="5" y="12" width="7" height="6" rx="1.4" fill="${AC}"/></g>`;
const chipI = (t, on) => `<rect x="16" y="4" width="32" height="32" rx="4" fill="${AC}${on ? "33" : "1a"}"${on ? ` stroke="${AC}"` : ""}/><path d="M22 40v2M28 40v2M34 40v2M40 40v2M12 12h2M12 20h2M12 28h2M50 12h2M50 20h2M50 28h2"/><text x="32" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" stroke="none" font-family="Readex Pro,sans-serif">${t}</text>`;
const ILL = {
  "pag:pix": sv(64, 44, bill(8, 20, -12) + bill(18, 13, -4) + bill(26, 8, 6)),
  "pag:cartao": sv(64, 44, cardI(8, 14, -10) + cardI(22, 8, 6)),
  "pag:misto": sv(64, 44, bill(4, 16, -8) + cardI(26, 12, 8)),
  "jogo:mix": sv(64, 44, `<path d="M18 12h28c7 0 11 6 12 14 1 7-3 11-7 9-3-1-6-6-9-6H22c-3 0-6 5-9 6-4 2-8-2-7-9 1-8 5-14 12-14z" fill="${AC}22"/><path d="M19 20v8M15 24h8"/><circle cx="43" cy="21" r="2" fill="${AC}" stroke="${AC}"/><circle cx="47" cy="26" r="2" fill="${AC}" stroke="${AC}"/>`),
  "jogo:fps": sv(64, 44, `<circle cx="32" cy="22" r="15" fill="${AC}14"/><circle cx="32" cy="22" r="7"/><path d="M32 2v10M32 32v10M12 22h10M42 22h10"/><circle cx="32" cy="22" r="1.8" fill="${AC}" stroke="${AC}"/>`),
  "jogo:aaa": sv(64, 44, `<path d="M4 38l16-20 9 11 8-9 23 18z" fill="${AC}22"/><circle cx="48" cy="10" r="5" fill="#ffd27a55" stroke="#c4810d"/><path d="M26 38c4-5 10-6 14-12" stroke="${AC}" stroke-dasharray="2 4"/>`),
  "vis:perf": sv(64, 44, `<path d="M10 36a22 22 0 1 1 44 0" fill="${AC}14"/><path d="M14 36a18 18 0 0 1 36 0" stroke="${AC}" stroke-dasharray="2 5"/><path d="M32 36l12-14" stroke-width="3"/><circle cx="32" cy="36" r="3" fill="currentColor"/>`),
  "vis:equil": sv(64, 44, `<path d="M32 6v32M20 40h24M12 12h40"/><path d="M12 12l-7 14h14z" fill="${AC}33"/><path d="M52 12l-7 14h14z" fill="${AC}33"/><circle cx="32" cy="7" r="2.5" fill="currentColor"/>`),
  "vis:estetica": `<svg viewBox="0 0 64 44" fill="none" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><defs><linearGradient id="rgbg" x1="0" x2="1"><stop offset="0" stop-color="#ff4dd8"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs><rect x="12" y="4" width="40" height="36" rx="4" stroke="url(#rgbg)"/><circle cx="32" cy="22" r="9" stroke="url(#rgbg)"/><circle cx="32" cy="22" r="2.4" fill="url(#rgbg)" stroke="none"/></svg>`,
  "net:cabo": sv(64, 44, `<rect x="22" y="6" width="20" height="16" rx="2" fill="${AC}22"/><path d="M26 6v-2M31 6v-2M36 6v-2M27 22v6h10v-6M32 28v14"/>`),
  "net:wifi": sv(64, 44, `<path d="M10 18a31 31 0 0 1 44 0" stroke="${AC}"/><path d="M17 25a21 21 0 0 1 30 0"/><path d="M24 32a11 11 0 0 1 16 0" stroke="${AC}"/><circle cx="32" cy="38" r="2.6" fill="currentColor"/>`),
  "plat:am4": sv(64, 44, chipI("AM4", 0)),
  "plat:am5": sv(64, 44, chipI("AM5", 1)),
  dgpu: sv(64, 44, `<rect x="4" y="10" width="52" height="22" rx="3" fill="${AC}1a"/><circle cx="20" cy="21" r="7"/><circle cx="40" cy="21" r="7"/><path d="M20 17v8M16 21h8M40 17v8M36 21h8" stroke="${AC}"/>`, 2),
  igpu: sv(64, 44, `<rect x="18" y="6" width="28" height="28" rx="4" fill="${AC}1a"/><rect x="25" y="13" width="14" height="14" rx="2" fill="${AC}44" stroke="${AC}"/><path d="M24 38v3M32 38v3M40 38v3"/>`, 2),
};
const ITIC = {
  pc: sv(24, 24, '<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="8" r="2.4"/><path d="M9 17h6"/>'),
  mon: sv(24, 24, '<rect x="2" y="3" width="20" height="13" rx="2"/><path d="M12 16v4M8 21h8"/>'),
  kb: sv(24, 24, '<rect x="1.5" y="6" width="21" height="12" rx="2"/><path d="M5 10h1M9 10h1M13 10h1M17 10h1M7 14h10"/>'),
  mouse: sv(24, 24, '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4"/>'),
  head: sv(24, 24, '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2.5" y="14" width="5" height="7" rx="2"/><rect x="16.5" y="14" width="5" height="7" rx="2"/>'),
};
const orcIll = (v) => {
  const n = Math.max(1, Math.min(6, Math.round(Math.log2(v / 2500) * 1.6)));
  return sv(64, 44, Array.from({ length: 6 }, (_, i) => `<rect x="${6 + i * 9}" y="${38 - (i + 1) * 5.5}" width="6" height="${(i + 1) * 5.5}" rx="1.5" ${i < n ? `fill="${AC}" stroke="${AC}"` : 'opacity=".25"'}/>`).join(""));
};
const illDe = (k, v) => (k === "orc" ? orcIll(+v) : v === "auto" ? AVATAR : ILL[k + ":" + v] || "");

/* imagem-ícone de cada categoria (no lugar da foto do produto) */
const PIC = {
  cpu: '<rect x="38" y="20" width="44" height="44" rx="5"/><rect x="48" y="30" width="24" height="24" rx="3"/><path d="M46 14v6M56 14v6M66 14v6M76 14v6M46 64v6M56 64v6M66 64v6M76 64v6M32 30h6M32 40h6M32 50h6M82 30h6M82 40h6M82 50h6"/>',
  gpu: '<rect x="12" y="26" width="96" height="36" rx="4"/><circle cx="42" cy="44" r="12"/><circle cx="80" cy="44" r="12"/><path d="M42 36v16M34 44h16M80 36v16M72 44h16M18 62v6M30 62v6M96 62v6"/>',
  mobo: '<rect x="22" y="12" width="76" height="66" rx="4"/><rect x="32" y="22" width="20" height="20" rx="2"/><path d="M62 22h28M62 30h28M62 38h28M32 52h58M32 60h58M32 68h30"/>',
  ram: '<rect x="12" y="32" width="96" height="26" rx="3"/><path d="M22 32v-4h76v4M26 40h8M40 40h8M54 40h8M68 40h8M82 40h8M26 50h64M24 58v4M96 58v4"/>',
  ssd: '<rect x="14" y="30" width="92" height="30" rx="3"/><rect x="26" y="38" width="14" height="14" rx="2"/><rect x="48" y="38" width="14" height="14" rx="2"/><path d="M98 38v14M72 45h18"/>',
  psu: '<rect x="20" y="22" width="80" height="48" rx="4"/><circle cx="52" cy="46" r="15"/><path d="M52 31v30M37 46h30M80 32h12M80 40h12"/>',
  cooler: '<rect x="40" y="10" width="40" height="52" rx="3"/><path d="M46 18h28M46 26h28M46 34h28M46 42h28M46 50h28M52 62v10h16V62"/>',
  case: '<rect x="34" y="8" width="52" height="74" rx="4"/><circle cx="60" cy="30" r="10"/><circle cx="60" cy="58" r="10"/><path d="M60 24v12M54 30h12M60 52v12M54 58h12"/>',
  mon: '<rect x="14" y="14" width="92" height="52" rx="4"/><path d="M60 66v12M44 80h32"/>',
  kb: '<rect x="8" y="26" width="104" height="40" rx="4"/><path d="M18 36h6M30 36h6M42 36h6M54 36h6M66 36h6M78 36h6M90 36h6M22 46h6M34 46h6M46 46h6M58 46h6M70 46h6M82 46h6M30 56h60"/>',
  mouse: '<rect x="40" y="10" width="40" height="64" rx="20"/><path d="M60 10v26M40 36h40"/>',
  head: '<path d="M26 56V46a34 34 0 0 1 68 0v10"/><rect x="16" y="52" width="16" height="26" rx="6"/><rect x="88" y="52" width="16" height="26" rx="6"/>',
};
const pic = (k) => `<svg viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PIC[k] || ""}</svg>`;

/* =====================================================================
   PERGUNTAS
   ===================================================================== */
const Q = [
  {
    k: "orc", t: "Quanto você quer investir?", h: "Marque o que entra na conta. O valor vale para tudo que estiver marcado.", itens: 1,
    o: [[4000, "R$ 4 mil", "PC de entrada"], [5000, "R$ 5 mil", ""], [6000, "R$ 6 mil", ""], [7000, "R$ 7 mil", "o mais escolhido"], [8000, "R$ 8 mil", ""], [10000, "R$ 10 mil", ""], [12000, "R$ 12 mil", ""], [15000, "R$ 15 mil", ""], [20000, "R$ 20 mil", "topo"]],
  },
  {
    k: "pag", t: "Como você vai pagar?", h: "As ofertas costumam ser à vista. No cartão eu deixo uma margem para o parcelamento.", big: 1,
    o: [["pix", "PIX / à vista", "uso quase todo o orçamento"], ["cartao", "Cartão parcelado", "guardo ~8% de margem para o parcelamento"], ["misto", "Parte à vista, parte parcelado", "você escolhe quanto vai em cada um"]],
  },
  {
    k: "jogo", t: "Que tipo de gamer você é?", h: "Isso muda onde eu coloco o dinheiro: processador ou placa de vídeo.", big: 1,
    o: [
      ["mix", "Jogo de tudo um pouco", "Competitivo e modo história. Equilibro o PC no melhor custo-benefício."],
      ["fps", "FPS / Battle Royale", "CS2, Valorant, Fortnite, Warzone. Ênfase em um processador mais forte, sem esquecer a placa de vídeo."],
      ["aaa", "Campanha / mundo aberto", "GTA, Cyberpunk, RDR2, lançamentos. A melhor placa de vídeo que cabe no orçamento."],
    ],
  },
  { k: "mon", t: "E o monitor?", h: "A resolução decide quanta placa de vídeo você precisa.", big: 1, o: [] },
  {
    k: "plat", t: "AM4 ou AM5?", h: "AM4 é mais barato hoje (memória DDR4). AM5 é a plataforma nova, que recebe processadores futuros.", big: 1,
    o: [
      ["auto", "Deixa " + BRAND.persona + " decidir", "comparo AM4 e AM5 com os preços de hoje e fico com o que render mais desempenho pelo seu dinheiro"],
      ["am4", "AM4", "mais desempenho por real agora"],
      ["am5", "AM5", "penso em fazer upgrade depois"],
    ],
  },
  {
    k: "vis", t: "O que pesa mais: performance ou estética?", h: "Visual custa dinheiro. Diga para onde você quer que ele vá.", big: 1,
    o: [["perf", "Performance acima de tudo", "não ligo para a aparência, quero FPS"], ["equil", "Equilíbrio", "quero desempenho, mas um PC bonito também"], ["estetica", "Estética importa muito", "quero um PC lindo, mesmo abrindo mão de um pouco de performance"]],
  },
  {
    k: "net", t: "A internet no PC vai ser…", h: "Se for no cabo, não pago a mais por Wi-Fi na placa-mãe.", big: 1,
    o: [["cabo", "No cabo", "o dinheiro do Wi-Fi vai para o desempenho"], ["wifi", "Wi-Fi", "tento uma placa-mãe com Wi-Fi. Se não couber sem perder desempenho, vai sem e você usa um adaptador USB, que é barato e resolve"]],
  },
];
const ITENS = [["pc", "PC", "obrigatório"], ["mon", "Monitor", ""], ["kb", "Teclado", ""], ["mouse", "Mouse", ""], ["head", "Headset", ""]];
const DEF = () => ({ itens: {}, parc: 30 });
let st = DEF(), step = 0, curQ = null;

/* =====================================================================
   TEMA (escuro/claro)
   ===================================================================== */
const rootEl = document.documentElement;
const temaAtual = () => rootEl.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
(function () { const t = lsGet("pcc_tema"); if (t === "light" || t === "dark") rootEl.dataset.theme = t; })();
const temaBtn = () => { const l = temaAtual() === "light"; return `<button class="pill" id="pciTema" type="button">${l ? IC.moon + "Escuro" : IC.sun + "Claro"}</button>`; };
function toggleTema() { const n = temaAtual() === "light" ? "dark" : "light"; rootEl.dataset.theme = n; lsSet("pcc_tema", n); const b = document.getElementById("pciTema"); if (b) b.outerHTML = temaBtn(); }

/* =====================================================================
   CABEÇALHO, TUTORIAL, SALVOS
   ===================================================================== */
const tutCard = () => `<div class="tut" id="pciTut"><button class="tutth" data-tut="abre" type="button" aria-label="Ver como funciona"><span class="tutart">${sv(120, 90, '<rect x="14" y="10" width="92" height="56" rx="6"/><path d="M26 56l16-18 12 12 14-20 22 26"/><circle cx="86" cy="26" r="6"/><path d="M40 76h40"/>', 2.4)}</span><span class="tutpl">${IC.play}</span></button>
  <div class="tutt"><b>Primeira vez aqui? Veja como usar.</b><p>Responda às perguntas, receba o PC completo com as 8 peças e use o resultado como mapa de compras.</p><button class="tutb" data-tut="abre" type="button">${IC.play}Como funciona</button></div></div>`;
function abreTut() {
  const card = document.getElementById("pciTut");
  if (!card) return;
  if (BRAND.videoId) {
    card.classList.add("on");
    card.innerHTML = `<div class="tutv"><iframe src="https://www.youtube-nocookie.com/embed/${esc(BRAND.videoId)}?start=${+BRAND.videoStart || 0}&autoplay=1&rel=0&playsinline=1" title="Tutorial" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><button class="tutx" data-tut="fecha" type="button">fechar vídeo ×</button>`;
    return;
  }
  card.classList.add("on", "steps");
  card.innerHTML = `<ol class="tutl"><li><b>Responda 7 perguntas.</b> Orçamento, forma de pagamento, tipo de jogo, monitor, plataforma, visual e internet.</li><li><b>Receba o PC completo.</b> Processador, placa de vídeo, placa-mãe, memória, SSD, fonte, refrigeração e gabinete, com compatibilidade conferida.</li><li><b>Use como mapa.</b> Cada peça mostra a faixa de preço normal do mês e o valor a partir do qual a oferta vale a pena.</li><li><b>Já sabe o que quer?</b> O botão “Eu sei montar” confere a compatibilidade peça por peça.</li></ol><button class="tutx" data-tut="fecha" type="button">fechar ×</button>`;
}
function head(full) {
  return `<header><div class="logow">${LOGO}</div><div class="brand"><b>${esc(BRAND.nome)} · PC Ideal</b><span>${esc(BRAND.slogan)}</span></div>
  <button class="pill ${st.modo === "sug" ? "on" : ""}" id="pciSug" type="button">${IC.grid}Configurações prontas</button><button class="pill sei ${st.modo === "manual" ? "bm" : ""}" id="pciSei" type="button">${st.modo === "manual" ? AVATAR + "Deixa " + esc(BRAND.persona) + " montar" : IC.tool + "Eu sei montar"}</button>${temaBtn()}</header>` +
    (full ? `<h1>Monte seu <em>PC Ideal</em></h1><p class="lead">Responda 7 perguntas, só clicando. Eu monto o PC completo com as 8 peças, usando as ofertas do último mês que estão no catálogo desta página.</p>${tutCard()}` : "");
}

/* PCs salvos neste navegador */
const CHAVES = ["itens", "gmodo", "itipo", "gfut", "mtam", "orc", "pag", "parc", "jogo", "mres", "mhz", "mpan", "mon", "plat", "vis", "net"];
function codifica() { const o = {}; CHAVES.forEach((k) => { if (st[k] !== undefined) o[k] = st[k]; }); return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/, ""); }
function salvos() { try { const L = JSON.parse(lsGet("pcc_salvos") || "[]"); return Array.isArray(L) ? L : []; } catch (_) { return []; } }
const gravaSalvos = (L) => lsSet("pcc_salvos", JSON.stringify(L.slice(0, 10)));
function salva(info) {
  const c = codifica();
  if (!FRAMED) { try { history.replaceState(null, "", location.pathname + location.search + "#pc=" + c); } catch (_) {} }
  if (info) { const L = salvos().filter((x) => x.c !== c); L.unshift(Object.assign({ c, quando: new Date().toISOString() }, info)); gravaSalvos(L); }
}
function le(c) { try { const o = JSON.parse(decodeURIComponent(escape(atob(c)))); return o && o.orc && o.jogo && o.vis && o.net ? o : null; } catch (_) { return null; } }
function refaz() { st = DEF(); step = 0; if (!FRAMED) { try { history.replaceState(null, "", location.pathname + location.search); } catch (_) {} } render(); }
function mostraSalvos() {
  const L = salvos();
  if (!L.length) return;
  const bx = document.createElement("div");
  bx.className = "salvos";
  bx.innerHTML = `<div class="itl">Seus PCs salvos neste navegador</div>` + L.map((x, i) => `<div class="sl1"><div><b>${esc(x.mapa || "PC")}</b><span>${R(x.total || 0)} · montado em ${new Date(x.quando).toLocaleDateString("pt-BR")} · os preços se atualizam</span></div><div class="sla"><button class="btn" data-ver="${i}" type="button">Ver →</button><button class="btn del" data-del="${i}" type="button" title="Apagar este PC" aria-label="Apagar este PC">${IC.no}</button></div></div>`).join("");
  const pr = app.querySelector(".prog");
  if (pr) pr.parentNode.insertBefore(bx, pr);
}

/* =====================================================================
   WIZARD
   ===================================================================== */
function monPanel() {
  const buy = !!st.itens.mon;
  if (!st.mres && buy) st.mres = "auto";
  if (!st.mhz) st.mhz = buy ? "auto" : "144";
  if (!st.mpan) st.mpan = "auto";
  const BR = ["auto", "Deixa " + BRAND.persona + " escolher", ""];
  const row = (k, label, opts) => `<div class="itl">${label}</div><div class="its">${opts.map((o) => `<button class="it mf ${st[k] === o[0] ? "on" : ""}" data-k="${k}" data-v="${o[0]}" type="button"><i>${st[k] === o[0] ? "✓" : ""}</i>${o[1]}${o[2] ? `<small>${o[2]}</small>` : ""}</button>`).join("")}</div>`;
  let h = row("mres", "Resolução", [["fhd", "Full HD", "1080p"], ["qhd", "Quad HD (2K)", "1440p"], ["uhd", "4K", "2160p"], ...(buy ? [BR] : [])]);
  h += row("mhz", "Taxa de atualização", [["60", "60/75Hz", buy ? "" : "ou TV"], ["144", "144/165/180Hz", ""], ["200", "200Hz ou mais", ""], ...(buy ? [BR] : [])]);
  if (buy) {
    if (!st.mtam) st.mtam = "auto";
    h += row("mtam", "Tamanho", [["24", '24" / 25"', "competitivo"], ["27", '27"', ""], ["32", '32" / 34"', "imersão"], BR]);
    h += row("mpan", "Painel", [["IPS", "IPS", "cores"], ["VA", "VA", "contraste"], BR]);
  }
  return h + `<button class="opt go" id="pciMonGo" type="button" ${st.mres ? "" : "disabled"}><b>${st.mres ? "Continuar →" : "Escolha a resolução"}</b></button>`;
}
function mistoInfo() {
  const o = st.orc || 0, pc = st.parc, vista = (o * (100 - pc)) / 100, cart = (o * pc) / 100, extra = cart * 0.08;
  return `<div class="mxi" id="pciMx"><div><small>À VISTA</small><b>${100 - pc}%</b>${o ? `<span>${R(vista)}</span>` : ""}</div>
  <div class="mxm">${o ? `no parcelado o preço sobe uns <b>${R(extra)}</b>, então o PC é montado para <b>${R(o - extra)}</b> em preço de oferta` : "no parcelado o preço sobe ~8% sobre a parte do cartão"}</div>
  <div style="text-align:right"><small>PARCELADO</small><b>${pc}%</b>${o ? `<span>${R(cart)}</span>` : ""}</div></div>`;
}
const misto = () => `<div class="mx"><div class="mxt">Arraste a bolinha: quanto vai no cartão?</div><input type="range" id="pciParc" min="5" max="95" step="5" value="${st.parc}" aria-label="Porcentagem parcelada">${mistoInfo()}<button class="opt go" id="pciGo" type="button"><b>Continuar →</b></button></div>`;

function render() {
  if (v3in) { try { v3in.destroy(); } catch (_) {} v3in = null; }
  if (st.modo === "manual") return montar();
  if (st.modo === "sug") return sugestoes();
  if (step >= Q.length) return result();
  const q = Q[step];
  if (q.k === "mon") q.t = st.itens.mon ? "Qual monitor você quer comprar?" : "Qual monitor você tem aí em casa?", q.h = st.itens.mon ? "Ele entra no orçamento. Escolha o que quiser, ou deixe comigo." : "É para essa tela que eu monto a máquina. A resolução decide quanta placa de vídeo você precisa.";
  curQ = q;
  const cur = st[q.k], gm = st.gmodo || "auto";
  let itens = "";
  if (q.itens) {
    itens = `<div class="itl">O que entra no orçamento?</div><div class="its">${ITENS.map((i) => `<button class="it ${i[0] === "pc" || st.itens[i[0]] ? "on" : ""} ${i[0] === "pc" ? "lock" : ""}" data-i="${i[0]}" type="button"><i>${i[0] === "pc" || st.itens[i[0]] ? "✓" : "+"}</i><span class="iic">${ITIC[i[0]]}</span>${i[1]}${i[2] ? `<small>${i[2]}</small>` : ""}</button>`).join("")}</div>
    <div class="itl">Placa de vídeo</div><div class="its col">${[["auto", "Deixa " + BRAND.persona + " decidir", "monto o melhor para o seu valor"], ["dgpu", "Com placa de vídeo", "mais desempenho já, roda os pesados"], ["igpu", "Vídeo integrado", "começa no AM5 e coloca a placa depois"]].map((o) => `<button class="it gm ${gm === o[0] ? "on" : ""}" data-g="${o[0]}" type="button"><i>${gm === o[0] ? "✓" : ""}</i><span class="iic g">${o[0] === "auto" ? AVATAR : ILL[o[0]]}</span>${o[1]}<small>${o[2]}</small></button>`).join("")}</div>
    ${gm === "dgpu" ? `<p class="gmx">Com placa de vídeo você joga os pesados desde o primeiro dia. Em orçamento curto ela entra em um AM4, que tem menos caminho de upgrade depois.</p>` : ""}
    ${gm === "igpu" ? `<div class="itl">Que tipo de vídeo integrado?</div><div class="its">${[["auto", "Deixa " + BRAND.persona + " decidir", ""], ["apu", "Integrado forte", "série G: já joga leve"], ["cpu", "Processador forte", "vídeo básico, placa logo depois"]].map((o) => `<button class="it gx ${(st.itipo || "auto") === o[0] ? "on" : ""}" data-k="itipo" data-v="${o[0]}" type="button"><i>${(st.itipo || "auto") === o[0] ? "✓" : ""}</i>${o[1]}${o[2] ? `<small>${o[2]}</small>` : ""}</button>`).join("")}</div>
    <div class="itl">Quanto pensa em gastar na placa de vídeo depois? <span class="nt">(não entra no total de agora)</span></div><div class="its">${[["0", "Nada, fico no integrado"], ["2000", "até R$ 2 mil"], ["3000", "até R$ 3 mil"], ["4500", "até R$ 4,5 mil"], ["6500", "até R$ 6,5 mil"]].map((o) => `<button class="it gx ${String(st.gfut || 0) === o[0] ? "on" : ""}" data-k="gfut" data-v="${o[0]}" type="button"><i>${String(st.gfut || 0) === o[0] ? "✓" : ""}</i>${o[1]}</button>`).join("")}</div>` : ""}
    <div class="itl">Quanto, no total?</div>`;
  }
  const opts = q.k === "mon" ? monPanel() : `<div class="opts ${q.big ? "big" : ""}">${q.o.map((o) => `<button class="opt ${cur === o[0] ? "sel" : ""}" data-v="${o[0]}" type="button">${illDe(q.k, o[0]) ? `<div class="ill">${illDe(q.k, o[0])}</div>` : ""}<b>${o[1]}</b>${o[2] ? `<span>${o[2]}</span>` : ""}</button>`).join("")}</div>`;
  app.innerHTML = head(step === 0) + `<div class="prog">${Q.map((_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>
  <div class="q"><h2>${q.t}</h2><p class="h">${q.h}</p>${itens}${opts}${q.k === "pag" && st.pag === "misto" ? misto() : ""}
  <div class="nav">${step ? '<button class="lnk" id="pciBack" type="button">← voltar</button>' : "<span></span>"}<span class="old">${step + 1} de ${Q.length}</span></div></div>`;
  if (step === 0) mostraSalvos();
  const rg = document.getElementById("pciParc");
  if (rg) rg.style.setProperty("--v", rg.value + "%");
}

/* um único listener para todos os cliques do app */
app.addEventListener("click", (e) => {
  const t = e.target;
  const c = (sel) => t.closest(sel);
  let a;
  if ((a = c("[data-rcv]"))) { e.preventDefault(); return abreCurva(a.dataset.rcv); }
  if ((a = c("[data-tut]"))) { e.preventDefault(); if (a.dataset.tut === "fecha") { const el = document.getElementById("pciTut"); if (el) el.outerHTML = tutCard(); } else abreTut(); return; }
  if (c("#pciTema")) return toggleTema();
  if ((a = c("[data-3d]"))) { e.preventDefault(); return abre3DDe(a.dataset["3d"]); }
  if (c("#pciSug")) { if (st.modo === "sug") return refaz(); st.modo = "sug"; render(); return toTop(); }
  if (c("#pciSei")) {
    if (st.modo === "manual") return refaz();
    st.modo = "manual"; render(); return toTop();
  }
  if ((a = c("a[href='#']"))) { e.preventDefault(); return; }
  if (st.modo === "manual") return manualClick(e);
  if (st.modo === "sug") return sugClick(e);
  if (step >= Q.length) return resultClick(e);
  if ((a = c("[data-ver]"))) { const o = le(salvos()[+a.dataset.ver].c); if (o) { st = Object.assign(DEF(), o); step = Q.length; render(); scrollTo({ top: 0 }); } return; }
  if ((a = c("[data-del]"))) { gravaSalvos(salvos().filter((_, i) => i !== +a.dataset.del)); return render(); }
  if (c("#pciBack")) { step--; return render(); }
  if (c("#pciMonGo")) { if (!st.mres) return; st.mon = st.mres; step++; render(); return toTop(); }
  if (c("#pciGo")) { step++; render(); return toTop(); }
  if ((a = c(".it[data-i]"))) { const k = a.dataset.i; if (k !== "pc") { st.itens[k] = !st.itens[k]; render(); } return; }
  if ((a = c(".gm"))) { st.gmodo = a.dataset.g; return render(); }
  if ((a = c(".gx"))) { st[a.dataset.k] = a.dataset.k === "gfut" ? +a.dataset.v : a.dataset.v; return render(); }
  if ((a = c(".mf"))) { st[a.dataset.k] = a.dataset.v; return render(); }
  if ((a = c(".opt[data-v]"))) {
    const v = a.dataset.v;
    st[curQ.k] = isNaN(+v) ? v : +v;
    if (curQ.k === "pag" && v === "misto") { render(); const r = document.getElementById("pciParc"); if (r) r.focus(); return; }
    step++; render(); toTop();
  }
});
app.addEventListener("input", (e) => {
  if (e.target.id === "pciParc") {
    st.parc = +e.target.value;
    const o = document.getElementById("pciMx");
    if (o) o.outerHTML = mistoInfo();
    e.target.style.setProperty("--v", e.target.value + "%");
  }
});

/* =====================================================================
   JANELA DA CURVA DE PREÇO (histórico de exemplo gerado a partir das estatísticas da peça)
   ===================================================================== */
const allParts = () => [].concat(...Object.values(P));
function hist(it) {
  let r = hsh(it.n);
  const rnd = () => ((r = (r * 1664525 + 1013904223) >>> 0) / 4294967296);
  const out = [];
  for (let i = 0; i < 30; i++) out.push(Math.round(Math.max(it.lo, Math.min(it.p75 * 1.04, it.med * (0.95 + rnd() * 0.12)))));
  out[2 + Math.floor(rnd() * 24)] = it.lo;
  out[29] = Math.round(it.p);
  return out;
}
function abreCurva(rid) {
  const it = allParts().find((x) => x.rid === rid);
  if (!it) return;
  const old = document.getElementById("pciCv");
  if (old) old.remove();
  const w = document.createElement("div");
  w.id = "pciCv"; w.className = "cvm"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true");
  const H = hist(it), W = 600, HH = 230, ml = 8, mr = 8, mt = 26, mb = 26;
  const lo = Math.min(...H) * 0.97, hi = Math.max(...H) * 1.03;
  const X = (i) => ml + ((W - ml - mr) * i) / 29, Y = (v) => mt + (HH - mt - mb) * (1 - (v - lo) / (hi - lo));
  const path = H.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1)).join(" ");
  const mi = H.indexOf(Math.min(...H));
  const d0 = new Date(HOJE.getTime() - 29 * 864e5);
  const dt = (i) => { const d = new Date(d0.getTime() + i * 864e5); return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0"); };
  const alvo = r50(it.p25);
  const ver = it.p <= alvo ? `O preço de hoje (${R(it.p)}) está abaixo do alvo. Se aparecer nesse valor, pode pegar.` : `Preço bom aqui é abaixo de ${R(alvo)}. No período já passou por ${R(it.lo)}.`;
  w.innerHTML = `<div class="cvb"><button class="cvx" aria-label="Fechar" type="button">×</button>
  <div class="cvh"><div><b>${esc(it.n)}</b><small>Menor preço de cada dia · últimos 30 dias · dados de exemplo</small></div></div>
  <div class="cvt"><div><small>Último preço</small><b>${R(it.p)}</b><span>${dia(it.d)} · ${esc(it.loja)}</span></div><div><small>Menor preço</small><b style="color:var(--okt)">${R(it.lo)}</b><span>${dt(mi)}</span></div><div><small>Preço-alvo</small><b style="color:var(--act)">${R(alvo)}</b><span>${it.np} ofertas no mês</span></div></div>
  <div class="cvg"><svg viewBox="0 0 ${W} ${HH}" role="img" aria-label="Curva de preço de ${esc(it.n)}"><defs><linearGradient id="cvgr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c084fc" stop-opacity=".45"/><stop offset="1" stop-color="#c084fc" stop-opacity="0"/></linearGradient></defs>
    <line x1="${ml}" x2="${W - mr}" y1="${Y(alvo)}" y2="${Y(alvo)}" stroke="var(--act)" stroke-width="1.5" stroke-dasharray="2 5"/><text x="${ml + 4}" y="${Y(alvo) - 6}" fill="var(--act)" font-size="12">alvo ${R(alvo)}</text>
    <path d="${path} L${X(29)} ${HH - mb} L${X(0)} ${HH - mb} Z" fill="url(#cvgr)"/><path d="${path}" fill="none" stroke="var(--ac)" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="${X(mi)}" cy="${Y(H[mi])}" r="5" fill="var(--ok)" stroke="var(--s1)" stroke-width="2"/><text x="${Math.min(Math.max(X(mi), 40), W - 40)}" y="${Y(H[mi]) + 18}" text-anchor="middle" fill="var(--okt)" font-size="12" font-weight="700">${R(H[mi])}</text>
    <text x="${ml}" y="${HH - 8}" fill="var(--dim)" font-size="11">${dt(0)}</text><text x="${W - mr}" y="${HH - 8}" text-anchor="end" fill="var(--dim)" font-size="11">hoje</text>
    <line class="cvcx" x1="0" x2="0" y1="${mt - 6}" y2="${HH - mb}" stroke="var(--dim)" opacity="0"/><circle class="cvcd" r="4" fill="var(--ac)" stroke="var(--s1)" stroke-width="2" opacity="0"/></svg><div class="cvtip" style="display:none"></div></div>
  <p class="cvv">${ver}</p><div class="cvf"><span>Série de demonstração: troque pela sua fonte de preços.</span>${BRAND.radar ? `<a href="${esc(BRAND.radar)}" target="_blank" rel="noopener">Abrir o histórico completo ↗</a>` : ""}</div></div>`;
  document.body.appendChild(w);
  requestAnimationFrame(() => w.classList.add("on"));
  const fecha = () => { w.classList.remove("on"); setTimeout(() => w.remove(), 160); document.removeEventListener("keydown", k); };
  const k = (e) => { if (e.key === "Escape") fecha(); };
  document.addEventListener("keydown", k);
  w.addEventListener("click", (e) => { if (e.target === w || e.target.closest(".cvx")) fecha(); });
  const svg = w.querySelector("svg"), tip = w.querySelector(".cvtip"), cx = w.querySelector(".cvcx"), cd = w.querySelector(".cvcd");
  const mv = (e) => {
    const r = svg.getBoundingClientRect(), ex = (((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width) * W;
    const i = Math.max(0, Math.min(29, Math.round(((ex - ml) / (W - ml - mr)) * 29)));
    cx.setAttribute("x1", X(i)); cx.setAttribute("x2", X(i)); cx.setAttribute("opacity", ".5");
    cd.setAttribute("cx", X(i)); cd.setAttribute("cy", Y(H[i])); cd.setAttribute("opacity", "1");
    tip.innerHTML = `${dt(i)} · <b>${R(H[i])}</b>`; tip.style.display = "block";
    tip.style.left = Math.min(Math.max((X(i) / W) * r.width, 50), r.width - 50) + "px";
  };
  const out = () => { tip.style.display = "none"; cx.setAttribute("opacity", "0"); cd.setAttribute("opacity", "0"); };
  svg.addEventListener("mousemove", mv); svg.addEventListener("touchstart", mv, { passive: true }); svg.addEventListener("touchmove", mv, { passive: true }); svg.addEventListener("mouseleave", out);
  w.querySelector(".cvx").focus();
}

/* =====================================================================
   TEXTOS (com variação para não ficar repetitivo)
   ===================================================================== */
const FR = {
  abre_fps: [
    "Seu foco é <b>competitivo</b>, então priorizei FPS alto e estável, que é o que ganha partida.",
    "Para jogo competitivo o que manda é taxa de quadros estável. Montei o PC em cima disso: processador com folga e placa de vídeo na medida.",
  ],
  abre_aaa: [
    "Você curte <b>campanha e mundo aberto</b>, então o dinheiro foi para a placa de vídeo: é ela que segura o gráfico alto.",
    "Jogo pesado pede <b>placa de vídeo forte</b>. Coloquei o peso do orçamento nela, sem deixar o processador virar gargalo.",
  ],
  abre_mix: [
    "Você joga de tudo um pouco, então montei um PC <b>equilibrado</b>: nenhuma peça sobrando e nenhuma segurando as outras.",
    "Para quem alterna entre competitivo e modo história, o melhor é o <b>equilíbrio</b>. É o que eu priorizei aqui.",
  ],
  dupla: [
    "<b>{cpu}</b> + <b>{gpu}</b> é a dupla que melhor entrega em {res} com esse orçamento.",
    "A combinação <b>{cpu}</b> com <b>{gpu}</b> é a que mais rende em {res} pelo valor que você separou.",
  ],
  acc: [
    "Do seu orçamento de {orc}, separei <b>{acc}</b> para {oq}. O resto foi para o PC.",
    "{oq} entram na mesma conta: <b>{acc}</b> do total. O PC ficou com o restante.",
  ],
  why_cpu: ["É o cérebro do PC e define quanto a placa de vídeo consegue render.", "Aqui está o equilíbrio entre preço, núcleos e desempenho por núcleo em jogo."],
  why_gpu: ["É a peça que mais pesa em FPS. Escolhi a que fecha com o resto sem estourar o orçamento.", "Entre as placas que cabem no valor, essa é a que mais entrega na resolução que você usa."],
  why_mobo: ["Evitei uma placa básica demais só para baixar o total: a base fica pronta para um processador melhor depois.", "Placa certa para o processador, com VRM à altura e espaço para crescer."],
  why_ram: ["Dois pentes, sempre: dual channel é o que entrega o desempenho que o processador promete.", "16GB em dual channel já seguram jogo com tranquilidade."],
  why_ssd: ["NVMe: carregamento rápido de jogos e programas. Dá para colocar um segundo SSD depois.", "Armazenamento rápido sem pagar por velocidade que o jogo não usa."],
  why_psu: ["A fonte é a peça mais esquecida e a que mais dá problema quando é ruim. Essa é confiável.", "Fonte com certificação e folga de potência: protege o PC e prepara upgrades."],
  why_cool: ["Esse processador esquenta mais que um de entrada, então um bom cooler mantém tudo silencioso.", "Refrigeração dimensionada para o processador: nem sobra, nem falta."],
  why_case: ["Ventilação boa e preço baixo. Gabinete não dá FPS.", "Espaço para as peças, fluxo de ar decente e visual que não envergonha."],
  why_mon: ["Resolução e taxa de atualização na medida da placa de vídeo escolhida.", "Monitor combinando com o PC: de nada adianta uma placa forte numa tela fraca."],
  why_per: ["Periférico bom e sem exagero: o dinheiro principal continua no PC.", "Escolhi o que tem melhor custo-benefício dentro da faixa."],
};
const usadas = {};
function T(key, V) {
  const pool = FR[key] || [];
  if (!pool.length) return "";
  let f = pick(pool);
  if (pool.length > 1 && f === usadas[key]) f = pick(pool.filter((x) => x !== usadas[key]));
  usadas[key] = f;
  return f.replace(/\{(\w+)\}/g, (m, k) => (V && V[k] !== undefined ? V[k] : m));
}

/* =====================================================================
   COMPONENTES DO RESULTADO
   ===================================================================== */
function selo(it) {
  if (it.p <= it.lo * 1.01 && it.np >= 4) return ["hot", "menor preço do mês"];
  if (it.p < it.p25) return ["ok", "abaixo do normal"];
  if (it.p > it.p75 * 1.02) return ["hi", "acima do normal hoje"];
  return ["mid", "no preço normal"];
}
function pbox(it, preco, sub, cat) {
  const sl = selo(it), id = idade(it);
  return `<div class="pbox"><div class="ph">${pic(cat)}<span class="sl ${sl[0]}">${sl[1]}</span></div>
  <div class="pi"><div class="pp">${R2(preco)}</div><div class="ps">${sub || esc(it.loja) + " · " + dia(it.d)}</div><div class="age ${id <= 2 ? "new" : ""}">${id === 0 ? "postado hoje" : id === 1 ? "postado ontem" : "postado há " + id + " dias"}</div>
  ${it.cup ? `<button class="cupb" data-c="${esc(it.cup)}" type="button" title="Copia o cupom">${esc(it.cup)}</button>` : ""}
  ${it.url ? `<a class="btn buy" href="${esc(it.url)}" target="_blank" rel="noopener sponsored">${esc(it.loja)} ↗</a>` : `<span class="btn buy off" title="Dados de exemplo: sem link de oferta">${esc(it.loja)} · exemplo</span>`}
  <div class="vps"><a class="vp" href="#" data-rcv="${esc(it.rid)}">${IC.chart}ver a curva</a></div></div></div>`;
}
function termo(it) {
  const lo = it.lo, hi = Math.max(it.p75 * 1.12, it.p * 1.03, it.med * 1.12, lo * 1.2), w = (v) => Math.max(0, Math.min(100, ((v - lo) / (hi - lo)) * 100));
  return `<div class="tm"><div class="tml"><span>Preço no último mês</span><span>${it.np} ofertas</span></div>
  <div class="tmb"><i class="nz" style="left:${w(it.p25)}%;width:${Math.max(3, w(it.p75) - w(it.p25))}%"></i><i class="pt" style="left:${w(it.p)}%"></i></div>
  <div class="tml"><span>menor ${R(lo)}</span><span>faixa normal ${faixa(it.p25, it.p75)}</span></div></div>`;
}
const ficha = (specs) => (specs && specs.length ? `<div class="fc">${specs.filter(Boolean).map((x) => `<span>${x}</span>`).join("")}</div>` : "");
const meter = (label, v) => `<div class="mt"><span>${label}</span><div><i style="width:${Math.round(Math.max(0.04, Math.min(1, v)) * 100)}%"></i></div></div>`;
const norte = (it, fx, desc) => `${desc ? desc + ". " : ""}Normal no mês: <b>${faixa(fx[0], fx[1])}</b>. Abaixo de <b>${R(r50(it.p25))}</b> é compra.`;
function card(cat, k, nome, preco, it, nortetxt, why, sub, extra, specs, mtr) {
  return `<div class="part"><div class="pl"><div class="k">${k}</div><div class="n">${esc(nome)}</div>${ficha(specs)}
  <div class="norte"><b>Norte:</b> ${nortetxt}</div><div class="why">${why}</div><button class="mais" type="button">mais detalhes ▾</button>
  <div class="det">${mtr || ""}${extra ? `<div class="xtra">${extra}</div>` : ""}${termo(it)}</div></div>${pbox(it, preco, sub, cat)}</div>`;
}
function cardSem(k, nome, nortetxt, why, tag) {
  return `<div class="part"><div class="pl"><div class="k">${k}</div><div class="n">${esc(nome)}</div><div class="norte"><b>Norte:</b> ${nortetxt}</div><div class="why">${why}</div></div>
  <div class="pbox nobox"><div class="pi"><div class="pp">R$ 0,00</div><div class="ps">${tag}</div></div></div></div>`;
}
const gpuNear = (name, dir) => {
  const L = Object.keys(GPU).map((n) => ({ n, g: GPU[n], it: (P.gpu || []).find((x) => x.n === n) })).filter((x) => x.it).sort((a, b) => a.g.i - b.g.i || a.it.p - b.it.p);
  const i = L.findIndex((x) => x.n === name), me = L[i];
  if (!me) return null;
  if (dir > 0) { for (let j = i + 1; j < L.length; j++) if (L[j].g.i >= me.g.i * 1.08 && L[j].it.p > me.it.p) return L[j]; }
  else { for (let j = i - 1; j >= 0; j--) if (L[j].g.i <= me.g.i * 0.95 && L[j].it.p < me.it.p) return L[j]; }
  return null;
};
const mapaHTML = () => `<div class="mapabox">${IC.map.replace("<svg", '<svg class="mp-ill"')}
  <div class="mp-t"><b>Isto aqui é o seu MAPA, não um carrinho de compras.</b>
  <span>As ofertas abaixo são as do catálogo desta página. Oferta acaba rápido, e algumas já podem ter expirado. Mas pelo histórico, <b>a chance de você pegar essas peças nesses preços é grande</b>: elas costumam voltar.</span>
  <ol><li><b>Guarde esse mapa</b> (PDF ou link)</li><li><b>Entre no canal de ofertas</b></li><li><b>Compre cada peça quando ela bater o preço do norte</b>, até montar igualzinho</li></ol>
  <div class="mp-c"><a class="wa" href="${esc(BRAND.whatsapp || "#")}" target="_blank" rel="noopener">${IC.wa}WhatsApp</a><a class="tg" href="${esc(BRAND.telegram || "#")}" target="_blank" rel="noopener">${IC.tg}Telegram</a><span class="old">${esc(BRAND.siteOfertas)}</span></div></div></div>`;
const canaisHTML = () => `<div class="ch"><div class="chb"><h4>Ofertas no seu celular</h4><p>As peças desse PC aparecem lá primeiro, com cupom e link pronto.</p>
  <div class="chr"><a class="wa" href="${esc(BRAND.whatsapp || "#")}" target="_blank" rel="noopener">${IC.wa}<span><small>GRÁTIS</small>Grupo do WhatsApp</span></a><a class="tg" href="${esc(BRAND.telegram || "#")}" target="_blank" rel="noopener">${IC.tg}<span><small>SAI PRIMEIRO AQUI</small>Canal do Telegram</span></a></div></div>
  <a class="rd" href="${esc(BRAND.radar || "#")}" target="_blank" rel="noopener"><div class="rdi">${IC.radar}</div><div><h4>Radar de preços</h4><p>Veja a curva de preço de cada peça e saiba se a oferta é boa mesmo.</p><em>Abrir o Radar →</em></div></a></div>`;

/* =====================================================================
   RESULTADO
   ===================================================================== */
function result() {
  let b = setup(st), sub = null;
  if (!b) {
    for (let o = st.orc + 250; o <= st.orc + 6000; o += 250) {
      const t = setup(Object.assign({}, st, { orc: o }));
      if (t) { b = t; sub = { de: st.orc, para: o }; break; }
    }
  }
  const s = sub ? Object.assign({}, st, { orc: sub.para }) : st;
  const aq = s.vis !== "perf";
  const mons = { fhd: "Full HD", qhd: "QHD", uhd: "4K", auto: "monitor: " + BRAND.persona + " indica" };
  const chips = `<div class="chips">${[
    R(st.orc) + " · " + ["PC", st.itens.mon && "monitor", st.itens.kb && "teclado", st.itens.mouse && "mouse", st.itens.head && "headset"].filter(Boolean).join(" + "),
    st.gmodo === "igpu" ? "vídeo integrado" : st.gmodo === "dgpu" ? "com placa de vídeo" : "",
    s.pag === "cartao" ? "cartão" : s.pag === "misto" ? `${100 - s.parc}% PIX + ${s.parc}% cartão` : "PIX",
    { fps: "FPS/BR", aaa: "AAA", mix: "de tudo" }[s.jogo],
    (mons[s.mon] || "") + (s.mhz && s.mhz !== "auto" ? " " + { 60: "60/75Hz", 144: "144Hz+", 200: "200Hz+" }[s.mhz] : "") + (st.itens.mon && s.mpan && s.mpan !== "auto" ? " " + s.mpan : ""),
    { auto: "plataforma: " + BRAND.persona + " decide", am4: "AM4", am5: "AM5" }[s.plat],
    { perf: "performance", equil: "equilíbrio", estetica: "estética" }[s.vis],
    s.net === "wifi" ? "Wi-Fi" : "cabo",
  ].filter(Boolean).map((x) => `<span class="chip">${x}</span>`).join("")}<button class="lnk" id="pciRedo" type="button">refazer ↺</button></div>`;

  if (!b) {
    let minimo = 0;
    for (let o = s.orc + 250; o <= s.orc + 4000; o += 250) if (setup(Object.assign({}, s, { orc: o }))) { minimo = o; break; }
    const alto = s.mon === "qhd" || s.mon === "uhd" || s.mres === "qhd" || s.mres === "uhd";
    app.innerHTML = head(false) + chips + `<div class="raio"><h3>Não fechou</h3>${minimo ? `<p>Com essas escolhas, o mínimo para fechar tudo hoje é uns <b>${R(minimo)}</b>.</p>` : ""}${alto ? `<p>Para QHD e 4K eu não monto com placa de vídeo de 8GB: precisa de 12GB ou 16GB, e isso pesa no orçamento.</p>` : ""}<p>Volte e mude uma escolha: diminua a resolução, tire um periférico, ou use o vídeo integrado.</p></div><button class="opt go novo" id="pciRedo2" type="button"><b>${IC.redo}Refazer</b></button>`;
    return;
  }

  const C = CPU[b.cpu], G = b.apu ? { i: C.ig, v: 0, w: 500 } : GPU[b.gpu];
  const VI = C.apu || "Radeon básica";
  const GN = b.apu ? "vídeo integrado " + VI : b.gpu;
  const FUT = b.fut, sm = b.res, A = b.acc || {};
  const ramT = b.pl === "AM4" ? "DDR4" : "DDR5";
  const sobra = s.orc - b.geral;
  const ssT = b.ss.kind === "500" ? "500GB" : b.ss.kind === "2t" ? "2TB" : "1TB";
  const mapa = `${b.cpu} + ${GN} + ${b.ram}GB ${ramT} + SSD ${ssT} + fonte ${b.ps.it.a.w}W` + (A.mon ? ` + monitor ${{ fhd: "Full HD", qhd: "QHD", uhd: "4K" }[A.mon.res]}` : "") + (A.kb || A.mouse || A.head ? " + periféricos" : "");
  const resTxt = { fhd60: "Full HD", fhd: "Full HD de alta taxa", qhd: "QHD", uhd: "4K" }[sm] || "Full HD";

  let acima = "";
  if (sub) {
    const mot = [];
    if ((b.res === "uhd" || b.res === "qhd") && !b.apu) mot.push(`para ${b.res === "uhd" ? "4K" : "QHD"} a placa de vídeo precisa ter <b>12GB ou 16GB</b> (8GB eu não indico)`);
    if (st.itens.mon || st.itens.kb || st.itens.mouse || st.itens.head) mot.push(`o monitor${st.itens.kb || st.itens.mouse || st.itens.head ? " e os periféricos" : ""} entram na mesma conta`);
    if (s.plat === "am5" || b.pl === "AM5") mot.push("no AM5 a memória DDR5 ainda está cara");
    if (s.vis === "estetica") mot.push("o visual caprichado (water cooler e gabinete) custa um pouco mais");
    if (s.pag !== "pix") mot.push("guardei a margem do parcelado");
    acima = `<div class="acima"><b>${IC.warn}Com ${R(sub.de)} essa proposta não fecha.</b><span>Para entregar o que você pediu${mot.length ? ", porque " + mot.join(", ") : ""}, o PC certo fica em <b>${R(b.geral)}</b> (uns ${R(b.geral - sub.de)} a mais). Montei ele abaixo: é esse o caminho que eu indicaria. Se o valor não der, volte e mude uma escolha (ex.: Full HD, tirar um periférico ou vídeo integrado).</span></div>`;
  }

  /* ----- Raio-X ----- */
  const raio = [T("abre_" + (s.jogo || "mix"))];
  if (b.apu && !C.apu) raio.push(`O coração da máquina é o <b>${b.cpu}</b>, ${C.d}.`);
  else raio.push(T("dupla", { cpu: b.cpu, gpu: GN, res: resTxt }));
  if (b.accTot > 0) {
    const oq = [A.mon && "monitor", A.kb && "teclado", A.mouse && "mouse", A.head && "headset"].filter(Boolean);
    raio.push(T("acc", { orc: R(s.orc), acc: R(b.accTot), oq: oq.length > 1 ? oq.slice(0, -1).join(", ") + " e " + oq[oq.length - 1] : oq[0] }));
  }
  if (b.apu && s.gmodo === "igpu") {
    raio.push(C.apu ? `Fui de <b>${b.cpu}</b>, que tem o vídeo integrado <b>${C.apu}</b>: roda CS2, Valorant, Fortnite e LoL no gráfico baixo, em Full HD. A plataforma AM5 e a fonte já ficam prontas para a placa de vídeo.` : `Fui de <b>${b.cpu}</b>: processador forte agora, com um vídeo básico só para ligar a tela. Jogar de verdade só com a placa, então esse PC é para quem vai comprar a placa de vídeo <b>logo na sequência</b>.`);
    if (FUT) raio.push(`Para o upgrade, com até ${R(+s.gfut)} a indicação hoje é a <b>${FUT.n}</b> (uns ${R(FUT.it.p)}). Ela não entra no total de agora, e a fonte já foi escolhida para aguentá-la.`);
    else if (+s.gfut > 0) {
      const mn = Object.keys(GPU).map((n) => ({ n, g: GPU[n], it: (P.gpu || []).find((x) => x.n === n) })).filter((x) => x.it && !((b.res === "qhd" || b.res === "uhd") && x.g.v <= 8)).sort((a, c) => a.it.p - c.it.p)[0];
      raio.push(`Com até ${R(+s.gfut)} não há placa de vídeo que eu indique para ${b.res === "uhd" ? "4K" : b.res === "qhd" ? "QHD" : "esse PC"}. ${mn ? `A de entrada certa hoje é a <b>${mn.n}</b>, uns ${R(mn.it.p)}: é por aí que você deve mirar.` : ""}`);
    } else raio.push("Você escolheu ficar no integrado por enquanto. Quando quiser a placa de vídeo, a plataforma já está pronta: é só encaixar.");
  } else if (b.apu) raio.push(`Fui de <b>${b.cpu}</b> com vídeo integrado <b>${VI}</b>, que já joga leve e deixa o caminho aberto para uma placa depois.`);
  raio.push(b.pl === "AM5"
    ? "Fomos de <b>AM5</b>: plataforma nova, que recebe processadores futuros sem trocar a placa-mãe."
    : `Fomos de <b>AM4</b>${s.plat === "auto" ? ", depois de comparar com o AM5 nos preços de hoje" : ""}: rende mais desempenho por real porque a memória DDR4 é bem mais barata que a DDR5.`);
  if (s.net === "wifi" && !b.wifi) raio.push("Não coube uma placa-mãe com Wi-Fi sem perder desempenho. Use um adaptador USB (dongle): é barato e resolve.");
  if ((b.res === "qhd" || b.res === "uhd") && !b.apu) raio.push(`Em ${b.res === "uhd" ? "4K" : "QHD"} escolhi uma placa com mais de 8GB de memória de vídeo, para não faltar VRAM nos jogos atuais.`);
  if (s.pag !== "pix") raio.push(`Como vai ser no cartão, deixei uma margem: fechou em <b>${R(b.geral)}</b> com preço de oferta, e o resto é para absorver o parcelamento.`);
  raio.push(sobra >= 0 ? `No fim sobraram <b>${R(sobra)}</b> do seu orçamento. Eles ficam de reserva para uma oferta que apareça acima do norte.` : `O PC ficou <b>${R(-sobra)}</b> acima do orçamento porque um gabinete decente é obrigatório nessa faixa.`);

  /* ----- cards ----- */
  const parts = [];
  const ci = b.cI, wBase = Math.min(1, C.g / 150);
  parts.push(card("cpu", "Processador", b.cpu, ci.p, ci, norte(ci, [ci.p25, ci.p75], C.d), T("why_cpu"), "", C.x3d && s.jogo !== "fps" ? "O 3D V-Cache rende mais em FPS competitivo; aqui ele entrou porque cabia sem tirar da placa de vídeo." : "", [C.c + " núcleos / " + C.c * 2 + " threads", C.pl, C.x3d ? "3D V-Cache" : ""], meter("Força em jogos", wBase) + meter("Trabalho pesado", Math.min(1, (C.c * (C.pl === "AM5" ? 1.15 : 1)) / 13))));
  if (b.apu) {
    parts.push(cardSem("Placa de vídeo", "Vídeo integrado " + VI, FUT ? `Upgrade planejado: <b>${FUT.n}</b>, uns <b>${R(FUT.it.p)}</b>.` : "Sem placa dedicada por enquanto.", C.apu ? "O vídeo integrado da série G dá conta de jogos leves e competitivos em gráfico baixo." : "Vídeo básico só para ligar a tela. A placa de vídeo vem logo depois.", "no processador"));
  } else {
    const up = gpuNear(b.gpu, 1), dn = gpuNear(b.gpu, -1);
    const bits = [];
    if (up) bits.push(`<b>Quer esticar?</b> A ${up.n} custa ${R(up.it.p - b.gI.p)} a mais e entrega uns ${Math.round((up.g.i / G.i - 1) * 100)}% a mais.`);
    if (dn) bits.push(`<b>Quer economizar?</b> A ${dn.n} custa ${R(b.gI.p - dn.it.p)} a menos, mas perde uns ${Math.round((1 - dn.g.i / G.i) * 100)}% de desempenho.`);
    const gv = G.v ? G.v + "GB" : "";
    parts.push(card("gpu", "Placa de vídeo", b.gpu, b.gI.p, b.gI, norte(b.gI, [b.gI.p25, b.gI.p75], `O alvo é a <b>${b.gpu}</b>, não a marca. Qualquer modelo dessa placa na faixa serve`), T("why_gpu"), "", bits.join(" ") + ' <span class="old">(desempenho relativo em 1080p, tabela do catálogo)</span>', [b.gpu, gv && gv + " " + (G.mem || "").replace(/^GDDR\d\w* ?/, "VRAM "), G.pcie, G.tdp ? G.tdp + "W · fonte " + G.w + "W" : "", resTxt], meter("Desempenho", (G.i || 0) / 240)));
  }
  const mo = b.mobo.it;
  parts.push(card("mobo", "Placa-mãe", mo.n, b.mobo.preco, mo, norte(mo, b.mobo.fx, `Chipset <b>${mo.a.chip}</b> (${mo.a.pl}, ${ramT})${mo.a.wifi ? ", <b>com Wi-Fi</b>" : ""}`), T("why_mobo"), "", "", [mo.a.chip, mo.a.pl, mo.a.size, ramT, mo.a.wifi ? "Com Wi-Fi" : "Sem Wi-Fi"]));
  parts.push(card("ram", "Memória", b.rr.it.n.replace(/ DDR\d/, ""), b.rr.preco, b.rr.it, norte(b.rr.it, b.rr.fx, `Kit de <b>${b.ram}GB ${ramT}</b>, sempre em dois pentes (dual channel)`), T("why_ram"), "", "", [b.ram + "GB", ramT, b.rr.it.a.mhz + "MHz", "dual channel (2 pentes)"]));
  parts.push(card("ssd", "SSD", b.ss.it.n, b.ss.preco, b.ss.it, norte(b.ss.it, b.ss.fx, `SSD <b>NVMe ${ssT}</b>${b.ss.kind === "500" ? ": o ideal é 1TB, mas aqui preferi não tirar da placa de vídeo nem do processador" : ""}`), T("why_ssd"), "", "", [ssT, "NVMe Gen" + b.ss.it.a.gen]));
  const ps = b.ps.it;
  parts.push(card("psu", "Fonte", ps.n, b.ps.preco, ps, norte(ps, b.ps.fx, `Fonte <b>${ps.a.w}W ${ps.a.cert}</b>${b.fut ? ", dimensionada para a placa do upgrade" : b.ps.w < ps.a.w ? ": prepara upgrades de placa de vídeo sem trocar a fonte" : ""}`), T("why_psu"), "", "", [ps.a.w + "W", ps.a.cert, ps.a.mod ? "Modular" : "Não modular"]));
  if (b.co.box) parts.push(cardSem("Refrigeração", "Cooler box", "O cooler que acompanha o processador dá conta desse modelo.", "Sem gastar nada agora; troque depois se quiser menos barulho.", "incluso no processador"));
  else parts.push(card("cooler", "Refrigeração", b.co.it.n, b.co.preco, b.co.it, norte(b.co.it, b.co.fx, b.co.wc ? "Water cooler de <b>360mm</b>: esse processador esquenta e pede radiador grande" : "Air cooler de torre. Esse processador é tranquilo de refrigerar"), T("why_cool"), "", "", [b.co.wc ? "Water cooler 360" : "Air cooler"]));
  const ca = b.ca.it;
  parts.push(card("case", "Gabinete", ca.n, b.ca.preco, ca, norte(ca, b.ca.fx, `${ca.a.tam} que aceita placa-mãe <b>${ca.a.mobo.filter((x) => x !== "ITX").join("/")}</b>, radiador até <b>${ca.a.rad}mm</b> e placa de vídeo de até <b>${ca.a.gpu}mm</b>`), T("why_case"), "", "", [ca.a.tam, "radiador até " + ca.a.rad + "mm", "GPU até " + ca.a.gpu + "mm", "cooler até " + ca.a.ar + "mm"]));

  let futCard = "";
  if (FUT) futCard = card("gpu", "Placa de vídeo (depois)", FUT.n, FUT.it.p, FUT.it, norte(FUT.it, [FUT.it.p25, FUT.it.p75], `Com até ${R(+s.gfut)}, a melhor que cabe hoje é a <b>${FUT.n}</b>`), "Não entra no total de agora. Quando for comprar, siga o norte dela.", "", "", [FUT.n, FUT.g.v + "GB", "fonte " + FUT.g.w + "W"]);

  const accCards = [];
  const perTxt = T("why_per");
  if (A.mon) {
    const m = A.mon.it.a;
    accCards.push(card("mon", "Monitor", A.mon.it.n, A.mon.preco, A.mon.it, norte(A.mon.it, A.mon.fx, `Monitor <b>${{ fhd: "Full HD", qhd: "QHD", uhd: "4K" }[m.res]} ${m.hz}Hz</b>, ${m.size}", painel ${m.panel}`), T("why_mon"), "", A.mon.relax ? `<b>Não achei exatamente o que você pediu em ${A.mon.relax === "painel" ? "painel" : A.mon.relax === "taxa" ? "taxa de atualização" : "tamanho"}.</b> Mostrei o mais próximo.` : "", [{ fhd: "Full HD", qhd: "QHD", uhd: "4K" }[m.res], m.hz + "Hz", m.size + '"', m.panel]));
  }
  if (A.mouse) accCards.push(card("mouse", "Mouse", A.mouse.it.n, A.mouse.preco, A.mouse.it, norte(A.mouse.it, A.mouse.fx, A.mouse.semfio ? "Mouse <b>sem fio</b>: é onde o fio mais atrapalha" : "Mouse com sensor bom e leve. O sem fio não coube agora; dá para trocar depois"), perTxt, "", "", [A.mouse.semfio ? "Sem fio" : "Com fio"]));
  if (A.kb) accCards.push(card("kb", "Teclado", A.kb.it.n, A.kb.preco, A.kb.it, norte(A.kb.it, A.kb.fx, "Teclado mecânico de entrada, com fio: não precisa pagar por wireless"), perTxt, "", "", ["Mecânico", "Com fio"]));
  if (A.head) accCards.push(card("head", "Headset", A.head.it.n, A.head.preco, A.head.it, norte(A.head.it, A.head.fx, A.head.semfio ? "Headset <b>sem fio</b> com microfone" : "Headset confortável com microfone. O sem fio não coube agora"), perTxt, "", "", [A.head.semfio ? "Sem fio" : "Com fio", "Microfone"]));

  const lk = (l) => (l[3] && l[3].rid ? `<a class="tl" href="#" data-rcv="${esc(l[3].rid)}">${esc(l[1])} ↗</a>` : `<span class="old">${esc(l[1])}</span>`);
  const linhas = [["Processador", b.cpu, b.cI.p, b.cI], ["Placa de vídeo", GN, b.gI.p, b.apu ? null : b.gI], ["Placa-mãe", mo.n, b.mobo.preco, mo], ["Memória", "2x" + b.ram / 2 + "GB " + ramT, b.rr.preco, b.rr.it], ["SSD", b.ss.it.n, b.ss.preco, b.ss.it], ["Fonte", ps.n, b.ps.preco, ps], ["Refrigeração", b.co.box ? "cooler box" : b.co.it.n, b.co.preco, b.co.it], ["Gabinete", ca.n, b.ca.preco, ca]];
  const linhasAcc = [A.mon && ["Monitor", A.mon.it.n, A.mon.preco, A.mon.it], A.kb && ["Teclado", A.kb.it.n, A.kb.preco, A.kb.it], A.mouse && ["Mouse", A.mouse.it.n, A.mouse.preco, A.mouse.it], A.head && ["Headset", A.head.it.n, A.head.preco, A.head.it]].filter(Boolean);
  const pct = Math.min(100, (b.geral / s.orc) * 100);

  /* compatibilidade */
  const sp = ca.a, compat = [];
  compat.push(`Processador ${b.pl} na placa-mãe ${mo.a.chip} (${mo.a.pl})`);
  compat.push(`Memória ${ramT}: é o tipo que essa placa-mãe usa, ${b.ram / 2}GB em cada um dos dois pentes`);
  compat.push(`Placa-mãe ${mo.a.size} cabe no gabinete ${sp.tam} (aceita ${sp.mobo.filter((x) => x !== "ITX").join("/")})`);
  compat.push(b.co.box ? "Cooler box acompanha o processador, sem problema de altura" : b.co.wc ? `Radiador de 360mm cabe no gabinete (aceita até ${sp.rad}mm)` : `Air cooler cabe no gabinete (até ${sp.ar}mm de altura)`);
  if (!b.apu) compat.push(`Placa de vídeo ${b.gpu} cabe no gabinete (até ${sp.gpu}mm)`);
  compat.push(`Fonte de ${ps.a.w}W para um conjunto que pede ${Math.max(G.w, b.fut ? b.fut.g.w : 0)}W: ${ps.a.w > Math.max(G.w, b.fut ? b.fut.g.w : 0) ? "sobra margem para upgrade" : "na medida"}`);
  compat.push("SSD NVMe M.2 vai direto no slot da placa-mãe, sem cabo");

  const futuro = b.pl === "AM5" ? "Daqui a 1 ou 2 anos o primeiro upgrade é a <b>placa de vídeo</b>. Processador, placa-mãe, memória e fonte já foram escolhidos para você não precisar reconstruir o PC." : b.cpu === "Ryzen 7 5800X3D" ? "Você já está no topo do AM4. O próximo passo, lá na frente, é a <b>placa de vídeo</b>." : "No AM4 o teto é o <b>Ryzen 7 5800X3D</b>. Se um dia quiser mais, primeiro troque a placa de vídeo, depois o processador, sem mexer no resto.";
  let n = 2;
  const secN = () => ++n;
  const accSec = accCards.length ? `<div class="sec">${secN()}. ${A.mon ? (accCards.length > 1 ? "Monitor e periféricos" : "Monitor") : "Periféricos"}</div><div class="parts">${accCards.join("")}</div>` : "";

  app.innerHTML = head(false) + chips + `<div class="hero"><div class="sub">${b.accTot ? "Seu setup completo" : "Seu PC Ideal"}</div><div class="tot">${R(b.geral)}</div>
  <div class="bar"><i style="width:${pct.toFixed(1)}%"></i></div>
  <div class="sub">${sub ? `${R(b.geral - sub.de)} acima do seu orçamento de ${R(sub.de)} · veja o aviso abaixo` : sobra >= 0 ? `${R(sobra)} abaixo do seu orçamento de ${R(s.orc)}` : `${R(-sobra)} acima do seu orçamento de ${R(s.orc)} (explico no Raio-X)`}${s.pag !== "pix" ? " · margem para o parcelado" : ""}</div>
  <div class="mapa">${mapa}</div>
  <div class="sv">${FRAMED ? "" : `<button class="btn" id="pciPdf" type="button">${IC.pdf}Salvar em PDF</button><button class="btn" id="pciLink" type="button">${IC.link}Copiar link do meu PC</button>`}<button class="btn b3d" data-3d="res" type="button">${IC.cube}Ver em 3D</button><button class="btn" data-inicio="1" type="button">${IC.redo}Montar outro PC</button><span class="old">fica salvo neste navegador também</span></div>
  <div class="pdate">Montado em ${new Date().toLocaleDateString("pt-BR")} · ${esc(BRAND.nome)}</div></div>
  ${acima}${mapaHTML()}
  <div class="raio r3d"><h3>Seu PC em 3D</h3><div class="v3 v3in" id="pciV3in"><div class="v3load">Carregando o modelo 3D…</div></div><p class="foot">Arraste para girar, role para aproximar e clique numa peça para destacá-la. <button class="lnk" data-3d="res" type="button">Abrir em tela maior</button></p></div>
  <div class="raio"><h3>1. O Raio-X</h3>${raio.map((p) => `<p>${p}</p>`).join("")}</div>
  <div class="sec">2. A Máquina</div><div class="parts">${parts.join("")}</div>
  ${futCard ? `<div class="sec">Upgrade planejado: placa de vídeo</div><div class="parts fut">${futCard}</div>` : ""}
  ${accSec}
  <div class="raio"><h3>${secN()}. Resumo financeiro</h3><table>${linhas.map((l) => `<tr><td>${l[0]} <span class="old">·</span> ${lk(l)}</td><td>${R2(l[2])}</td></tr>`).join("")}${linhasAcc.length ? `<tr class="st"><td>Subtotal PC</td><td>${R2(b.tot)}</td></tr>${linhasAcc.map((l) => `<tr><td>${l[0]} <span class="old">·</span> ${lk(l)}</td><td>${R2(l[2])}</td></tr>`).join("")}` : ""}<tr class="tt"><td>Total</td><td>${R2(b.geral)}</td></tr></table>
    <p class="foot" style="margin-top:10px">Preços do catálogo de exemplo (últimos 30 dias). Oferta acaba: <b>use o norte de cada peça</b> e acompanhe as ofertas, não compre correndo uma alternativa mais cara.</p></div>
  <div class="raio"><h3>Compatibilidade conferida</h3><ul class="ck">${compat.map((x) => `<li>${IC.ok}${x}</li>`).join("")}</ul></div>
  <div class="raio"><h3>${secN()}. O que eu não faria agora</h3><ul class="ck no">
    <li>${IC.no}Cortar processador ou placa de vídeo para pagar estética ou periférico</li><li>${IC.no}Comprar memória em um pente só: são sempre dois</li>
    <li>${IC.no}${b.pl === "AM4" ? "Pagar DDR5 caro agora sem orçamento para isso" : "Voltar para o AM4 tendo orçamento para AM5"}</li><li>${IC.no}Fonte genérica sem certificação</li></ul>
    <p class="fut-t">${futuro}</p></div>
  <a class="me" href="${esc(BRAND.consultoria || "#")}" target="_blank" rel="noopener"><div class="foto">${AVATAR}</div>
    <div><small>Quer que eu revise pessoalmente?</small><b>REVISE <u>MEU PC</u></b><span>${IC.cal.replace("<svg", '<svg class="cal"')}Esse é o mapa automático. Na consultoria, o seu caso é analisado (inclusive upgrades) e você recebe a configuração final em até 24h.</span><em class="cta">Quero a consultoria →</em></div></a>
  ${canaisHTML()}
  <button class="opt go novo" data-inicio="1" type="button"><b>${IC.redo}Voltar ao início e montar outro PC</b></button>
  <p class="foot">Catálogo de exemplo atualizado em ${dia(DATA.gen)} · Em produção, os links de compra podem ser de afiliado: avise o leitor.</p>
  <div class="barra"><div><small>${b.accTot ? "Setup completo" : "Seu PC"}</small><b>${R(b.geral)}</b></div>${FRAMED ? "" : `<button class="btn" id="pciPdf2" type="button">${IC.pdf}PDF</button>`}<button class="btn" data-inicio="1" type="button">${IC.redo}Novo</button></div>`;
  ult3d = d3({ cpu: b.cI, gpu: b.apu ? null : b.gI, mobo: b.mobo.it, ram: b.rr.it, ssd: b.ss.it, psu: b.ps.it, co: b.co.box ? null : b.co.it, ca: b.ca.it });
  monta3DInline();
  salva({ mapa: `${b.cpu} + ${b.apu ? "integrado" : b.gpu}`, total: Math.round(b.geral), orc: s.orc });
}

/* cliques da tela de resultado */
function resultClick(e) {
  const t = e.target, c = (s) => t.closest(s);
  let a;
  if (c("#pciRedo") || c("#pciRedo2")) return refaz();
  if ((a = c("[data-inicio]"))) { refaz(); return toTop(); }
  if ((a = c(".mais"))) { const pt = a.closest(".part"); pt.classList.toggle("aberto"); a.textContent = pt.classList.contains("aberto") ? "menos detalhes ▴" : "mais detalhes ▾"; return; }
  if (c("#pciPdf") || c("#pciPdf2")) { try { window.print(); } catch (_) {} return; }
  if ((a = c("#pciLink"))) {
    const u = location.href;
    const ok = () => { a.innerHTML = IC.ok + "link copiado"; setTimeout(() => (a.innerHTML = IC.link + "Copiar link do meu PC"), 2500); };
    try { navigator.clipboard.writeText(u).then(ok, ok); } catch (_) { ok(); }
    return;
  }
  if ((a = c(".cupb"))) { const cp = a.dataset.c; try { navigator.clipboard.writeText(cp); } catch (_) {} a.textContent = "✓ copiado"; setTimeout(() => (a.textContent = cp), 2500); }
}

/* =====================================================================
   MODO "EU SEI MONTAR": o usuário escolhe peça por peça e o app confere
   ===================================================================== */
const MM_SECS = [["cpu", "Processador"], ["mobo", "Placa-mãe"], ["ram", "Memória"], ["ssd", "SSD"], ["gpu", "Placa de vídeo"], ["psu", "Fonte"], ["co", "Refrigeração"], ["ca", "Gabinete"]];
const MM_CAT = { cpu: "cpu", mobo: "mobo", ram: "ram", ssd: "ssd", gpu: "gpu", psu: "psu", co: "cooler", ca: "case" };
let MM = { pl: "", f: {} };
(function () { try { const o = JSON.parse(lsGet("pcc_mm") || "null"); if (o && o.f) MM = o; } catch (_) {} })();
const mmGet = () => MM;
const mmSave = () => lsSet("pcc_mm", JSON.stringify(MM));
const mmItem = (sec, nome) => (nome ? (sec === "co" && nome === "__box" ? { n: "Cooler box", p: 0, box: 1, a: {} } : (P[MM_CAT[sec]] || []).find((x) => x.n === nome)) : null);

function mmOpts(sec) {
  const m = mmGet();
  const cpu = mmItem("cpu", m.f.cpu);
  let L = (P[MM_CAT[sec]] || []).slice();
  if (sec === "cpu") L = L.filter((x) => CPU[x.n] && CPU[x.n].pl === m.pl);
  if (sec === "mobo") L = L.filter((x) => x.a.pl === m.pl);
  if (sec === "ram") L = L.filter((x) => x.a.ddr === (m.pl === "AM4" ? 4 : 5));
  L.sort((a, b) => a.p - b.p);
  if (sec === "co") L.unshift({ n: "__box", t: "Cooler box (do processador)", p: 0, a: {}, box: 1 });
  if (sec === "gpu" && cpu && CPU[cpu.n] && (CPU[cpu.n].apu || CPU[cpu.n].igb)) L.unshift({ n: "__igpu", t: CPU[cpu.n].apu ? "Vídeo integrado " + CPU[cpu.n].apu : "Vídeo integrado básico", p: 0, a: {}, igpu: 1 });
  return L;
}
/* motivo que impede a peça (compatibilidade). Retorna '' quando serve */
function mmBloq(sec, o) {
  const m = mmGet(), f = m.f;
  const mobo = mmItem("mobo", f.mobo), ca = mmItem("ca", f.ca), co = mmItem("co", f.co), gpuN = f.gpu;
  if (sec === "ca" && mobo && !o.a.mobo.includes(moboTam(mobo))) return "não aceita placa-mãe " + moboTam(mobo);
  if (sec === "ca" && co && co.a && co.a.tipo === "water" && o.a.rad < co.a.rad) return "radiador de " + co.a.rad + "mm não cabe";
  if (sec === "ca" && co && co.a && co.a.tipo === "air" && o.a.ar < co.a.h) return "cooler de " + co.a.h + "mm não cabe";
  if (sec === "ca" && gpuN && GPU[gpuN]) { const g = GPU[gpuN].i >= 175 ? 330 : GPU[gpuN].i >= 135 ? 290 : 250; if (o.a.gpu < g) return "a placa de vídeo não cabe"; }
  if (sec === "mobo" && ca && !ca.a.mobo.includes(moboTam(o))) return "não cabe no gabinete escolhido";
  if (sec === "co" && ca && o.a && o.a.tipo === "water" && ca.a.rad < o.a.rad) return "radiador não cabe no gabinete";
  if (sec === "co" && ca && o.a && o.a.tipo === "air" && ca.a.ar < o.a.h) return "altura não cabe no gabinete";
  return "";
}
function mmAvalia() {
  const m = mmGet(), f = m.f, items = {};
  MM_SECS.forEach(([k]) => { items[k] = mmItem(k, f[k]); });
  if (f.gpu === "__igpu") items.gpu = { n: "Vídeo integrado", p: 0, igpu: 1, a: {} };
  const falta = MM_SECS.filter(([k]) => !items[k] && !(k === "gpu" && f.gpu === "__igpu")).map((x) => x[1]);
  const tot = MM_SECS.reduce((s, [k]) => s + (items[k] ? items[k].p : 0), 0);
  const ck = [];
  const cpu = items.cpu, mobo = items.mobo, ram = items.ram, ps = items.psu, co = items.co, ca = items.ca;
  const C = cpu && CPU[cpu.n], G = f.gpu && GPU[f.gpu];
  if (cpu && mobo) ck.push(["ok", `Processador ${C.pl} na placa-mãe ${mobo.a.chip} (${mobo.a.pl})`]);
  if (mobo && ram) ck.push(["ok", `Memória DDR${ram.a.ddr} é o tipo que essa placa-mãe usa`]);
  if (mobo && ca) ck.push(["ok", `Placa-mãe ${moboTam(mobo)} cabe no gabinete ${ca.n}`]);
  if (co && ca && co.a && co.a.tipo) ck.push(["ok", co.a.tipo === "water" ? `Radiador de ${co.a.rad}mm cabe no gabinete` : `Air cooler (${co.a.h}mm) cabe no gabinete`]);
  if (G && ca) ck.push(["ok", `Placa de vídeo ${f.gpu} cabe no gabinete (até ${ca.a.gpu}mm)`]);
  if (ps && G) {
    if (ps.a.w < G.w) ck.push(["no", `Fonte de ${ps.a.w}W é menor que os ${G.w}W que a ${f.gpu} pede`]);
    else ck.push(["ok", `Fonte de ${ps.a.w}W para uma placa que pede ${G.w}W${ps.a.w >= G.w + 150 ? ": sobra margem para upgrade" : ""}`]);
  }
  if (ps && ps.a.cert === "Bronze" && G && G.i >= 175) ck.push(["warn", "Para placa desse porte, prefira fonte Gold"]);
  if (cpu && C && QUENTE.test(cpu.n) && co && (co.box || (co.a && co.a.tipo === "air"))) ck.push(["warn", `${cpu.n} esquenta: o ideal é water cooler de 360mm`]);
  if (C && G) { const thr = Math.min(108, 0.3 * G.i + 40); if (C.g < thr - 8) ck.push(["warn", `${cpu.n} pode segurar a ${f.gpu} (gargalo em jogos leves)`]); if (C.g > thr + 40 && G.i < 130) ck.push(["warn", `${cpu.n} está muito acima da ${f.gpu}: o dinheiro rende mais na placa de vídeo`]); }
  if (mobo && G && /A520|B450/.test(mobo.a.chip) && G.i >= 175) ck.push(["warn", "Placa-mãe PCIe 3.0 limita uma placa de vídeo desse porte"]);
  if (items.gpu && items.gpu.igpu && !(C && (C.apu || C.igb))) ck.push(["no", "Esse processador não tem vídeo integrado"]);
  if (ram && ram.a.cap < 16) ck.push(["warn", "Menos de 16GB já limita jogos atuais"]);
  return { items, falta, tot, ck };
}

function montar() {
  const m = mmGet(), av = mmAvalia();
  const secs = !m.pl ? "" : MM_SECS.map(([k, nome]) => {
    const L = mmOpts(k), sel = m.f[k];
    return `<div class="raio mm" data-sec="${k}"><h3>${nome}${sel ? ' <span class="mmok">escolhido</span>' : ""}</h3>
    <div class="mmg">${L.map((o) => {
      const bq = o.igpu || o.box ? "" : mmBloq(k, o);
      const nome2 = o.t || o.n;
      const sl = o.lo && !o.igpu && !o.box ? selo(o) : null;
      return `<button class="mmo ${sel === o.n ? "on" : ""}" data-sec="${k}" data-v="${esc(o.n)}" type="button" ${bq ? "disabled" : ""}><b>${esc(nome2)}</b><span class="mmp">${o.p ? R(o.p) : "R$ 0"}</span>${bq ? `<small class="bq">${bq}</small>` : sl ? `<small class="sl ${sl[0]}">${sl[1]}</small>` : ""}</button>`;
    }).join("")}</div></div>`;
  }).join("");
  const tbl = MM_SECS.map(([k, nome]) => { const it = av.items[k]; return it ? `<tr><td>${nome} <span class="old">·</span> ${it.rid ? `<a class="tl" href="#" data-rcv="${esc(it.rid)}">${esc(it.t || it.n)} ↗</a>` : `<span class="old">${esc(it.t || it.n)}</span>`}</td><td>${R2(it.p)}</td></tr>` : ""; }).join("");
  const verd = av.ck.length ? `<ul class="ck mmck">${av.ck.map(([t, x]) => `<li class="${t}">${t === "ok" ? IC.ok : t === "no" ? IC.no : IC.warn}${x}</li>`).join("")}</ul>` : '<p class="foot">Escolha as peças para ver a conferência de compatibilidade.</p>';
  app.innerHTML = head(false) + `<h1>Eu sei <em>montar</em></h1><p class="lead">Escolha peça por peça. As opções que não cabem no resto do PC aparecem bloqueadas, com o motivo.</p>
  <div class="raio"><h3>Plataforma</h3><div class="its">${["AM4", "AM5"].map((p) => `<button class="it mmpl ${m.pl === p ? "on" : ""}" data-pl="${p}" type="button"><i>${m.pl === p ? "✓" : ""}</i>${p}<small>${p === "AM4" ? "DDR4, mais barato hoje" : "DDR5, plataforma nova"}</small></button>`).join("")}</div></div>
  ${secs}
  ${m.pl ? `<div class="hero mmh"><div class="sub">Seu PC montado à mão</div><div class="tot">${R(av.tot)}</div><div class="sub">${av.falta.length ? "Faltam: " + av.falta.join(", ") : "Todas as 8 peças escolhidas"}</div><div class="sv"><button class="btn b3d" data-3d="mm" type="button">${IC.cube}Ver em 3D</button></div></div>
  <div class="raio"><h3>Conferência</h3>${verd}</div>
  ${tbl ? `<div class="raio"><h3>Resumo financeiro</h3><table>${tbl}<tr class="tt"><td>Total</td><td>${R2(av.tot)}</td></tr></table></div>` : ""}
  <button class="opt go novo" id="mmReset" type="button"><b>${IC.redo}Limpar escolhas</b></button>` : ""}
  <p class="foot">Catálogo de exemplo atualizado em ${dia(DATA.gen)}.</p>`;
}
function manualClick(e) {
  const t = e.target, c = (s) => t.closest(s);
  let a;
  if ((a = c(".mmpl"))) { const m = mmGet(); if (m.pl !== a.dataset.pl) { m.pl = a.dataset.pl; m.f = {}; } mmSave(); return montar(); }
  if ((a = c(".mmo"))) {
    const m = mmGet(), k = a.dataset.sec;
    m.f[k] = m.f[k] === a.dataset.v ? "" : a.dataset.v;
    if (k === "cpu") { delete m.f.mobo; delete m.f.ram; if (m.f.gpu === "__igpu") delete m.f.gpu; }
    if (k === "mobo") delete m.f.ram;
    mmSave();
    const y = scrollY; montar(); scrollTo({ top: y }); return;
  }
  if (c("#mmReset")) { const m = mmGet(); m.f = {}; mmSave(); montar(); return; }
}

/* =====================================================================
   VISUALIZAÇÃO 3D + CONFIGURAÇÕES PRONTAS
   ===================================================================== */
let ult3d = null;
const nomeIgpu = (cpu) => (cpu && CPU[cpu.n] && CPU[cpu.n].apu ? "Vídeo integrado " + CPU[cpu.n].apu : "Vídeo integrado");
/* Converte as peças escolhidas no descritor que o visualizador entende (aceita peças faltando) */
function d3(it) {
  const g = it.gpu && GPU[it.gpu.n] ? GPU[it.gpu.n] : null;
  const co = it.co && it.co.a && it.co.a.tipo ? { tipo: it.co.a.tipo, rad: it.co.a.rad } : { tipo: "box" };
  const ca = it.ca ? it.ca.a : { tam: "Mid Tower", tier: 3 };
  const skip = ["cpu", "mobo", "ram", "ssd", "psu", "co", "ca"].filter((k) => !it[k]).map((k) => (k === "co" ? "cooler" : k === "ca" ? "case" : k));
  return {
    cpu: it.cpu ? { n: it.cpu.n } : null,
    gpu: g ? { tdp: g.tdp || 150 } : null,
    mobo: { size: it.mobo ? moboTam(it.mobo) : "mATX" },
    ram: { ddr: it.ram ? it.ram.a.ddr : 5, cap: it.ram ? it.ram.a.cap : 16 },
    ssd: it.ssd ? { cap: it.ssd.a.cap } : null,
    psu: { w: it.psu ? it.psu.a.w : 650, mod: it.psu ? !!it.psu.a.mod : 0 },
    cooler: co,
    case: { mini: ca.tam === "Mini Tower", tier: ca.tier },
    skip: skip.filter((k) => k !== "case"),
    names: {
      cpu: it.cpu && it.cpu.n, gpu: g ? it.gpu.n : it.cpu ? nomeIgpu(it.cpu) : "", mobo: it.mobo && it.mobo.n, ram: it.ram && it.ram.n, ssd: it.ssd && it.ssd.n,
      psu: it.psu && it.psu.n, cooler: it.co ? it.co.n : "Cooler box", case: it.ca && it.ca.n,
    },
  };
}
let v3 = null, v3in = null;
/* visualizador embutido na tela de resultado (modo padrão) */
async function monta3DInline() {
  const el = document.getElementById("pciV3in");
  if (!el || !ult3d) return;
  try {
    const m = await import("./viewer3d.js");
    if (!document.body.contains(el)) return;
    el.innerHTML = "";
    v3in = m.mountViewer(el, ult3d);
  } catch (err) {
    console.error(err);
    el.innerHTML = `<div class="v3load">Não foi possível iniciar o 3D. ${location.protocol === "file:" ? "Abra o site por um servidor (ex.: python3 -m http.server) ou pelo GitHub Pages." : "O navegador precisa suportar WebGL."}</div>`;
  }
}
async function abre3D(d, titulo, sub) {
  const old = document.getElementById("pciV3m");
  if (old) old.remove();
  if (v3) { try { v3.destroy(); } catch (_) {} v3 = null; }
  const w = document.createElement("div");
  w.id = "pciV3m"; w.className = "cvm"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true");
  w.innerHTML = `<div class="cvb v3b"><button class="cvx" aria-label="Fechar" type="button">×</button><div class="cvh"><b>${esc(titulo)}</b><small>${esc(sub || "")}</small></div><div class="v3" id="pciV3"><div class="v3load">Carregando o modelo 3D…</div></div><p class="cvv">Arraste para girar, role para aproximar e clique numa peça (ou nos botões) para destacá-la.</p></div>`;
  document.body.appendChild(w);
  requestAnimationFrame(() => w.classList.add("on"));
  const fecha = () => { w.classList.remove("on"); if (v3) { try { v3.destroy(); } catch (_) {} v3 = null; } setTimeout(() => w.remove(), 160); document.removeEventListener("keydown", kk); };
  const kk = (e) => { if (e.key === "Escape") fecha(); };
  document.addEventListener("keydown", kk);
  w.addEventListener("click", (e) => { if (e.target === w || e.target.closest(".cvx")) fecha(); });
  const el = w.querySelector("#pciV3");
  try {
    const m = await import("./viewer3d.js");
    el.innerHTML = "";
    v3 = m.mountViewer(el, d);
  } catch (err) {
    console.error(err);
    el.innerHTML = `<div class="v3load">Não foi possível iniciar o 3D. ${location.protocol === "file:" ? "Abra o site por um servidor (ex.: python3 -m http.server) ou pelo GitHub Pages." : "O navegador precisa suportar WebGL."}</div>`;
  }
}
function abre3DDe(qual) {
  if (qual === "res" && ult3d) return abre3D(ult3d, "Seu PC em 3D", "Montagem recomendada, com as peças escolhidas");
  if (qual === "mm") {
    const av = mmAvalia(), m = mmGet();
    const it = { cpu: av.items.cpu, gpu: m.f.gpu && m.f.gpu !== "__igpu" ? { n: m.f.gpu } : null, mobo: av.items.mobo, ram: av.items.ram, ssd: av.items.ssd, psu: av.items.psu, co: av.items.co && !av.items.co.box ? av.items.co : null, ca: av.items.ca };
    if (!it.co) it.co = null;
    const d = d3(it);
    if (!av.items.co) d.skip.push("cooler");
    return abre3D(d, "Seu PC em 3D", "Peças escolhidas à mão" + (av.falta.length ? " (faltam: " + av.falta.join(", ") + ")" : ""));
  }
  if (qual.startsWith("sug:")) { const s = SUG.find((x) => x.id === qual.slice(4)); if (s) return abre3D(d3(sugItens(s)), s.nome, sugResumo(s)); }
}

/* ---------- configurações prontas ---------- */
const SUG = [
  { id: "p1", nome: "Escritório e estudo", uso: "office", desc: "Vídeo integrado, silencioso e barato. Dá para colocar uma placa de vídeo depois.", p: { cpu: "Ryzen 5 8500G", gpu: null, mobo: "ASRock B650M-HDV/M.2", ram: "Crucial DDR5 2x8GB 5600MHz", ssd: "CUSU CV3500Q 500GB NVMe", psu: "MSI MAG A550BN 550W Bronze", co: "__box", ca: "G-Storm Raider" } },
  { id: "p2", nome: "Entrada gamer AM4", uso: "gaming", desc: "O mais barato que já roda os jogos de hoje em Full HD.", p: { cpu: "Ryzen 5 5500", gpu: "RX 7600", mobo: "MSI PRO A520M-A", ram: "Kingston Fury Beast DDR4 2x8GB 3200MHz", ssd: "CUSU CV3500Q 500GB NVMe", psu: "Cooler Master MWE 650W Bronze", co: "Redragon AK400", ca: "Mancer CV450" } },
  { id: "p3", nome: "Custo-benefício AM5", uso: "gaming", desc: "Plataforma nova com caminho de upgrade e placa de vídeo moderna.", p: { cpu: "Ryzen 5 7500F", gpu: "RTX 5060", mobo: "Gigabyte B650M WiFi", ram: "Crucial DDR5 2x8GB 5600MHz", ssd: "Kingston NV3 1TB NVMe", psu: "XPG Kyber 850W Gold", co: "Redragon AK400", ca: "Kalkan Asgard" } },
  { id: "p4", nome: "Full HD de alta taxa", uso: "gaming", desc: "Memória DDR4 barata sobra dinheiro para uma placa de vídeo com 16GB.", p: { cpu: "Ryzen 7 5700X", gpu: "RX 9060 XT 16GB", mobo: "Gigabyte B550M DS3H", ram: "Kingston Fury Beast DDR4 2x16GB 3200MHz", ssd: "WD Black SN770 1TB NVMe Gen4", psu: "Cooler Master MWE Gold 750W", co: "DeepCool AK400", ca: "Mancer CV700L" } },
  { id: "p5", nome: "Competitivo (CS2, Valorant)", uso: "fps", desc: "O melhor processador de jogo do AM4 para taxa de quadros alta.", p: { cpu: "Ryzen 7 5800X3D", gpu: "RTX 5060", mobo: "ASUS TUF Gaming B550M-Plus WiFi II", ram: "Kingston Fury Beast DDR4 2x16GB 3200MHz", ssd: "WD Black SN770 1TB NVMe Gen4", psu: "XPG Kyber 850W Gold", co: "DeepCool AK620", ca: "Montech Air 903 Max" } },
  { id: "p6", nome: "QHD para jogos pesados", uso: "gaming", desc: "Placa de vídeo forte para campanhas e mundo aberto em 1440p.", p: { cpu: "Ryzen 5 9600X", gpu: "RX 9070 GRE", mobo: "Gigabyte B850M Aorus Elite WiFi", ram: "Kingston Fury Beast DDR5 2x16GB 6000MHz", ssd: "XPG Gammix S70 Lite 1TB Gen4", psu: "XPG Kyber 850W Gold", co: "DeepCool AK620", ca: "Lian Li Lancool 216" } },
  { id: "p7", nome: "Streaming e jogo", uso: "creator", desc: "8 núcleos para jogar e transmitir ao mesmo tempo, com 16GB de VRAM.", p: { cpu: "Ryzen 7 7700", gpu: "RX 9060 XT 16GB", mobo: "Gigabyte B650M WiFi", ram: "Kingston Fury Beast DDR5 2x16GB 6000MHz", ssd: "WD Black SN770 1TB NVMe Gen4", psu: "Cooler Master MWE Gold 750W", co: "DeepCool AK620", ca: "Kalkan Asgard" } },
  { id: "p8", nome: "QHD premium", uso: "gaming", desc: "Placa de vídeo topo de linha da AMD com water cooler de 360mm.", p: { cpu: "Ryzen 7 9700X", gpu: "RX 9070 XT", mobo: "Gigabyte B850M Aorus Elite WiFi", ram: "Kingston Fury Beast DDR5 2x16GB 6000MHz", ssd: "WD Black SN850X 2TB NVMe Gen4", psu: "Corsair RM850e 850W Gold", co: "MSI MAG CoreLiquid A12 360", ca: "Lian Li Lancool 216" } },
  { id: "p9", nome: "Edição e render", uso: "creator", desc: "12 núcleos e 2TB de SSD para vídeo, 3D e programação pesada.", p: { cpu: "Ryzen 9 9900X", gpu: "RTX 5060 Ti 16GB", mobo: "Gigabyte B850M Aorus Elite WiFi", ram: "Corsair Vengeance DDR5 2x16GB 6000MHz", ssd: "Crucial P3 Plus 2TB NVMe Gen4", psu: "Corsair RM850e 850W Gold", co: "Arctic Liquid Freezer III 360", ca: "Montech Air 903 Max" } },
  { id: "p10", nome: "4K sem limites", uso: "gaming", desc: "O topo: o processador de jogo mais forte com a placa de vídeo mais forte.", p: { cpu: "Ryzen 7 9800X3D", gpu: "RTX 5080", mobo: "ASUS TUF Gaming B850-Plus WiFi", ram: "Corsair Vengeance DDR5 2x16GB 6000MHz", ssd: "WD Black SN850X 2TB NVMe Gen4", psu: "MSI MAG A1000G 1000W Gold", co: "Arctic Liquid Freezer III 360", ca: "Lian Li O11 Dynamic EVO" } },
];
const SUG_USO = [["all", "Todos"], ["gaming", "Jogos"], ["fps", "Competitivo"], ["creator", "Criação"], ["office", "Escritório"]];
const SUG_FX = [["all", "Qualquer valor"], ["a", "até R$ 5 mil"], ["b", "R$ 5–8 mil"], ["c", "R$ 8–12 mil"], ["d", "R$ 12 mil+"]];
const SUG_TAG = { gaming: "Jogos", fps: "Competitivo", creator: "Criação", office: "Escritório" };
let sugF = { uso: "all", fx: "all" };
const fxDe = (t) => (t < 5000 ? "a" : t < 8000 ? "b" : t < 12000 ? "c" : "d");
function sugItens(s) {
  const f = (cat, n) => (n ? P[cat].find((x) => x.n === n) : null);
  const p = s.p;
  return { cpu: f("cpu", p.cpu), gpu: p.gpu ? f("gpu", p.gpu) : null, mobo: f("mobo", p.mobo), ram: f("ram", p.ram), ssd: f("ssd", p.ssd), psu: f("psu", p.psu), co: p.co === "__box" ? null : f("cooler", p.co), ca: f("case", p.ca) };
}
const sugTotal = (s) => { const i = sugItens(s); return ["cpu", "gpu", "mobo", "ram", "ssd", "psu", "co", "ca"].reduce((t, k) => t + (i[k] ? i[k].p : 0), 0); };
const sugResumo = (s) => `${s.p.cpu} + ${s.p.gpu || nomeIgpu({ n: s.p.cpu })} · ${R(sugTotal(s))}`;
/* confere compatibilidade de uma configuração pronta; devolve lista de problemas */
function sugProblemas(s) {
  const i = sugItens(s), er = [];
  if (Object.entries(i).some(([k, v]) => !v && !(k === "gpu" || k === "co"))) return ["peça fora do catálogo"];
  if (CPU[i.cpu.n].pl !== i.mobo.a.pl) er.push("processador e placa-mãe de plataformas diferentes");
  if (i.ram.a.ddr !== i.mobo.a.ddr) er.push("memória incompatível com a placa-mãe");
  if (!i.ca.a.mobo.includes(moboTam(i.mobo))) er.push("placa-mãe não cabe no gabinete");
  if (i.co && i.co.a.tipo === "water" && i.ca.a.rad < i.co.a.rad) er.push("radiador não cabe");
  if (i.co && i.co.a.tipo === "air" && i.ca.a.ar < i.co.a.h) er.push("cooler alto demais");
  if (i.gpu) { const g = GPU[i.gpu.n]; if (i.psu.a.w < g.w) er.push("fonte fraca para a placa de vídeo"); if (i.ca.a.gpu < (g.i >= 175 ? 330 : g.i >= 135 ? 290 : 250)) er.push("placa de vídeo não cabe"); }
  return er;
}
function sugestoes() {
  const L = SUG.map((s) => ({ s, t: sugTotal(s) })).filter((x) => (sugF.uso === "all" || x.s.uso === sugF.uso) && (sugF.fx === "all" || fxDe(x.t) === sugF.fx)).sort((a, b) => a.t - b.t);
  const chips = (arr, k) => `<div class="its">${arr.map((o) => `<button class="it ${sugF[k] === o[0] ? "on" : ""}" data-sf="${k}" data-v="${o[0]}" type="button"><i>${sugF[k] === o[0] ? "✓" : ""}</i>${o[1]}</button>`).join("")}</div>`;
  const cards = L.map(({ s, t }) => {
    const i = sugItens(s), pb = sugProblemas(s), g = s.p.gpu;
    const rows = [["Processador", i.cpu], ["Placa de vídeo", g ? i.gpu : null], ["Placa-mãe", i.mobo], ["Memória", i.ram], ["SSD", i.ssd], ["Fonte", i.psu], ["Refrigeração", i.co], ["Gabinete", i.ca]];
    return `<div class="sc" id="sc-${s.id}"><div class="sct"><b>${esc(s.nome)}</b><span class="sl mid">${SUG_TAG[s.uso]}</span></div>
    <div class="scs">${esc(s.p.cpu)} + ${esc(g || nomeIgpu(i.cpu))}<br><span class="old">${i.ram.a.cap}GB DDR${i.ram.a.ddr} · SSD ${i.ssd.a.cap >= 1000 ? i.ssd.a.cap / 1000 + "TB" : i.ssd.a.cap + "GB"} · ${esc(i.ca.n)}</span></div>
    <div class="scp">${R(t)}</div><p class="scd">${esc(s.desc)}</p>
    <div class="scc ${pb.length ? "bad" : ""}">${pb.length ? IC.warn + pb.join("; ") : IC.ok + "Compatibilidade conferida"}</div>
    <div class="sca"><button class="btn b3d" data-3d="sug:${s.id}" type="button">${IC.cube}Ver em 3D</button><button class="btn" data-sp="${s.id}" type="button">Ver peças ▾</button><button class="btn" data-sb="${s.id}" type="button">Usar como base</button></div>
    <div class="scx" hidden><table>${rows.map(([n, it]) => `<tr><td>${n} <span class="old">·</span> ${it ? `<a class="tl" href="#" data-rcv="${esc(it.rid)}">${esc(it.n)} ↗</a>` : '<span class="old">' + (n === "Refrigeração" ? "Cooler box" : "vídeo integrado") + "</span>"}</td><td>${R2(it ? it.p : 0)}</td></tr>`).join("")}<tr class="tt"><td>Total</td><td>${R2(t)}</td></tr></table></div></div>`;
  }).join("");
  app.innerHTML = head(false) + `<h1>Configurações <em>prontas</em></h1><p class="lead">Dez PCs já montados e conferidos, de escritório ao 4K. Veja cada um em 3D ou use como ponto de partida no “Eu sei montar”. Preços do catálogo de exemplo.</p>
  <div class="raio sugf"><div class="itl">Uso</div>${chips(SUG_USO, "uso")}<div class="itl">Faixa de preço</div>${chips(SUG_FX, "fx")}</div>
  <div class="scg">${cards || '<div class="raio"><p>Nenhuma configuração nessa combinação de filtros.</p></div>'}</div>
  <p class="foot">Catálogo de exemplo atualizado em ${dia(DATA.gen)}.</p>`;
}
function sugClick(e) {
  const t = e.target, c = (s) => t.closest(s);
  let a;
  if ((a = c("[data-sf]"))) { sugF[a.dataset.sf] = a.dataset.v; const y = scrollY; sugestoes(); scrollTo({ top: y }); return; }
  if ((a = c("[data-sp]"))) { const x = document.querySelector("#sc-" + a.dataset.sp + " .scx"); x.hidden = !x.hidden; a.textContent = x.hidden ? "Ver peças ▾" : "Esconder peças ▴"; return; }
  if ((a = c("[data-sb]"))) {
    const s = SUG.find((x) => x.id === a.dataset.sb);
    MM = { pl: CPU[s.p.cpu].pl, f: { cpu: s.p.cpu, mobo: s.p.mobo, ram: s.p.ram, ssd: s.p.ssd, gpu: s.p.gpu || "__igpu", psu: s.p.psu, co: s.p.co, ca: s.p.ca } };
    mmSave(); st.modo = "manual"; montar(); toTop();
  }
}

/* =====================================================================
   PDF (remove o "esticar até a borda" antes de imprimir) e INÍCIO
   ===================================================================== */
if (!FRAMED) {
  const hm = (location.hash.match(/#pc=([A-Za-z0-9+/]+)/) || [])[1];
  const doLink = hm && le(hm);
  if (doLink) { st = Object.assign(DEF(), doLink); step = Q.length; }
  else if (/^#montar/.test(location.hash)) st.modo = "manual";
}
render();

})();
