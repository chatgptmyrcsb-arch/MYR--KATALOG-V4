/* Model pintu Raised Panel Nyatoh, 5 keping (cope & stick), atas arch katedral.
   Pintu dibaring muka ke atas: x = lebar, y = tinggi pintu (atas pintu di y negatif), z = tebal.
   1 unit = 1 mm. Semua lukisan, senarai bahagian dan readout datang dari sini.
   SAHKAN DENGAN KILANG: tebal kayu, lebar tiang/rail, dalam alur, saiz tenon, tebal panel, ruang kembang. */

export const DOOR = { w: 260, h: 380 };     // pintu kecil kabinet atas, 260 x 380 mm
export const T = 20;                         // tebal bingkai Nyatoh (kayu siap)
export const STILE = 60;                     // lebar tiang kiri / kanan
export const RAIL = 60;                      // lebar rail bawah
export const ARCH = { end: 95, mid: 55 };    // rail atas: 95 di hujung, 55 di tengah arch
export const GROOVE = { z0: 7, z1: 13, depth: 10 };   // alur 6 mm lebar, 10 mm dalam, di tengah tebal
export const STICK = { z: 17, w: 3 };        // profil tepi dalam (sticking): anak tangga 3 mm di muka
export const TENON = 10;                     // stub tenon rail = dalam alur
export const GAP = 3;                        // ruang kembang panel dalam alur, setiap sisi
export const PANEL = { field: 19, bevel: 30, tongue: [GROOVE.z0, GROOVE.z1] };  // muka panel 19 (1 mm bawah bingkai), bevel 30 mm lebar
export const BALL = { r: 2.6, every: 70 };   // space ball getah dalam alur tiang

const X0 = -DOOR.w / 2, X1 = DOOR.w / 2, Y0 = -DOOR.h / 2, Y1 = DOOR.h / 2;
export const OPEN = { x0: X0 + STILE, x1: X1 - STILE, y1: Y1 - RAIL };   // bukaan dalam bingkai

/** Tepi dalam rail atas (garis arch): y pada kedudukan x dalam bukaan. */
export function archY(x) {
  const half = (OPEN.x1 - OPEN.x0) / 2;
  const u = Math.min(1, Math.abs(x) / half);
  return Y0 + ARCH.end - (ARCH.end - ARCH.mid) * Math.pow(1 - u * u, 1.5);
}

/** Kecerunan dy/dx garis arch, untuk offset ikut normal. */
const archSlope = (x) => (archY(x + 0.01) - archY(x - 0.01)) / 0.02;

/** Titik garis arch dianjak `by` mm menjauhi bukaan (ke arah atas pintu). */
export function archOffset(x, by) {
  const s = archSlope(x);
  const n = Math.hypot(1, s);
  // normal ke arah y negatif (keluar dari bukaan)
  return [x + (s * by) / n, archY(x) - by / n];
}

export const PIECES = [
  { id: "stileL", name: "Tiang kiri", note: "Kayu Nyatoh solid, alur panel sepanjang tepi dalam" },
  { id: "stileR", name: "Tiang kanan", note: "Sama dengan tiang kiri, profil tepi dalam sepadan" },
  { id: "railT", name: "Rail atas arch", note: `Lengkung katedral: ${ARCH.end} mm di hujung, ${ARCH.mid} mm di tengah` },
  { id: "railB", name: "Rail bawah", note: `${RAIL} mm lebar, hujung cope dengan stub tenon` },
  { id: "panel", name: "Panel tengah timbul", note: `Bevel ${PANEL.bevel} mm, lidah ${GROOVE.z1 - GROOVE.z0} mm masuk alur, tidak digam` },
  { id: "tenon", name: "Stub tenon + cope", note: `Tenon ${TENON} mm masuk alur tiang, digam` },
  { id: "groove", name: "Alur panel", note: `${GROOVE.z1 - GROOVE.z0} mm lebar, ${GROOVE.depth} mm dalam, ruang kembang ${GAP} mm` },
  { id: "balls", name: "Space ball getah", note: "Pegang panel di tengah, elak bunyi bila kayu mengecut" },
];

export const SPEC = {
  thick: T,
  pieces: 5,
  title: "Raised Panel Nyatoh",
};
