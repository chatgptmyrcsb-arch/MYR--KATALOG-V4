/* Model pintu sampel: lapisan sebenar (mm) untuk Slab dan Shaker, HPL dan Melamine.
   Semua nombor lukisan, readout dan senarai lapisan datang dari sini.
   SAHKAN DENGAN KILANG: tebal papan, tebal HPL / backer, jenis papan teras Shaker HPL
   dan cara bingkai Shaker dipasang (di sini: bingkai 4 batang dilekat atas panel, gam + skru dari belakang). */

export const SAMPLE = { w: 240, d: 160 };        // pintu sampel 240 x 160 mm, dilukis 1 unit = 1 mm
export const FRAME = 50;                          // lebar bingkai Shaker (profil Klasik, ~22% lebar)
export const EDGE = 1;                            // edging PVC 1 mm
export const SKIN_MIN = 1.6;                      // kulit nipis dilukis sekurang-kurangnya 1.6 supaya nampak

export const MATERIAL = {
  mel: {
    name: "Melamine",
    core: { tex: "chip", name: "Chipboard E1", note: "Serpihan kayu dimampat dengan resin, standard E1" },
    face: { tex: "mel", name: "Kertas melamine", t: 0.2, note: "Corak kayu, solid, marble atau tekstur" },
    back: { tex: "mel", name: "Melamine belakang", t: 0.2, note: "Imbangi pintu supaya tak meleding" },
    glue: null,
    edge: { name: "Edging PVC 1 mm", note: "Tutup tepi supaya air tak masuk ke papan" },
  },
  hpl: {
    name: "HPL / Formika",
    core: { tex: "block", name: "Blockboard", note: "Teras jalur kayu diapit venir, pegang skru kuat" },
    face: { tex: "hpl", name: "HPL / Formika 0.8 mm", t: 0.8, note: "Lapisan keras, tahan calar dan haba" },
    back: { tex: "hpl", name: "Backer 0.7 mm", t: 0.7, note: "Lapisan belakang, imbangi tarikan HPL" },
    glue: { tex: "glue", name: "Gam", t: 0.1, note: "Lekat HPL rapat pada papan" },
    edge: { name: "Edging PVC 1 mm", note: "Tutup tepi, padan warna HPL" },
  },
};

/* Papan teras. Shaker HPL: panel dan bingkai papan lapis 9 mm (blockboard biasanya 18 mm ke atas). */
const CORE = {
  slab: { mel: 17.6, hpl: 18 },
  panel: { mel: 8.6, hpl: 9 },
  frame: { mel: 8.8, hpl: 9 },
};
const SHAKER_HPL_CORE = { tex: "ply", name: "Papan lapis 9 mm", note: "Lapisan venir bersilang, tak mudah melengkung" };

const near = (v) => Math.round(v * 10) / 10;

/** Lapisan dari bawah (belakang pintu) ke atas (muka pintu). Pintu dibaring muka ke atas. */
export function layersOf(style, mat) {
  const m = MATERIAL[mat];
  const out = [];
  const add = (part, t, extra) => out.push({ ...part, t, ...extra });
  if (style === "slab") {
    add(m.back, m.back.t, { role: "back" });
    if (m.glue) add(m.glue, m.glue.t, { role: "glue" });
    add(m.core, CORE.slab[mat], { role: "core", name: m.core.name, note: mat === "mel" ? "Papan 18 mm termasuk melamine dua muka" : m.core.note });
    if (m.glue) add(m.glue, m.glue.t, { role: "glue" });
    add(m.face, m.face.t, { role: "face", name: m.face.name });
  } else {
    const core = mat === "hpl" ? SHAKER_HPL_CORE : { ...m.core, name: "Chipboard E1" };
    add(m.back, m.back.t, { role: "back" });
    add({ ...core, name: `Panel tengah: ${core.name}` }, CORE.panel[mat], { role: "core" });
    add({ ...m.face, name: `Muka panel: ${m.face.name}`, note: "Nampak di tengah bingkai" }, m.face.t, { role: "face" });
    add({ tex: "glue", name: "Gam + skru dari belakang", note: "Lekat bingkai pada panel", t: 0.1 }, 0.1, { role: "glue" });
    add({ ...core, name: `Bingkai: ${core.name}`, note: "4 batang: 2 tegak, 2 melintang" }, CORE.frame[mat], { role: "frame" });
    add({ ...m.face, name: `Muka bingkai: ${m.face.name}`, note: "Ditampal pada setiap batang" }, m.face.t, { role: "frameface" });
  }
  out.push({ tex: "edge", name: m.edge.name, note: m.edge.note, t: EDGE, role: "edge" });
  if (style === "shaker") out.push({ tex: "edge", name: "Edging dalam bingkai", note: "Tutup tepi dalam bingkai", t: EDGE, role: "inner" });
  return out;
}

/** Ketebalan sebenar pintu (mm) dan ketebalan setiap lapisan dalam lukisan. */
export function stackOf(style, mat) {
  const layers = layersOf(style, mat);
  const body = layers.filter((l) => l.role !== "edge" && l.role !== "inner");
  const total = body.reduce((s, l) => s + l.t, 0);
  const drawn = body.map((l) => (l.role === "glue" ? 1 : l.role === "core" || l.role === "frame" ? l.t : Math.max(SKIN_MIN, l.t)));
  // papan teras menyerap tambahan kulit supaya tebal lukisan = tebal sebenar
  const extra = drawn.reduce((s, v) => s + v, 0) - total;
  const cores = body.map((l, i) => (l.role === "core" || l.role === "frame" ? i : -1)).filter((i) => i >= 0);
  const coreSum = cores.reduce((s, i) => s + drawn[i], 0);
  cores.forEach((i) => (drawn[i] -= (extra * drawn[i]) / coreSum));
  let z = 0;
  body.forEach((l, i) => {
    l.z = z;
    l.h = drawn[i];
    z += drawn[i];
  });
  return { layers, body, total: near(total), height: z };
}

export const STYLE = { slab: "Slab", shaker: "Shaker" };
