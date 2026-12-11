/* Anatomi pintu Nyatoh raised panel, rail atas lengkung cathedral, 5 keping cope & stick.
   node anatomi/nyatoh.mjs [--light]  ->  ../anatomi-nyatoh.html
   Pintu dibaring atas meja pemasangan dengan 2 sash clamp. Pecah: tiang keluar bersama rahang clamp,
   rail keluar, panel terangkat. 1 unit = 1 mm.
   SAHKAN DENGAN KILANG: tebal bingkai, saiz alur, tebal panel, lebar bevel, lebar tiang dan rail. */
import { writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SKILL = join(homedir(), ".claude", "skills", "anatomy");
const k = await import(pathToFileURL(join(SKILL, "kit", "iso-kit.mjs")).href);
const G = await import(pathToFileURL(join(SKILL, "kit", "lathe.mjs")).href);
const { kitScript } = await import(pathToFileURL(join(SKILL, "scripts", "inline-kit.mjs")).href);
const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";
const OUT = join(HERE, "..", theme === "light" ? "anatomi-nyatoh-light.html" : "anatomi-nyatoh.html");

/* ================= MODEL (mm) ================= */
const M = {
  L: 360, W: 260,            // pintu: panjang (x) x lebar (y)
  T: 22,                     // tebal bingkai Nyatoh
  stile: 55,                 // lebar tiang
  railTopEnd: 95, railTopMid: 45, // rail atas: lebar di hujung dan di tengah lengkung
  railBot: 60,
  groove: { z0: 8, z1: 14, depth: 10 },   // alur 6 mm lebar, 10 mm dalam
  stick: { z: 19, w: 4 },    // profil "stick" (langkah moulding) di tepi dalam atas
  tenon: 10,                 // tenon pendek = dalam alur
  tongue: 7,                 // lidah panel masuk alur 7 mm, tinggal 3 mm ruang kembang
  panelTop: 22,              // muka panel rata dengan muka bingkai
  bevel: 30,                 // lebar bevel panel
};
const gap = M.groove.depth - M.tongue;
const Z0 = 7; // pintu duduk atas palang clamp setebal 7

const HW = M.W / 2 - M.stile; // separuh bukaan (y)
const X0 = -M.L / 2, X1 = M.L / 2;
const archX = (y) => { const u = Math.min(1, Math.abs(y) / HW); return X0 + M.railTopMid + (M.railTopEnd - M.railTopMid) * (1 - Math.cos(Math.PI * u)) / 2; };
const archD = (y) => (archX(y + 0.01) - archX(y - 0.01)) / 0.02;
const BOT = X1 - M.railBot;

/* ============== geometri bantu ============== */
const N = 36;
const ys = (a, b, n = N) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
// titik lengkung dianjak sepanjang normal ke arah rail (-x) sejauh d
const archPts = (d, a = -HW, b = HW, n = N) => ys(a, b, n).map((y) => { const s = archD(y), m = Math.hypot(1, s); return [archX(y) - d / m, y + (d * s) / m]; });
function area(r) { let s = 0; r.forEach(([x, y], i) => { const [a, b] = r[(i + 1) % r.length]; s += x * b - a * y; }); return s / 2; }
function inset(ring, d) {
  const ccw = area(ring) > 0, n = ring.length;
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n];
    const nIn = (q, r) => { const dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy) || 1; return ccw ? [-dy / l, dx / l] : [dy / l, -dx / l]; };
    const n1 = nIn(a, p), n2 = nIn(p, b), dot = n1[0] * n2[0] + n1[1] * n2[1], f = d / (1 + dot);
    return [p[0] + (n1[0] + n2[0]) * f, p[1] + (n1[1] + n2[1]) * f];
  });
}

/* ============== kamera ============== */
const WIDTH = 660, HEIGHT = 460;
const BENCH = { x: X0 - 46, y: -M.W / 2 - 92, w: M.L + 92, d: M.W + 200, r: 8 };
const P = k.fitProjection([...k.boxCorners(BENCH, -17, 0), [X0, 0, 90], [X1, 0, 90]], WIDTH, HEIGHT, { pad: 24, azimuth: 36, elevation: 32 });
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const Dt = (pts, style) => k.dotsSvg(pts, style);
const depth = (x, y, z = 0) => k.depthOf([x, y, z], P);
const ex = (ring, z, h, style = {}) => S(k.extrude(ring, z, h, P, { convex: false }), { tone: "hi", crease: "lo", ...style });
const rect = (x, y, w, d) => [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
const grain = (pairs, z) => L(pairs.map(([a, b]) => k.segment([...a, z], [...b, z], P)).join(""), { tone: "faint" });

/* ============== meja dan clamp ============== */
function bench() {
  const out = [`<path class="iso-halo" d="${k.haloOf(BENCH, -17, 12, P)}"/>`];
  for (const [x, y] of k.corners(BENCH, 20).sort((a, b) => depth(...a) - depth(...b))) {
    out.push(S(k.cylinder(x, y, 7, -17, 1.6, P, 28), { tone: "lo" }), S(k.cylinder(x, y, 5.4, -15.4, 3.4, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(BENCH, -12, 12, P, 8, 1.4), { tone: "mid", inner: L(k.sideSeam(BENCH, -4, P, 8), { tone: "faint" }) }));
  out.push(L(k.planOutline(k.insetPlan(BENCH, 5), 0, P), { tone: "lo" }));
  const sc = k.corners(BENCH, 10);
  out.push(L(sc.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }), Dt(sc.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  // pembaris sepanjang pintu (mm), tepi depan
  const strip = { x: X0 - 4, y: BENCH.y + BENCH.d - 20, w: M.L + 8, d: 8, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const t = k.topTicks(X0, X1, 10, 5, strip.y + 0.6, 0.6, [2.2, 4.4], P);
  out.push(L(t.minor, { tone: "lo" }), L(t.major, { tone: "mid" }), L(k.lineOnTop([X0, strip.y + 0.6], [X0, strip.y + 6], 0.6, P), { tone: "hi" }));
  out.push(Dt([at([strip.x + 2, strip.y + 4, 0.6]), at([strip.x + strip.w - 2, strip.y + 4, 0.6])], { size: 0.45 }));
  // plat label
  const pl = { x: X1 + 14, y: BENCH.y + 16, w: 14, d: 44, r: 1.2 };
  out.push(S(k.slabOf(pl, 0, 0.8, P, 4), { tone: "lo" }), L(k.planOutline(k.insetPlan(pl, 1.4), 0.8, P, 4), { tone: "faint" }));
  out.push(k.faceTextSvg(k.topMatrix([pl.x + 6.2, pl.y + pl.d / 2], 0.8, P, "y"), "NYATOH", { size: 3.2, tone: "mid", anchor: "middle" }));
  out.push(L(k.lineOnTop([pl.x + 10, pl.y + 10], [pl.x + 10, pl.y + 34], 0.8, P), { tone: "lo", free: true }));
  out.push(Dt([at([pl.x + 2.4, pl.y + 2.4, 0.8]), at([pl.x + pl.w - 2.4, pl.y + pl.d - 2.4, 0.8])], { size: 0.4 }));
  return out.join("");
}
const CLAMPS = [X0 + 95, X1 - 95];
const BAR = { y0: -M.W / 2 - 80, y1: M.W / 2 + 96 };
function clampBar(cx) {
  const bar = { x: cx - 6, y: BAR.y0, w: 12, d: BAR.y1 - BAR.y0, r: 1.5 };
  const out = [S(k.slabOf(bar, 0, Z0, P, 3, 0.4), { tone: "mid" })];
  const holes = [];
  for (let y = BAR.y0 + 10; y < BAR.y1 - 6; y += 16) holes.push(L(k.ring(cx, y, 1.6, Z0, P, 12), { tone: "lo" }));
  out.push(holes.join(""));
  // kaki palang (sedia ada di meja)
  for (const y of [BAR.y0 + 4, BAR.y1 - 4]) out.push(Dt([at([cx, y, Z0])], { size: 0.45 }));
  return out.join("");
}
// rahang: sisi -y (rahang ekor) atau +y (kepala skru dengan pemegang T)
function jaw(cx, side) {
  const out = [];
  const face = side < 0 ? -M.W / 2 : M.W / 2;
  const y0 = side < 0 ? face - 14 : face;
  out.push(S(k.slabOf({ x: cx - 9, y: y0, w: 18, d: 14, r: 1.5 }, 0, 34, P, 3, 0.5), { tone: "mid", inner: L(k.sideSeam({ x: cx - 9, y: y0, w: 18, d: 14, r: 1.5 }, Z0, P, 3), { tone: "faint" }) }));
  // pad kayu pada muka rahang supaya tak calar tiang
  const py = side < 0 ? face - 3 : face;
  out.push(S(k.slabOf({ x: cx - 8, y: py, w: 16, d: 3, r: 0.6 }, Z0 + 2, 18, P, 2), { tone: "lo" }));
  out.push(Dt([at([cx - 5, y0 + 7, 34]), at([cx + 5, y0 + 7, 34])], { size: 0.45 }));
  if (side > 0) {
    // blok skru + spindel + pemegang T
    const by = face + 14;
    out.push(S(k.slabOf({ x: cx - 2.2, y: by, w: 4.4, d: 46, r: 1.6 }, 17, 4.4, P, 3), { tone: "mid", crease: "none", inner: L([12, 22, 32].map((d) => k.sideSeam({ x: cx - 2.2, y: by + d, w: 4.4, d: 0.01, r: 0 }, 21.4, P, 1)).join(""), { tone: "faint" }) }));
    out.push(S(k.slabOf({ x: cx - 10, y: by + 46, w: 20, d: 8, r: 2 }, 0, 28, P, 4, 0.5), { tone: "mid" }));
    out.push(S(k.slabOf({ x: cx - 30, y: by + 54, w: 60, d: 4, r: 1.6 }, 17, 4, P, 3), { tone: "mid" }));
    for (const hx of [cx - 32, cx + 32]) {
      out.push(S(k.cylinder(hx, by + 56, 4, 14, 10, P, 20), { tone: "mid" }), L(k.knurl(hx, by + 56, 4, 14, 24, 16, P), { tone: "lo" }));
    }
  }
  return out.join("");
}

/* ============== bahagian pintu ============== */
// tag: 0 tiang kiri(-y), 1 tiang kanan(+y), 2 rail atas, 3 rail bawah, 4 panel, 5 tenon & cope, 6 alur
const SG = M.groove, ST = M.stick;
function stile(side) {
  const yo = side < 0 ? -M.W / 2 : M.W / 2 - M.stile;            // tepi luar ... dalam
  const inner = side < 0 ? -HW : HW;                             // muka dalam
  const plan = rect(X0, yo, M.L, M.stile);
  const gro = side < 0 ? rect(X0, yo, M.L, M.stile - SG.depth) : rect(X0, yo + SG.depth, M.L, M.stile - SG.depth);
  const top = side < 0 ? rect(X0, yo, M.L, M.stile - ST.w) : rect(X0, yo + ST.w, M.L, M.stile - ST.w);
  const z = Z0;
  const g = [];
  for (let y = yo + 9; y < yo + M.stile - 6; y += 11) g.push([[X0, y], [X1, y]]);
  return [
    `<g data-t="${side < 0 ? 0 : 1}">${ex(plan, z, SG.z0)}</g>`,
    `<g data-t="${side < 0 ? 0 : 1} 6">${ex(gro, z + SG.z0, SG.z1 - SG.z0)}</g>`,
    `<g data-t="${side < 0 ? 0 : 1}">${ex(plan, z + SG.z1, ST.z - SG.z1)}${ex(top, z + ST.z, M.T - ST.z, { inner: "" })}${grain(g.filter(([[, y]]) => (side < 0 ? y < inner - ST.w : y > inner + ST.w)), z + M.T)}</g>`,
  ].join("");
}
function rail(which) {
  const top = which === "top";
  const tag = top ? 2 : 3;
  const z = Z0;
  const edge = (d) => (top ? archPts(d) : [[BOT + d, -HW], [BOT + d, HW]]); // tepi dalam dianjak d ke dalam rail
  const outerX = top ? X0 : X1;
  const ringOf = (d, ext = 0) => {
    const e = edge(d).map(([x, y]) => [x, y]);
    if (ext) { e[0] = [e[0][0], -HW - ext]; e[e.length - 1] = [e[e.length - 1][0], HW + ext]; }
    return [[outerX, -HW - ext], ...e, [outerX, HW + ext]];
  };
  const full = ringOf(0), gro = ringOf(SG.depth), step = ringOf(ST.w, ST.w), body = ringOf(0);
  const rings = { full, gro, step, body };
  // tenon: hujung rail, sepanjang lebar rail di hujung, z alur
  const tx0 = top ? X0 : BOT, tx1 = top ? X0 + M.railTopEnd : X1;
  const tenon = (s) => `<g data-t="${tag} 5">${ex(rect(tx0, s < 0 ? -HW - M.tenon : HW, tx1 - tx0, M.tenon), z + SG.z0, SG.z1 - SG.z0, { tone: "mid" })}</g>`;
  const g = [];
  const gx = top ? [X0 + 12, X0 + 26, X0 + 38] : [BOT + 14, BOT + 28, BOT + 42, BOT + 54];
  gx.forEach((x) => g.push([[x, -HW - ST.w], [x, HW + ST.w]]));
  return {
    far: tenon(-1),
    body: [
      `<g data-t="${tag}">${ex(rings.full, z, SG.z0)}</g>`,
      `<g data-t="${tag} 6">${ex(rings.gro, z + SG.z0, SG.z1 - SG.z0)}</g>`,
      `<g data-t="${tag}">${ex(rings.body, z + SG.z1, ST.z - SG.z1)}</g>`,
      `<g data-t="${tag} 5">${ex(rings.step, z + ST.z, M.T - ST.z)}${grain(g, z + M.T)}</g>`,
    ].join(""),
    near: tenon(1),
  };
}
// panel timbul: lidah (z alur) + bevel condong + medan rata
function panel() {
  const z = Z0;
  const t = M.tongue;
  const arch = archPts(t, -HW - t, HW + t).map(([x, y], i, a) => [x, Math.max(-HW - t, Math.min(HW + t, y))]);
  // lengkung untuk |y| > HW: rata (archX tetap), jadi titik hujung dikekalkan
  const outer = [...arch, [BOT + t, HW + t], [BOT + t, -HW - t]];
  const ring = area(outer) > 0 ? outer : outer.slice().reverse();
  const field = inset(ring, M.bevel);
  const zb = z + SG.z0, zt = z + SG.z1, zf = z + M.panelTop;
  const out = [];
  out.push(S(k.extrude(ring, zb, zt - zb, P, { convex: false }), { tone: "hi", crease: "none" }));
  // bevel: jalur segi empat condong dari tepi lidah ke tepi medan
  const quads = ring.map((p, i) => {
    const j = (i + 1) % ring.length;
    const a = [...p, zt], b = [...ring[j], zt], c = [...field[j], zf], d = [...field[i], zf];
    const u = G.sub3(b, a), v = G.sub3(d, a);
    let n = G.cross3(u, v);
    if (n[2] < 0) n = G.mul3(n, -1);
    const mid = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2];
    return { pts: [a, b, c, d], tone: Math.min(3, G.toneOf(n, P)), key: G.dot3(mid, G.viewOf(P)) };
  });
  const poly = (pts) => "M" + pts.map((q) => at(q).map((v) => v.toFixed(1)).join(" ")).join("L") + "Z";
  quads.sort((a, b) => a.key - b.key);
  // garis lipatan bevel di bucu (perubahan arah tajam)
  const creases = [];
  ring.forEach((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length];
    const d1 = Math.atan2(p[1] - a[1], p[0] - a[0]), d2 = Math.atan2(b[1] - p[1], b[0] - p[0]);
    let turn = Math.abs(d2 - d1); if (turn > Math.PI) turn = 2 * Math.PI - turn;
    if (turn > 0.5) creases.push(k.segment([...p, zt], [...field[i], zf], P));
  });
  const fieldPath = "M" + field.map((q) => at([...q, zf]).map((v) => v.toFixed(1)).join(" ")).join("L") + "Z";
  const outerTop = "M" + ring.map((q) => at([...q, zt]).map((v) => v.toFixed(1)).join(" ")).join("L") + "Z";
  // urat kayu menegak (sepanjang x) di medan, tepi ke tepi
  const fx0 = Math.min(...field.map((p) => p[0])), fy = field.map((p) => p[1]);
  const fyMin = Math.min(...fy), fyMax = Math.max(...fy);
  const fieldEdgeX = (y) => { // titik x medan di sisi lengkung untuk y
    let best = null;
    field.forEach((p, i) => { const q = field[(i + 1) % field.length]; if ((p[1] - y) * (q[1] - y) <= 0 && p[1] !== q[1]) { const x = p[0] + ((y - p[1]) / (q[1] - p[1])) * (q[0] - p[0]); if (x < BOT && (best === null || x < best)) best = x; } });
    return best;
  };
  const fxEnd = Math.max(...field.map((p) => p[0]));
  const gl = [];
  for (let y = fyMin + 9; y < fyMax - 4; y += 12) { const x = fieldEdgeX(y); if (x !== null) gl.push(k.segment([x, y, zf], [fxEnd, y, zf], P)); }
  out.push(`<g class="iso-solid">${quads.map((q) => `<path class="iso-shade" data-shade="${q.tone}" d="${poly(q.pts)}"/>`).join("")}<path class="iso-top" d="${fieldPath}"/>${L(gl.join(""), { tone: "faint" })}${L(creases.join(""), { tone: "lo" })}<path class="iso-line" data-tone="lo" d="${fieldPath}"/><path class="iso-line iso-edge" data-tone="hi" d="${outerTop}"/></g>`);
  return { svg: out.join(""), ring };
}

/* ============== susun ============== */
const OPEN = { stile: 40, rail: 46, panel: 30 };
const item = (t, svg, move, order) => `<g class="pc" data-move="${move.join(",")}" data-order="${order}" data-tags="${t}">${svg}</g>`;
const R1 = rail("top"), R2 = rail("bot");
const PAN = panel();
const farJaws = CLAMPS.map((cx) => jaw(cx, -1)).join("");
const nearJaws = CLAMPS.map((cx) => jaw(cx, 1)).join("");

const body = [
  bench(),
  CLAMPS.map(clampBar).join(""),
  item("j0", farJaws, [0, -OPEN.stile, 0], 0),
  item("0", stile(-1), [0, -OPEN.stile, 0], 0),
  item("2", R1.far + R1.body + R1.near, [-OPEN.rail, 0, 0], 1),
  item("4", `<g data-t="4">${PAN.svg}</g>`, [0, 0, OPEN.panel], 2),
  item("3", R2.far + R2.body + R2.near, [OPEN.rail, 0, 0], 1),
  item("1", stile(1), [0, OPEN.stile, 0], 0),
  item("j1", nearJaws, [0, OPEN.stile, 0], 0),
];

const PARTS = [
  { n: "Tiang kiri (stile)", s: `Nyatoh solid ${M.stile} x ${M.T} mm, panjang ${M.L} mm`, d: "Alur sepanjang tepi dalam, profil stick di tepi atas" },
  { n: "Tiang kanan (stile)", s: `Nyatoh solid ${M.stile} x ${M.T} mm`, d: "Sama profil dengan tiang kiri" },
  { n: "Rail atas lengkung", s: `${M.railTopEnd} mm di hujung, ${M.railTopMid} mm di tengah`, d: "Lengkung cathedral, alur ikut lengkung" },
  { n: "Rail bawah", s: `${M.railBot} x ${M.T} mm`, d: "Rail lurus, tenon di kedua hujung" },
  { n: "Panel tengah timbul", s: `${M.panelTop - SG.z0} mm tebal, bevel ${M.bevel} mm`, d: `Lidah ${SG.z1 - SG.z0} mm masuk alur ${M.tongue} mm, terapung (tak digam)` },
  { n: "Tenon & cope", s: `Tenon ${SG.z1 - SG.z0} x ${M.tenon} mm`, d: "Hujung rail berbentuk negatif profil tiang, rapat tanpa celah" },
  { n: "Alur panel (groove)", s: `${SG.z1 - SG.z0} mm lebar, ${SG.depth} mm dalam`, d: `Ruang ${gap} mm untuk kayu kembang dan kecut` },
];

const svg = k.figureSvg({
  width: WIDTH, height: HEIGHT,
  label: "Pintu kabinet Nyatoh 5 keping dengan rail atas lengkung cathedral, terbaring atas meja pemasangan dengan dua sash clamp. Bila dipecah, tiang bergerak keluar bersama rahang clamp, rail tertarik keluar dan panel timbul terangkat, menunjukkan alur, tenon, cope dan bevel panel.",
  body,
});

const CSS = `
.ap-ctl{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:14px 0 4px}
.ap-go{font:600 13px/1 Inter,system-ui,sans-serif;background:none;border:0;border-radius:999px;padding:10px 18px;cursor:pointer;min-height:38px;box-shadow:0 0 0 1px var(--anatomy-mid);color:var(--anatomy-strong)}
.ap-go:focus-visible,.ap-ly button:focus-visible,.iso-stage:focus-visible{outline:2px solid var(--anatomy-lit);outline-offset:2px}
.ap-ly{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:4px}
.ap-ly button{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:28px 1fr auto;gap:2px 10px;align-items:baseline;padding:8px 10px;border-radius:8px;cursor:pointer;color:var(--anatomy-text);font:13px/1.4 Inter,system-ui,sans-serif}
.ap-ly button:hover{background:#ffffff08}
.ap-ly button[aria-pressed="true"]{background:#ffffff10;color:var(--anatomy-strong);box-shadow:inset 2px 0 0 var(--anatomy-lit)}
.ap-ly em{font-style:normal;font-family:var(--anatomy-mono);color:var(--anatomy-muted);font-size:11px}
.ap-ly b{font-weight:600;color:var(--anatomy-strong)}
.ap-ly span{font-family:var(--anatomy-mono);font-size:11.5px;color:var(--anatomy-text);text-align:right}
.ap-ly small{grid-column:2/4;color:var(--anatomy-muted);font-size:12px}
body[data-theme="light"] .ap-ly button:hover{background:#0000000a}
body[data-theme="light"] .ap-ly button[aria-pressed="true"]{background:#0000000f}
.iso-stage{cursor:pointer;touch-action:manipulation}
.iso-page{margin-top:28px}
@media (max-width:520px){.iso-plate{padding:40px 0 64px;overflow:hidden}.iso-stage svg{width:118%;margin-left:-9%}.ap-ly span{display:none}}
`;

const page = `<div class="ap-ctl"><button class="ap-go" data-go aria-pressed="true">Pasangkan</button></div>${k.plateHtml({
  fig: "Anatomi pintu",
  title: "Nyatoh · Raised panel arch",
  hint: "Tekan untuk pasang / pecah",
  readout: "",
  keys: [{ mark: "lit", label: "Bahagian yang dipilih" }, { mark: "raised", label: "Kayu solid Nyatoh" }],
  caption: `Pintu 5 keping ${M.L} x ${M.W} mm (pembaris dalam mm) atas meja pemasangan dengan 2 sash clamp. Panel tak digam: ia terapung dalam alur supaya kayu boleh kembang dan kecut. Ukuran ialah nilai biasa: sahkan dengan kilang.`,
  body: `<div class="iso-stage" tabindex="0" role="button" aria-label="Pintu Nyatoh: tekan untuk pasang atau pecah. Anak panah atas bawah pilih bahagian.">${svg}</div>`,
})}<ol class="ap-ly" id="ap-ly" aria-label="Bahagian pintu">${PARTS.map((p, i) => `<li><button type="button" data-i="${i}" aria-pressed="false"><em>${String(i + 1).padStart(2, "0")}</em><b>${p.n}</b><span>${p.s}</span><small>${p.d}</small></button></li>`).join("")}</ol>`;

const live = `
const P = ${JSON.stringify(P)};
const PARTS = ${JSON.stringify(PARTS)};
const TOTAL = ${JSON.stringify({ L: M.L, W: M.W, T: M.T })};
const stage = document.querySelector(".iso-stage");
const readout = document.querySelector("[data-readout]");
const list = document.getElementById("ap-ly");
const goBtn = document.querySelector("[data-go]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const q = new URLSearchParams(location.search);
const pcs = [...document.querySelectorAll(".pc")].map((el) => ({ el, mv: el.dataset.move.split(",").map(Number), ord: +el.dataset.order, at: 0, v: 0, t: 0 }));
const tagged = [...document.querySelectorAll("[data-t]")];
let openT = q.get("rapat") ? 0 : 1, pick = 4, frame = 0, last = 0, visible = true, touring = !still.matches && !q.get("diam"), idle = 0, step = 0;
pcs.forEach((p) => (p.at = openT));
function lit() {
  tagged.forEach((g) => { const on = g.dataset.t.split(" ").includes(String(pick)); g.querySelectorAll(".iso-solid").forEach((s) => s.toggleAttribute("data-lit", on)); });
  [...list.querySelectorAll("button")].forEach((b, i) => b.setAttribute("aria-pressed", String(i === pick)));
  const p = PARTS[pick];
  readout.textContent = p ? (pick + 1) + ". " + p.n + " · " + p.s : "Nyatoh · " + TOTAL.L + " x " + TOTAL.W + " x " + TOTAL.T + " mm · 5 keping";
}
function place() { for (const p of pcs) { const e = Math.max(0, p.at); p.el.setAttribute("transform", translateAlong(P, [p.mv[0] * e, p.mv[1] * e, p.mv[2] * e])); } }
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
  let busy = false;
  for (const p of pcs) {
    // buka: tiang dulu, rail, kemudian panel; tutup: terbalik
    const wait = openT ? p.ord * 0.22 : (2 - p.ord) * 0.18;
    p.t += dt; if (p.t < wait) { busy = true; continue; }
    if (still.matches) { p.at = openT; p.v = 0; continue; }
    const kk = 90, c = 2 * Math.sqrt(kk) * 0.85;
    for (let j = 0; j < 4; j++) { p.v += ((openT - p.at) * kk - p.v * c) * dt / 4; p.at += p.v * dt / 4; }
    if (Math.abs(openT - p.at) < 0.001 && Math.abs(p.v) < 0.001) { p.at = openT; p.v = 0; } else busy = true;
  }
  place();
  frame = visible && busy ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
function setOpen(o) { openT = o; pcs.forEach((p) => (p.t = 0)); goBtn.textContent = o ? "Pasangkan" : "Pecahkan"; goBtn.setAttribute("aria-pressed", String(!!o)); run(); }
function stopTour() { touring = false; clearTimeout(idle); idle = setTimeout(() => (touring = !still.matches), 20000); }
goBtn.addEventListener("click", () => { stopTour(); setOpen(openT ? 0 : 1); });
stage.addEventListener("click", () => { stopTour(); setOpen(openT ? 0 : 1); });
list.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (!b) return; stopTour(); if (!openT) setOpen(1); pick = +b.dataset.i; lit(); });
stage.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { stopTour(); pick = Math.min(PARTS.length - 1, pick + 1); lit(); }
  else if (e.key === "ArrowUp") { stopTour(); pick = Math.max(0, pick - 1); lit(); }
  else if (e.key === "Enter" || e.key === " ") { stopTour(); setOpen(openT ? 0 : 1); }
  else return;
  e.preventDefault();
});
addEventListener("keydown", (e) => { if ((e.key === "Escape" || e.key === "Backspace" || e.key === "GoBack" || e.key === "BrowserBack") && parent !== window) { e.preventDefault(); parent.postMessage({ anatomiTutup: 1 }, "*"); } });
new IntersectionObserver((en) => { visible = en[en.length - 1].isIntersecting; if (visible) run(); }).observe(stage);
setInterval(() => {
  if (!touring || document.hidden) return;
  step = (step + 1) % (PARTS.length + 2);
  if (step === PARTS.length) { setOpen(0); return; }
  if (step === PARTS.length + 1) { setOpen(1); pick = 4; lit(); return; }
  pick = step; lit();
}, 2600);
place(); lit();
`;

const html = k.pageHtml({ title: "Anatomi pintu Nyatoh raised panel arch", theme, body: page, script: kitScript() + live, width: 720 })
  .replace("</style>", CSS + "</style>").replace('<html lang="en">', '<html lang="ms">');
writeFileSync(OUT, html);
console.log("wrote", OUT, (html.length / 1024).toFixed(0) + " KB");
