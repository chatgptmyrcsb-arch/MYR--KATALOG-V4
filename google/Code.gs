/**
 * Katalog MYR — sambungan Google (Sheet + Drive)
 * Settings disimpan dalam Sheet ni. Gambar dan video disimpan dalam folder Google Drive "MYR Katalog Gambar".
 * Cara pasang: lihat PASANG-GOOGLE.md
 */
const ROOT_NAME = 'MYR Katalog Gambar';
const SHEET_NAME = 'Katalog MYR Settings';
const CHUNK = 40000;
const PIN_PASUKAN = '1234';   // <-- PIN pasukan. Tukar, kemudian jalan tukarPin()

/** Jalan SEKALI selepas tampal kod ni. Selamat dijalan semula (data tak hilang, PIN tak berubah). */
function setup() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('PIN')) props.setProperty('PIN', PIN_PASUKAN);
  const s = ss_();
  if (!s.getSheetByName('settings')) s.insertSheet('settings');
  if (!s.getSheetByName('log')) s.insertSheet('log').appendRow(['Masa', 'Staff', 'Tindakan', 'Butiran']);
  Logger.log('Siap. Sheet: ' + s.getUrl());
  Logger.log('Siap. Folder gambar: ' + root_().getUrl());
}

/** Tukar PIN: tukar PIN_PASUKAN di atas, Save, kemudian jalan fungsi ni. */
function tukarPin() {
  PropertiesService.getScriptProperties().setProperty('PIN', PIN_PASUKAN);
  Logger.log('PIN ditukar.');
}

/** Sheet settings: guna Sheet yang skrip ni duduk dalam, atau cipta satu kalau skrip berdiri sendiri. */
function ss_() {
  try { const a = SpreadsheetApp.getActive(); if (a) return a; } catch (x) {}
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (x) {} }
  const s = SpreadsheetApp.create(SHEET_NAME);
  props.setProperty('SHEET', s.getId());
  return s;
}

function doGet(e) {
  const a = (e.parameter || {}).action;
  try {
    if (a === 'settings') { const t = teks_(); return out_({ ok: true, settings: baca_(t), rev: rev_(t) }); }
    if (a === 'gallery') return out_({ ok: true, gallery: gallery_(e.parameter.fresh === '1') });
    if (a === 'ping') return out_({ ok: true });
    if (a === 'lagu') return out_(lagu_(e.parameter.id));
    return out_({ ok: false, error: 'action' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  let b;
  try { b = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'json' }); }
  const pin = PropertiesService.getScriptProperties().getProperty('PIN');
  if (!pin || String(b.pin) !== pin) return out_({ ok: false, error: 'pin' });
  /* satu bahagian fail: tanpa kunci, supaya 3 bahagian boleh masuk serentak */
  if (b.action === 'upPart') {
    try { return out_(upPart_(b)); } catch (err) { return out_({ ok: false, error: String(err) }); }
  }
  const lock = LockService.getScriptLock();
  try { lock.waitLock(25000); } catch (err) { return out_({ ok: false, error: 'Lock: ' + err }); }
  try {
    if (b.action === 'check') return out_({ ok: true });
    if (b.action === 'saveSettings') {
      /* staff lain dah simpan dulu: pulangkan yang terbaru, app gabung dan cuba lagi */
      if (b.rev) { const t = teks_(), r = rev_(t); if (r !== String(b.rev)) return out_({ ok: false, error: 'rev', settings: baca_(t), rev: r }); }
      const txt = writeSettings_(b.settings || {});
      log_(b.by, 'Settings', 'Simpan');
      return out_({ ok: true, rev: rev_(txt) });
    }
    if (b.action === 'upload') {
      return out_(simpanFail_(b, Utilities.base64Decode(b.data)));
    }
    if (b.action === 'upEnd') return out_(upEnd_(b));
    if (b.action === 'delete') {
      const r = remove_(String(b.id), b.by);
      CacheService.getScriptCache().remove('gal');
      return out_(r);
    }
    /* padam banyak fail sekali gus (Settings → Lanjutan → Bersihkan Drive) */
    if (b.action === 'deleteMany') {
      const ids = (b.ids || []).slice(0, 200).map(String);
      const done = [], fail = [];
      let mode = 'trash';
      ids.forEach(id => { const r = remove_(id, b.by); if (r.ok) { done.push(id); mode = r.mode; } else fail.push(id); });
      CacheService.getScriptCache().remove('gal');
      return out_({ ok: true, done: done, fail: fail, mode: mode });
    }
    /* senarai semua video dan lagu dalam folder katalog, dengan saiz (Settings → Lanjutan → Bersihkan Drive) */
    if (b.action === 'media') return out_({ ok: true, media: media_(), perm: permOk_() });
    return out_({ ok: false, error: 'action' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- settings dalam Sheet (lajur A, dipecah supaya muat) ---------- */
function sheet_() {
  const s = ss_();
  return s.getSheetByName('settings') || s.insertSheet('settings');
}
function teks_() {
  const sh = sheet_();
  const n = sh.getLastRow();
  return n ? sh.getRange(1, 1, n, 1).getValues().map(r => r[0]).join('') : '';
}
/* Kalau teks tak lengkap (sedang ditulis), beri ralat. Jangan pulangkan kosong: app boleh sangka semua settings hilang. */
function baca_(txt) {
  if (!txt) return {};
  try { return JSON.parse(txt); } catch (x) { throw new Error('settings sedang ditulis, cuba lagi'); }
}
function rev_(txt) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, txt || '{}', Utilities.Charset.UTF_8));
}
function writeSettings_(obj) {
  const sh = sheet_();
  const txt = JSON.stringify(obj);
  const parts = [];
  for (let i = 0; i < txt.length; i += CHUNK) parts.push([txt.slice(i, i + CHUNK)]);
  const lama = sh.getLastRow();
  sh.getRange(1, 1, parts.length, 1).setNumberFormat('@').setValues(parts);
  if (lama > parts.length) sh.getRange(parts.length + 1, 1, lama - parts.length, 1).clearContent();
  SpreadsheetApp.flush();
  return txt;
}
function log_(by, what, detail) {
  const s = ss_();
  const sh = s.getSheetByName('log') || s.insertSheet('log');
  sh.appendRow([new Date(), by || '-', what, detail || '']);
}

/* ---------- gambar dalam Drive ---------- */
function root_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('ROOT');
  if (id) { try { return DriveApp.getFolderById(id); } catch (x) {} }
  const f = DriveApp.createFolder(ROOT_NAME);
  props.setProperty('ROOT', f.getId());
  return f;
}
function folder_(path) {
  let f = root_();
  path.split('/').filter(Boolean).forEach(part => {
    const it = f.getFoldersByName(part);
    f = it.hasNext() ? it.next() : f.createFolder(part);
  });
  return f;
}
/* ---------- upload ---------- */
function simpanFail_(b, bytes) {
  const folder = folder_(String(b.path || 'lain'));
  const name = String(b.name || ('gambar-' + Date.now() + '.jpg')).replace(/[\\/]/g, '-');
  const file = folder.createFile(Utilities.newBlob(bytes, b.mime || 'image/jpeg', name));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  CacheService.getScriptCache().remove('gal');
  log_(b.by, 'Upload', b.path + '/' + name);
  return { ok: true, id: file.getId(), name: name };
}
/* Fail dihantar sebahagian demi sebahagian, supaya app boleh tunjuk peratus sebenar dan sambung kalau internet putus.
   Bahagian fail kecil disimpan dalam cache. Fail besar: dalam folder sementara, dibuang selepas siap. */
const KEPING = 90000;
function uid_(b) { const u = String(b.uid || ''); if (!/^[a-z0-9]{8,40}$/.test(u)) throw new Error('uid'); return u; }
function sementara_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('TMP');
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (x) {} }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const id2 = props.getProperty('TMP');
    if (id2 && id2 !== id) return DriveApp.getFolderById(id2);
    const f = DriveApp.createFolder('MYR Katalog upload sementara');
    props.setProperty('TMP', f.getId());
    return f;
  } finally { lock.releaseLock(); }
}
function upPart_(b) {
  const uid = uid_(b), i = Number(b.i), n = Number(b.n), data = String(b.data || '');
  if (!(i >= 0 && i < n && n <= 400) || !data) return { ok: false, error: 'bahagian salah' };
  const c = CacheService.getScriptCache(), k = 'p_' + uid + '_' + i;
  if (!b.drive && Number(b.total) <= 3000000) {
    try {
      const o = {};
      let j = 0;
      for (let p = 0; p < data.length; p += KEPING) o[k + '_' + (j++)] = data.slice(p, p + KEPING);
      c.putAll(o, 21600);
      c.put(k, 'c' + j, 21600);
      return { ok: true, i: i };
    } catch (x) {}
  }
  const f = sementara_().createFile(uid + '-' + i + '.txt', data, 'text/plain');
  c.put(k, 'd' + f.getId(), 21600);
  return { ok: true, i: i };
}
function upEnd_(b) {
  const uid = uid_(b), n = Number(b.n), c = CacheService.getScriptCache();
  const siap = c.get('u_' + uid);            /* jawapan tadi tak sampai ke app: jangan simpan dua kali */
  if (siap) return { ok: true, id: siap };
  if (!(n > 0 && n <= 400)) return { ok: false, error: 'bahagian salah' };
  const parts = [], miss = [], fail = [];
  for (let i = 0; i < n; i++) {
    const k = 'p_' + uid + '_' + i, v = c.get(k);
    let t = null;
    if (v && v[0] === 'c') {
      const m = Number(v.slice(1)), a = [];
      for (let j = 0; j < m; j++) { const x = c.get(k + '_' + j); if (x === null) break; a.push(x); }
      if (a.length === m) t = a.join('');
    } else {
      let f = null;
      try {
        if (v) f = DriveApp.getFileById(v.slice(1));
        else if (Number(b.size) > 3000000 || b.drive) { const it = cariBahagian_(uid + '-' + i + '.txt'); if (it) f = it; }
        if (f) { t = f.getBlob().getDataAsString(); fail.push(f); }
      } catch (x) { t = null; }
    }
    if (t === null) miss.push(i); else parts.push(t);
  }
  if (miss.length) return { ok: false, error: 'bahagian', miss: miss };
  const bytes = Utilities.base64Decode(parts.join(''));
  if (b.size && bytes.length !== Number(b.size)) return { ok: false, error: 'saiz fail tidak sama' };
  const r = simpanFail_(b, bytes);
  c.put('u_' + uid, r.id, 21600);
  fail.forEach(buang_);
  sapu_();
  return r;
}
function cariBahagian_(name) {
  const id = PropertiesService.getScriptProperties().getProperty('TMP');
  if (!id) return null;
  const it = DriveApp.getFolderById(id).getFilesByName(name);
  return it.hasNext() ? it.next() : null;
}
function buang_(f) {
  try {
    if (typeof Drive !== 'undefined' && Drive.Files) Drive.Files.remove(f.getId());
    else f.setTrashed(true);
  } catch (x) { try { f.setTrashed(true); } catch (y) {} }
}
/* baki upload yang tak pernah siap (lebih sehari) */
function sapu_() {
  try {
    const id = PropertiesService.getScriptProperties().getProperty('TMP');
    if (!id) return;
    const it = DriveApp.getFolderById(id).getFiles();
    for (let k = 0; it.hasNext() && k < 60; k++) { const f = it.next(); if (Date.now() - f.getDateCreated().getTime() > 86400000) buang_(f); }
  } catch (x) {}
}
function isInside_(file) {
  const rootId = root_().getId();
  const seen = {};
  const stack = [];
  const ps = file.getParents();
  while (ps.hasNext()) stack.push(ps.next());
  while (stack.length) {
    const f = stack.pop();
    if (f.getId() === rootId) return true;
    if (seen[f.getId()]) continue;
    seen[f.getId()] = 1;
    const up = f.getParents();
    while (up.hasNext()) stack.push(up.next());
  }
  return false;
}
/**
 * Padam fail dalam folder katalog.
 * Kalau servis "Drive API" dihidupkan (Editor → Services → Drive API), fail dipadam TERUS dan ruang terus kosong.
 * Kalau tidak, fail masuk Trash Google Drive dan hilang sendiri selepas 30 hari.
 */
function remove_(id, by) {
  let file;
  try { file = DriveApp.getFileById(id); } catch (x) { return { ok: true, mode: 'gone' }; }
  if (!isInside_(file)) return { ok: false, error: 'luar folder' };
  const name = file.getName();
  let mode = 'trash';
  try { if (typeof Drive !== 'undefined' && Drive.Files) { Drive.Files.remove(id); mode = 'perm'; } } catch (x) { mode = 'trash'; }
  if (mode === 'trash') file.setTrashed(true);
  log_(by, mode === 'perm' ? 'Padam terus' : 'Padam (Trash)', name);
  return { ok: true, mode: mode };
}
function permOk_() { try { return typeof Drive !== 'undefined' && !!Drive.Files; } catch (x) { return false; } }
/** Semua video dan lagu: [{id, n, path, size, mime, t}] */
function media_() {
  const out = [];
  const walk = (folder, path) => {
    const it = folder.getFiles();
    while (it.hasNext()) {
      const f = it.next();
      const mime = f.getMimeType();
      if (!/^(video|audio)\//.test(mime) && !/\.(mp3|mp4|mov|m4a|webm|aac|wav|ogg|oga|opus|flac)$/i.test(f.getName())) continue;
      out.push({ id: f.getId(), n: f.getName(), path: path, size: f.getSize(), mime: mime, t: f.getDateCreated().getTime() });
    }
    const sub = folder.getFolders();
    while (sub.hasNext()) { const s = sub.next(); walk(s, path ? path + '/' + s.getName() : s.getName()); }
  };
  walk(root_(), '');
  return out;
}
/** Senarai semua gambar ikut folder: { "dapur/japandi/oak-lurus-tall-unit": [{id, n}] } */
function gallery_(fresh) {
  const cache = CacheService.getScriptCache();
  if (!fresh) { const c = cache.get('gal'); if (c) return JSON.parse(c); }
  const out = {};
  const walk = (folder, path) => {
    const files = [];
    const it = folder.getFiles();
    while (it.hasNext()) {
      const f = it.next();
      const mime = f.getMimeType();
      const isVid = /^video\//.test(mime);
      if (!/^image\//.test(mime) && !isVid) continue;
      if (f.getSharingAccess() !== DriveApp.Access.ANYONE_WITH_LINK) {
        try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (x) {}
      }
      files.push(isVid ? { id: f.getId(), n: f.getName(), v: 1 } : { id: f.getId(), n: f.getName() });
    }
    if (files.length && path) out[path] = files.sort((a, b) => a.n.localeCompare(b.n, undefined, { numeric: true }));
    const sub = folder.getFolders();
    while (sub.hasNext()) { const s = sub.next(); walk(s, path ? path + '/' + s.getName() : s.getName()); }
  };
  walk(root_(), '');
  const txt = JSON.stringify(out);
  if (txt.length < 90000) cache.put('gal', txt, 300);
  return out;
}

/**
 * Lagu latar untuk TV: hantar fail lagu (base64) bila TV tak dapat main terus dari link Drive.
 * Hanya fail audio dalam folder "MYR Katalog Gambar" (bukan fail lain dalam Drive).
 */
function lagu_(id) {
  let f;
  try { f = DriveApp.getFileById(String(id || '')); } catch (x) { return { ok: false, error: 'tiada' }; }
  const n = f.getName(), mime = f.getMimeType();
  if (!/^audio\//.test(mime) && !/\.(mp3|m4a|aac|wav|ogg|oga|opus|flac)$/i.test(n)) return { ok: false, error: 'bukan lagu' };
  if (!isInside_(f)) return { ok: false, error: 'luar folder' };
  if (f.getSize() > 36 * 1024 * 1024) return { ok: false, error: 'besar' };
  const m = /^audio\//.test(mime) ? mime : 'audio/mpeg';
  return { ok: true, mime: m, b64: Utilities.base64Encode(f.getBlob().getBytes()) };
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
