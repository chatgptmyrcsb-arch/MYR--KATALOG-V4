/* Anatomi pintu: Shaker dan Slab, HPL dan Melamine.
   node anatomi/build.mjs            -> ../anatomi-pintu.html (tema gelap, padan tab Material)
   node anatomi/build.mjs --light    -> ../anatomi-pintu-light.html (untuk semakan)
   Kit: skill anatomy di ~/.claude/skills/anatomy */
import { writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { SAMPLE, FRAME, EDGE, MATERIAL, STYLE, stackOf } from "./model.mjs";

const SKILL = join(homedir(), ".claude", "skills", "anatomy");
const k = await import(pathToFileURL(join(SKILL, "kit", "iso-kit.mjs")).href);
const { kitScript } = await import(pathToFileURL(join(SKILL, "scripts", "inline-kit.mjs")).href);

const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";
const OUT = join(HERE, "..", theme === "light" ? "anatomi-pintu-light.html" : "anatomi-pintu.html");

const WIDTH = 640;
const HEIGHT = 430;
const GAP = 21;          // jarak lapisan bila dipecah
const SPREAD = 9;        // batang bingkai Shaker renggang keluar
const PUSH = 20;         // edging ditolak keluar
const BED_Z = 3;         // pintu duduk atas pad jig setebal 3

const W = SAMPLE.w, D = SAMPLE.d;
const DOOR = { x: -W / 2, y: -D / 2, w: W, d: D, r: 0.6 };
const POST_R = 4.2;
const POST_OFF = 6.2;
const POSTS = [-1, 1].flatMap((sx) => [-1, 1].map((sy) => [sx * (W / 2 + POST_OFF), sy * (D / 2 + POST_OFF)]));
const POST_TOP = 168;
const BENCH = { x: -W / 2 - 34, y: -D / 2 - 30, w: W + 68, d: D + 62, r: 7 };
const BENCH_H = 12;
const FOOT_H = 5;

const P = k.fitProjection(
  [...k.boxCorners(BENCH, -BENCH_H - FOOT_H, 0), ...POSTS.map(([x, y]) => [x, y, POST_TOP + 4])],
  WIDTH,
  HEIGHT,
  { pad: 26, azimuth: 38, elevation: 30 },
);

const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const Dt = (pts, style) => k.dotsSvg(pts, style);
const depth = (x, y, z = 0) => k.depthOf([x, y, z], P);
const byDepth = (list, f) => [...list].sort((a, b) => f(a) - f(b));
const view = k.towardViewer(P); // muka x+ dan y+ menghadap penonton bila view > 0

/* ---------- meja jig ---------- */
function bench() {
  const out = [`<path class="iso-halo" d="${k.haloOf(BENCH, -BENCH_H - FOOT_H, BENCH_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(BENCH, 20), ([x, y]) => depth(x, y))) {
    out.push(S(k.cylinder(x, y, 7, -BENCH_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -BENCH_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(BENCH, -BENCH_H, BENCH_H, P, 8, 1.4), { tone: "mid", inner: L(k.sideSeam(BENCH, -4, P, 8), { tone: "faint" }) }));
  out.push(L(k.planOutline(k.insetPlan(BENCH, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(BENCH, 10);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(Dt(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));

  // pembaris mm sepanjang lebar pintu, depan
  const strip = { x: -W / 2 - 4, y: D / 2 + 13, w: W + 8, d: 8, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const t = k.topTicks(-W / 2, W / 2, 10, 5, strip.y + 0.6, 0.6, [2.2, 4.4], P);
  out.push(L(t.minor, { tone: "lo" }), L(t.major, { tone: "mid" }));
  out.push(L(k.lineOnTop([0, strip.y + 0.6], [0, strip.y + 6], 0.6, P), { tone: "hi" }));
  out.push(Dt([at([strip.x + 2, strip.y + 4, 0.6]), at([strip.x + strip.w - 2, strip.y + 4, 0.6])], { size: 0.45 }));

  // plat label di sisi kanan depan
  const plate = { x: W / 2 + 12, y: -24, w: 12, d: 48, r: 1.2 };
  out.push(S(k.slabOf(plate, 0, 0.8, P, 4), { tone: "lo" }));
  out.push(L(k.planOutline(k.insetPlan(plate, 1.4), 0.8, P, 4), { tone: "faint" }));
  out.push(k.faceTextSvg(k.topMatrix([plate.x + 5.4, plate.y + plate.d / 2], 0.8, P, "y"), "MYR", { size: 3.4, tone: "mid", anchor: "middle" }));
  out.push(L(k.lineOnTop([plate.x + 8.6, plate.y + 10], [plate.x + 8.6, plate.y + 38], 0.8, P), { tone: "lo", free: true }));
  out.push(Dt([at([plate.x + 2.4, plate.y + 2.4, 0.8]), at([plate.x + plate.w - 2.4, plate.y + plate.d - 2.4, 0.8])], { size: 0.4 }));

  // pad jig (tempat pintu dibaring) + 2 stopper sudut belakang
  const bed = k.insetPlan(DOOR, -3);
  out.push(S(k.slabOf(bed, 0, BED_Z, P, 3, 0.4), { tone: "lo" }));
  out.push(L(k.planOutline(k.insetPlan(bed, 1.2), BED_Z, P, 3), { tone: "faint" }));
  return out.join("");
}

/* ---------- tiang pemandu ---------- */
function post([x, y]) {
  const out = [];
  out.push(S(k.cylinder(x, y, 7.4, 0, 3, P, 32, 0.4), { tone: "mid" }));
  out.push(Dt([at([x + 5.4, y, 3]), at([x - 5.4, y, 3]), at([x, y + 5.4, 3]), at([x, y - 5.4, 3])], { size: 0.4 }));
  out.push(S(k.cylinder(x, y, 5.6, 3, 8, P, 32), { tone: "mid" }));
  out.push(L(k.knurl(x, y, 5.6, 4.2, 9.8, 28, P), { tone: "lo" }));
  out.push(S(k.cylinder(x, y, POST_R, 11, POST_TOP - 11, P, 28), { tone: "mid", crease: "none", inner: L([40, 80, 120].map((z) => k.sideArc(x, y, POST_R, z, P, 16)).join(""), { tone: "faint" }) }));
  out.push(S(k.cylinder(x, y, 5.6, POST_TOP, 4, P, 28, 0.4), { tone: "mid" }));
  out.push(L(k.ring(x, y, 2, POST_TOP + 4, P, 16), { tone: "lo" }));
  return out.join("");
}

/* palang atas di dua sisi belakang (sambung tiang) */
function topRails() {
  const out = [];
  const xb = -W / 2 - POST_OFF, yb = -D / 2 - POST_OFF;
  const zr = POST_TOP - 9;
  // sisi belakang (y = yb), dari tiang kiri ke kanan
  out.push(S(k.slabOf({ x: xb + 5, y: yb - 2.5, w: W + 2 * POST_OFF - 10, d: 5, r: 1 }, zr, 6, P, 3, 0.4), { tone: "mid" }));
  out.push(Dt([at([xb + 12, yb, zr + 6]), at([-xb - 12, yb, zr + 6])], { size: 0.4 }));
  // sisi kiri (x = xb)
  out.push(S(k.slabOf({ x: xb - 2.5, y: yb + 5, w: 5, d: D + 2 * POST_OFF - 10, r: 1 }, zr, 6, P, 3, 0.4), { tone: "mid" }));
  out.push(Dt([at([xb, yb + 12, zr + 6]), at([xb, -yb - 12, zr + 6])], { size: 0.4 }));
  return out.join("");
}

/* ---------- tekstur papan ---------- */
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function topTexture(tex, plan, z, holes = []) {
  const inHole = (x, y) => holes.some((h) => x > h.x - 1 && x < h.x + h.w + 1 && y > h.y - 1 && y < h.y + h.d + 1);
  const x0 = plan.x, x1 = plan.x + plan.w, y0 = plan.y, y1 = plan.y + plan.d;
  if (tex === "chip") {
    const pts = [];
    const n = Math.round((plan.w * plan.d) / 70);
    for (let i = 0; i < n; i++) {
      const x = x0 + 2 + rand() * (plan.w - 4), y = y0 + 2 + rand() * (plan.d - 4);
      if (!inHole(x, y)) pts.push(at([x, y, z]));
    }
    return Dt(pts, { size: 0.42, tone: "lo" });
  }
  if (tex === "block") {
    // venir atas: urat halus sepanjang x, tepi ke tepi
    const lines = [];
    for (let y = y0 + 9; y < y1 - 4; y += 14) lines.push(k.lineOnTop([x0, y], [x1, y], z, P));
    return L(lines.join(""), { tone: "faint" });
  }
  if (tex === "ply") {
    const lines = [];
    for (let y = y0 + 7; y < y1 - 3; y += 11) lines.push(k.lineOnTop([x0, y], [x1, y], z, P));
    return L(lines.join(""), { tone: "faint" });
  }
  if (tex === "glue") {
    const pts = [];
    for (let x = x0 + 5; x < x1 - 2; x += 8) for (let y = y0 + 5; y < y1 - 2; y += 8) if (!inHole(x, y)) pts.push(at([x + ((y / 8) % 2) * 4, y, z]));
    return Dt(pts, { size: 0.36, tone: "lo" });
  }
  if (tex === "mel" || tex === "hpl") {
    // corak kayu ringkas: garis sepanjang x, tepi ke tepi
    const lines = [];
    const step = tex === "hpl" ? 13 : 9;
    for (let y = y0 + step / 2 + 2; y < y1 - 2; y += step) lines.push(k.lineOnTop([x0, y], [x1, y], z, P));
    return L(lines.join(""), { tone: "faint" });
  }
  return "";
}

/* garisan sisi (muka x+ dan y+) mengikut jenis papan */
function sideTexture(tex, plan, z, h) {
  const seams = [];
  if (tex === "ply") for (let i = 1; i < 5; i++) seams.push(k.sideSeam(plan, z + (h * i) / 5, P, 2));
  if (tex === "block") seams.push(k.sideSeam(plan, z + 1.4, P, 2), k.sideSeam(plan, z + h - 1.4, P, 2));
  if (tex === "hpl" && h > 1.5) seams.push(k.sideSeam(plan, z + h * 0.45, P, 2));
  let ends = "";
  if (tex === "block" && h > 4) {
    // hujung jalur kayu nampak di tepi: garis tegak dari venir bawah ke venir atas
    const segs = [];
    const fx = plan.x + plan.w;
    for (let y = plan.y + 14; y < plan.y + plan.d - 4; y += 14) segs.push(k.segment([fx, y, z + 1.4], [fx, y, z + h - 1.4], P));
    const fy = plan.y + plan.d;
    for (let x = plan.x + 16; x < plan.x + plan.w - 4; x += 16) segs.push(k.segment([x, fy, z + 1.4], [x, fy, z + h - 1.4], P));
    ends = L(segs.join(""), { tone: "faint" });
  }
  return (seams.length ? L(seams.join(""), { tone: "faint" }) : "") + ends;
}

const toneOf = (role) => (role === "face" || role === "frameface" ? "hi" : role === "glue" ? "lo" : "hi");

/* satu kepingan papan */
function piece(layer, plan, opts = {}) {
  const { z, h, tex, role } = layer;
  const steps = 2;
  const out = [];
  out.push(S(k.slabOf(plan, z, h, P, steps, h > 3 ? 0.5 : 0), { tone: toneOf(role), crease: "lo", inner: sideTexture(tex, plan, z, h) }));
  out.push(topTexture(tex, plan, z + h, opts.holes));
  if (opts.screws) out.push(Dt(opts.screws.map(([x, y]) => at([x, y, z + h])), { size: 0.42, tone: "mid" }));
  return out.join("");
}

/* ---------- pintu ---------- */
function frameBars(inset = 0) {
  const x0 = DOOR.x, y0 = DOOR.y, x1 = DOOR.x + DOOR.w, y1 = DOOR.y + DOOR.d;
  return [
    { id: "kiri", plan: { x: x0, y: y0, w: FRAME, d: D, r: 0.6 }, out: [-1, 0] },
    { id: "kanan", plan: { x: x1 - FRAME, y: y0, w: FRAME, d: D, r: 0.6 }, out: [1, 0] },
    { id: "belakang", plan: { x: x0 + FRAME + inset, y: y0, w: W - 2 * FRAME - 2 * inset, d: FRAME, r: 0.6 }, out: [0, -1] },
    { id: "depan", plan: { x: x0 + FRAME + inset, y: y1 - FRAME, w: W - 2 * FRAME - 2 * inset, d: FRAME, r: 0.6 }, out: [0, 1] },
  ];
}

const OPENING = { x: DOOR.x + FRAME, y: DOOR.y + FRAME, w: W - 2 * FRAME, d: D - 2 * FRAME, r: 0.6 };

function variant(style, mat) {
  seed = style === "slab" ? 11 : 29;
  const stack = stackOf(style, mat);
  const items = []; // { key, svg, layer, kind, move: [ox, oy] per share, lift }
  const body = stack.body;
  const liftOf = (i) => i * GAP;

  body.forEach((layer, i) => {
    const z = BED_Z + layer.z;
    const L2 = { ...layer, z };
    if (layer.role === "frame" || layer.role === "frameface" || (style === "shaker" && layer.role === "glue")) {
      frameBars(0).forEach((bar) => {
        const screws = layer.role === "frame" ? [] : null;
        items.push({
          key: 1000 * i + depth(bar.plan.x + bar.plan.w / 2, bar.plan.y + bar.plan.d / 2),
          layer: i,
          lift: liftOf(i),
          spread: [bar.out[0] * SPREAD, bar.out[1] * SPREAD],
          svg: piece(L2, bar.plan, { screws }),
        });
      });
    } else {
      const holes = layer.role === "face" && style === "shaker" ? [] : [];
      items.push({ key: 1000 * i, layer: i, lift: liftOf(i), spread: [0, 0], svg: piece(L2, DOOR, { holes }) });
    }
  });

  // edging luar: 4 jalur keliling pintu
  const eLayer = stack.layers.findIndex((l) => l.role === "edge");
  const H = stack.height;
  const edges = [
    { plan: { x: DOOR.x - EDGE * 1.6, y: DOOR.y, w: EDGE * 1.6, d: D, r: 0.4 }, out: [-1, 0] },
    { plan: { x: DOOR.x + W, y: DOOR.y, w: EDGE * 1.6, d: D, r: 0.4 }, out: [1, 0] },
    { plan: { x: DOOR.x - EDGE * 1.6, y: DOOR.y - EDGE * 1.6, w: W + EDGE * 3.2, d: EDGE * 1.6, r: 0.4 }, out: [0, -1] },
    { plan: { x: DOOR.x - EDGE * 1.6, y: DOOR.y + D, w: W + EDGE * 3.2, d: EDGE * 1.6, r: 0.4 }, out: [0, 1] },
  ];
  edges.forEach((e) => {
    const facing = e.out[0] * view[0] + e.out[1] * view[1] > 0;
    items.push({
      key: facing ? 1e6 + depth(e.plan.x + e.plan.w / 2, e.plan.y + e.plan.d / 2) : -1e6 + depth(e.plan.x, e.plan.y),
      layer: eLayer,
      lift: 0,
      spread: [e.out[0] * PUSH, e.out[1] * PUSH],
      svg: S(k.slabOf(e.plan, BED_Z, H, P, 2, 0), { tone: "mid", crease: "lo" }),
    });
  });

  // edging dalam bingkai Shaker
  if (style === "shaker") {
    const iLayer = stack.layers.findIndex((l) => l.role === "inner");
    const fi = body.findIndex((l) => l.role === "frame");
    const z = BED_Z + body[fi].z;
    const h = body[fi].h + body[fi + 1].h;
    const o = OPENING, t = EDGE * 1.6;
    const inner = [
      { plan: { x: o.x, y: o.y, w: t, d: o.d, r: 0.3 }, out: [-1, 0] },
      { plan: { x: o.x + o.w - t, y: o.y, w: t, d: o.d, r: 0.3 }, out: [1, 0] },
      { plan: { x: o.x + t, y: o.y, w: o.w - 2 * t, d: t, r: 0.3 }, out: [0, -1] },
      { plan: { x: o.x + t, y: o.y + o.d - t, w: o.w - 2 * t, d: t, r: 0.3 }, out: [0, 1] },
    ];
    inner.forEach((e) => {
      items.push({
        key: 1000 * fi + 500 + depth(e.plan.x + e.plan.w / 2, e.plan.y + e.plan.d / 2),
        layer: iLayer,
        lift: liftOf(fi) + GAP * 0.5,
        spread: [e.out[0] * SPREAD, e.out[1] * SPREAD],
        svg: S(k.slabOf(e.plan, z, h, P, 2, 0), { tone: "mid", crease: "lo" }),
      });
    });
  }

  items.sort((a, b) => a.key - b.key);
  return { stack, items };
}

/* ---------- susun figure ---------- */
const VARIANTS = [];
const groups = [];
for (const style of ["shaker", "slab"]) {
  for (const mat of ["hpl", "mel"]) {
    const v = variant(style, mat);
    const id = `${style}-${mat}`;
    VARIANTS.push({
      id,
      style,
      mat,
      total: v.stack.total,
      layers: v.stack.layers.map((l) => ({ name: l.name, note: l.note, t: l.t, role: l.role })),
    });
    const inner = v.items
      .map((it, n) => `<g class="pc" data-l="${it.layer}" data-lift="${it.lift.toFixed(2)}" data-sx="${it.spread[0]}" data-sy="${it.spread[1]}">${it.svg}</g>`)
      .join("");
    groups.push(`<g class="dv" data-v="${id}"${id === "shaker-hpl" ? "" : ' style="display:none"'}>${inner}</g>`);
  }
}

const back = byDepth(POSTS, ([x, y]) => depth(x, y));
const farPosts = back.filter(([x, y]) => x < 0 || y < 0).filter(([x, y]) => !(x > 0 && y > 0));
const nearPosts = back.filter(([x, y]) => x > 0 && y > 0);
// tiang kiri-depan dan kanan-belakang: duduk di sisi, lukis selepas lapisan supaya di depan bucu
const sidePosts = back.filter(([x, y]) => (x > 0) !== (y > 0));
const rearPost = back.filter(([x, y]) => x < 0 && y < 0);

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "Pintu kabinet sampel 240 x 160 mm dibaring atas meja jig dengan empat tiang pemandu. Bila dipecah, setiap lapisan pintu terangkat di antara tiang dan edging tepi ditolak keluar, supaya nampak apa ada di dalam pintu Shaker dan Slab, HPL dan Melamine.",
  body: [bench(), rearPost.map(post).join(""), topRails(), sidePosts.filter(([x]) => x > 0).map(post).join(""), `<g class="door">${groups.join("")}</g>`, sidePosts.filter(([x]) => x < 0).map(post).join(""), nearPosts.map(post).join("")],
});

/* ---------- halaman ---------- */
const CSS = `
.ap-ctl{display:flex;flex-wrap:wrap;gap:10px 14px;justify-content:center;margin:14px 0 4px}
.ap-seg{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:0 0 0 1px var(--anatomy-lo);background:var(--anatomy-card)}
.ap-seg button,.ap-go{font:600 13px/1 Inter,system-ui,sans-serif;color:var(--anatomy-text);background:none;border:0;border-radius:999px;padding:9px 16px;cursor:pointer;min-height:36px}
.ap-seg button[aria-pressed="true"]{background:var(--anatomy-strong);color:var(--anatomy-card)}
.ap-go{box-shadow:0 0 0 1px var(--anatomy-mid);color:var(--anatomy-strong)}
.ap-seg button:focus-visible,.ap-go:focus-visible,.ap-ly button:focus-visible,.iso-stage:focus-visible{outline:2px solid var(--anatomy-lit);outline-offset:2px}
.ap-ly{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:4px;counter-reset:ly}
.ap-ly button{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:28px 1fr auto;gap:2px 10px;align-items:baseline;padding:8px 10px;border-radius:8px;cursor:pointer;color:var(--anatomy-text);font:13px/1.4 Inter,system-ui,sans-serif}
.ap-ly button:hover{background:#ffffff08}
.ap-ly button[aria-pressed="true"]{background:#ffffff10;color:var(--anatomy-strong);box-shadow:inset 2px 0 0 var(--anatomy-lit)}
.ap-ly em{font-style:normal;font-family:var(--anatomy-mono);color:var(--anatomy-muted);font-size:11px}
.ap-ly b{font-weight:600;color:var(--anatomy-strong)}
.ap-ly small{grid-column:2/4;color:var(--anatomy-muted);font-size:12px}
.ap-ly span{font-family:var(--anatomy-mono);font-size:11.5px;color:var(--anatomy-text)}
body[data-theme="light"] .ap-ly button:hover{background:#0000000a}
body[data-theme="light"] .ap-ly button[aria-pressed="true"]{background:#0000000f}
.iso-stage{cursor:pointer;touch-action:manipulation}
.iso-page{margin-top:28px}
@media (max-width:520px){.iso-plate{padding:40px 0 64px}.iso-stage svg{width:116%;margin-left:-8%}.iso-plate{overflow:hidden}.ap-seg button{padding:9px 13px}}
`;

const caption =
  "Pintu sampel 240 x 160 mm (pembaris dalam mm). Bila dipecah, lapisan terangkat di antara tiang dan edging ditolak keluar. Lapisan nipis (melamine 0.2 mm, HPL 0.8 mm, gam) dilukis lebih tebal supaya nampak; jumlah tebal tetap ikut ukuran sebenar. Ukuran ialah nilai biasa: sahkan dengan kilang.";

const body = `<div class="ap-ctl" role="group" aria-label="Pilih pintu">
<div class="ap-seg" role="group" aria-label="Jenis pintu"><button data-style="shaker" aria-pressed="true">Shaker</button><button data-style="slab" aria-pressed="false">Slab</button></div>
<div class="ap-seg" role="group" aria-label="Bahan"><button data-mat="hpl" aria-pressed="true">HPL</button><button data-mat="mel" aria-pressed="false">Melamine</button></div>
<button class="ap-go" data-go aria-pressed="true">Rapatkan</button>
</div>${k.plateHtml({
  fig: "Anatomi pintu",
  title: "Shaker · HPL",
  hint: "Tekan untuk rapat / pecah",
  readout: "",
  keys: [
    { mark: "lit", label: "Lapisan yang dipilih" },
    { mark: "raised", label: "Papan dan kulit pintu" },
  ],
  caption,
  body: `<div class="iso-stage" tabindex="0" role="button" aria-label="Pintu: tekan untuk rapat atau pecah lapisan. Anak panah atas bawah pilih lapisan.">${svg}</div>`,
})}<ol class="ap-ly" id="ap-ly" aria-label="Lapisan pintu"></ol>`;

const live = `
const VARIANTS = ${JSON.stringify(VARIANTS)};
const P = ${JSON.stringify(P)};
const MATN = ${JSON.stringify(Object.fromEntries(Object.entries(MATERIAL).map(([key, m]) => [key, m.name])))};
const STYLE = ${JSON.stringify(STYLE)};
const stage = document.querySelector(".iso-stage");
const readout = document.querySelector("[data-readout]");
const title = document.querySelector('[data-corner="title"]');
const list = document.getElementById("ap-ly");
const goBtn = document.querySelector("[data-go]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const q = new URLSearchParams(location.search);
let style = q.get("pintu") === "slab" ? "slab" : "shaker";
let mat = q.get("bahan") === "mel" ? "mel" : "hpl";
let pick = -2, openT = q.get("rapat") ? 0 : 1, frame = 0, last = 0, visible = true, idle = 0, touring = !still.matches && !q.get("diam");
const faceOf = () => { const l = cur().layers; let i = -1; l.forEach((x, j) => { if (x.role === "face" || x.role === "frameface") i = j; }); return i; };
const cur = () => VARIANTS.find((v) => v.id === style + "-" + mat);
let pcs = [], springs = [];
function bind() {
  document.querySelectorAll(".dv").forEach((g) => (g.style.display = g.dataset.v === cur().id ? "" : "none"));
  const g = document.querySelector('.dv[data-v="' + cur().id + '"]');
  pcs = [...g.querySelectorAll(".pc")].map((el) => ({ el, l: +el.dataset.l, lift: +el.dataset.lift, sx: +el.dataset.sx, sy: +el.dataset.sy }));
  const n = cur().layers.length;
  springs = Array.from({ length: n }, (_, i) => springs[i] ? { ...springs[i] } : { at: openT, v: 0 });
}
function lit() {
  pcs.forEach((p) => p.el.querySelectorAll(".iso-solid").forEach((s) => s.toggleAttribute("data-lit", p.l === pick)));
  [...list.children].forEach((li, i) => li.firstChild.setAttribute("aria-pressed", String(i === pick)));
}
function say() {
  const v = cur();
  const L = v.layers[pick];
  const base = STYLE[style] + " · " + MATN[mat] + " · " + v.total.toFixed(1) + " mm";
  const text = L ? (pick + 1) + ". " + L.name + (L.role === "edge" || L.role === "inner" || /mm$/.test(L.name) ? "" : " · " + L.t + " mm") : base + " · " + v.layers.length + " lapisan";
  if (readout.textContent !== text) readout.textContent = text;
  title.textContent = STYLE[style] + " · " + (mat === "hpl" ? "HPL" : "Melamine");
}
function fill() {
  const v = cur();
  list.innerHTML = v.layers.map((l, i) => '<li><button type="button" data-i="' + i + '" aria-pressed="false"><em>' + String(i + 1).padStart(2, "0") + "</em><b>" + l.name + "</b><span>" + (l.role === "edge" || l.role === "inner" ? "tepi" : l.t + " mm") + "</span><small>" + l.note + "</small></button></li>").join("");
}
function place() {
  const order = cur().layers.length;
  for (const p of pcs) {
    const s = springs[p.l] ? springs[p.l].at : 0;
    const e = Math.max(0, s);
    const dz = p.lift * e + (p.l === pick && openT ? 6 * e : 0);
    p.el.setAttribute("transform", translateAlong(P, [p.sx * e, p.sy * e, dz]));
  }
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  let busy = false;
  const n = springs.length;
  springs.forEach((s, i) => {
    // stagger: lapisan atas bergerak dulu bila buka, bawah dulu bila tutup
    const wait = openT ? (n - 1 - i) * 0.05 : i * 0.04;
    s.t = (s.t || 0) + dt;
    if (s.t < wait) { busy = true; return; }
    if (still.matches) { s.at = openT; s.v = 0; return; }
    const k = 120, c = 2 * Math.sqrt(k) * 0.82;
    for (let j = 0; j < 4; j++) { s.v += ((openT - s.at) * k - s.v * c) * dt / 4; s.at += s.v * dt / 4; }
    if (Math.abs(openT - s.at) < 0.001 && Math.abs(s.v) < 0.001) { s.at = openT; s.v = 0; } else busy = true;
  });
  place();
  frame = visible && busy ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
function setOpen(o) { openT = o; springs.forEach((s) => (s.t = 0)); goBtn.textContent = o ? "Rapatkan" : "Pecahkan"; goBtn.setAttribute("aria-pressed", String(!!o)); run(); say(); }
function choose(i) { pick = pick === i ? faceOf() : i; lit(); say(); place(); run(); }
function stopTour() { touring = false; clearTimeout(idle); idle = setTimeout(() => { touring = !still.matches; }, 20000); }
function sync() {
  document.querySelectorAll("[data-style]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.style === style)));
  document.querySelectorAll("[data-mat]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mat === mat)));
  pick = faceOf(); bind(); fill(); lit(); say(); place(); run();
}
document.querySelectorAll("[data-style]").forEach((b) => b.addEventListener("click", () => { style = b.dataset.style; stopTour(); sync(); }));
document.querySelectorAll("[data-mat]").forEach((b) => b.addEventListener("click", () => { mat = b.dataset.mat; stopTour(); sync(); }));
goBtn.addEventListener("click", () => { stopTour(); setOpen(openT ? 0 : 1); });
stage.addEventListener("click", () => { stopTour(); setOpen(openT ? 0 : 1); });
list.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (!b) return; stopTour(); if (!openT) setOpen(1); choose(+b.dataset.i); });
stage.addEventListener("keydown", (e) => {
  const n = cur().layers.length;
  if (e.key === "ArrowDown") { stopTour(); if (!openT) setOpen(1); pick = Math.min(n - 1, pick + 1); lit(); say(); place(); }
  else if (e.key === "ArrowUp") { stopTour(); pick = Math.max(0, pick - 1); lit(); say(); place(); }
  else if (e.key === "Enter" || e.key === " ") { stopTour(); setOpen(openT ? 0 : 1); }
  else if (e.key === "ArrowLeft" || e.key === "ArrowRight") { stopTour(); style = style === "shaker" ? "slab" : "shaker"; sync(); }
  else return;
  e.preventDefault();
});
new IntersectionObserver((en) => { visible = en[en.length - 1].isIntersecting; if (visible) run(); }).observe(stage);
// lawatan sendiri: pilih setiap lapisan satu demi satu, kemudian tukar pintu
let tourStep = 0;
setInterval(() => {
  if (!touring || document.hidden) return;
  const n = cur().layers.length;
  if (!openT) { setOpen(1); return; }
  tourStep++;
  if (tourStep <= n) { pick = tourStep - 1; lit(); say(); place(); run(); return; }
  tourStep = 0;
  const order = ["shaker-hpl", "shaker-mel", "slab-hpl", "slab-mel"];
  const next = order[(order.indexOf(cur().id) + 1) % order.length].split("-");
  style = next[0]; mat = next[1]; sync();
}, 2600);
addEventListener("keydown", (e) => { if ((e.key === "Escape" || e.key === "Backspace" || e.key === "GoBack" || e.key === "BrowserBack") && parent !== window) { e.preventDefault(); parent.postMessage({ anatomiTutup: 1 }, "*"); } });
window.addEventListener("message", (e) => { const d = e.data || {}; if (d.anatomi) { if (d.bahan) mat = d.bahan === "mel" ? "mel" : "hpl"; if (d.pintu) style = d.pintu === "slab" ? "slab" : "shaker"; stopTour(); sync(); } });
sync();
`;

const page = k
  .pageHtml({ title: "Anatomi pintu Shaker dan Slab", theme, body: k.plateHtml ? body : body, script: kitScript() + live, width: 700 })
  .replace("</style>", CSS + "</style>")
  .replace('<html lang="en">', '<html lang="ms">');
writeFileSync(OUT, page);
console.log("wrote", OUT, (page.length / 1024).toFixed(0) + " KB");
