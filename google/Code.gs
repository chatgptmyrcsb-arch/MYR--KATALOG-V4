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
    if (a === 'settings') return out_({ ok: true, settings: readSettings_() });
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
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    if (b.action === 'check') return out_({ ok: true });
    if (b.action === 'saveSettings') {
      writeSettings_(b.settings || {});
      log_(b.by, 'Settings', 'Simpan');
      return out_({ ok: true });
    }
    if (b.action === 'upload') {
      const folder = folder_(String(b.path || 'lain'));
      const name = String(b.name || ('gambar-' + Date.now() + '.jpg')).replace(/[\\/]/g, '-');
      const blob = Utilities.newBlob(Utilities.base64Decode(b.data), b.mime || 'image/jpeg', name);
      const file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      CacheService.getScriptCache().remove('gal');
      log_(b.by, 'Upload', b.path + '/' + name);
      return out_({ ok: true, id: file.getId(), name: name });
    }
    if (b.action === 'delete') {
      const r = remove_(String(b.id), b.by);
      CacheService.getScriptCache().remove('gal');
      return out_(r);
    }
    /* padam banyak fail sekali gus (Settings → Media) */
    if (b.action === 'deleteMany') {
      const ids = (b.ids || []).slice(0, 200).map(String);
      const done = [], fail = [];
      let mode = 'trash';
      ids.forEach(id => { const r = remove_(id, b.by); if (r.ok) { done.push(id); mode = r.mode; } else fail.push(id); });
      CacheService.getScriptCache().remove('gal');
      return out_({ ok: true, done: done, fail: fail, mode: mode });
    }
    /* senarai semua video dan lagu dalam folder katalog, dengan saiz (Settings → Media) */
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
function readSettings_() {
  const sh = sheet_();
  const n = sh.getLastRow();
  if (!n) return {};
  const txt = sh.getRange(1, 1, n, 1).getValues().map(r => r[0]).join('');
  try { return JSON.parse(txt || '{}'); } catch (x) { return {}; }
}
function writeSettings_(obj) {
  const sh = sheet_();
  const txt = JSON.stringify(obj);
  const parts = [];
  for (let i = 0; i < txt.length; i += CHUNK) parts.push([txt.slice(i, i + CHUNK)]);
  sh.clearContents();
  if (parts.length) sh.getRange(1, 1, parts.length, 1).setNumberFormat('@').setValues(parts);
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
