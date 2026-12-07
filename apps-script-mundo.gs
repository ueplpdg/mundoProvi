// MUNDO PROVIDENCIA · Apps Script (proyecto NUEVO, pegado en una hoja de Google nueva).
// Implementar → Nueva implementación → Aplicación web → Ejecutar como: yo · Acceso: cualquier persona.
var CLAVE = '1234';   // la misma clave de config.js
var COLS = ['Codigo','Actualizado','Curso','Paralelo','PC','Jugador A','Jugador B','Nivel','XP','Nota','Retos','Total','Racha','Insignias','Lugar','Datos'];
function hoja_() { var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName('Mundo') || ss.insertSheet('Mundo'); if (sh.getLastRow() === 0) { sh.appendRow(COLS); sh.setFrozenRows(1); } return sh; }
var COLSP = ['Clave','Actualizado','Nombre','Curso','Paralelo','Nivel','XP','Monedas','Mejor reto profundo','Insignias','Datos'];
function hojaP_() { var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName('Personajes') || ss.insertSheet('Personajes'); if (sh.getLastRow() === 0) { sh.appendRow(COLSP); sh.setFrozenRows(1); } return sh; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function cfg_() { var p = PropertiesService.getScriptProperties().getProperty('cfg'); return p ? JSON.parse(p) : { cerradas: {}, apoyo: {}, bc: '' }; }
function doGet(e) {
  var q = e.parameter || {}, sh = hoja_();
  if (q.cfg) return json_({ cfg: cfg_() });
  if (q.carnet) { var ks = String(q.carnet).split(','), vp = hojaP_().getDataRange().getValues(), outc = {}; vp.shift(); vp.forEach(function (r) { if (ks.indexOf(r[0]) >= 0) { try { outc[r[0]] = JSON.parse(r[10]); } catch (x) {} } }); return json_({ carnets: outc }); }
  if (q.ind) { var vi = hojaP_().getDataRange().getValues(); vi.shift(); return json_({ filas: vi.filter(function (r) { return r[0]; }).map(function (r) { return { nombre: r[2], curso: r[3], par: r[4], nivel: r[5], xp: r[6], coins: r[7], profMax: r[8], ins: r[9] }; }) }); }
  var v = sh.getDataRange().getValues(); v.shift();
  if (q.id) { for (var i = 0; i < v.length; i++) if (String(v[i][0]).toUpperCase() === String(q.id).toUpperCase()) return json_({ datos: v[i][15] }); return json_({ datos: null }); }
  if (q.rank) return json_({ filas: v.filter(function (r) { return r[0]; }).map(function (r) { return { id: r[0], curso: r[2], par: r[3], pc: r[4], a: r[5], b: r[6], nivel: r[7], xp: r[8], nota: r[9], ok: r[10], total: r[11], racha: r[12], ins: r[13], zona: r[14], prof: r[16] }; }) });
  return json_({ ok: true });
}
function doPost(e) {
  var d = JSON.parse(e.postData.contents), lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if (d.modo === 'cfg') { if (String(d.clave) !== CLAVE) return json_({ error: 'clave' }); PropertiesService.getScriptProperties().setProperty('cfg', JSON.stringify(d.cfg || {})); return json_({ ok: true }); }
    if (d.modo === 'save') {
      var sh = hoja_(), n = sh.getLastRow(), fila = 0;
      if (n > 1) { var ids = sh.getRange(2, 1, n - 1, 1).getValues(); for (var i = 0; i < ids.length; i++) if (ids[i][0] === d.id) { fila = i + 2; break; } }
      var row = [d.id, new Date(), d.curso, d.par, d.pc, d.a, d.b, d.nivel, d.xp, d.nota, d.ok, d.total, d.racha, d.ins, d.zona, d.datos, d.prof || ''];
      if (sh.getRange(1, 17).getValue() !== 'Prof') sh.getRange(1, 17).setValue('Prof');
      if (fila) sh.getRange(fila, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
      return json_({ ok: true });
    }
    if (d.modo === 'carnets') { var sp = hojaP_(); (d.lista || []).forEach(function (c) { var n = sp.getLastRow(), fila = 0, old = {}; if (n > 1) { var kk = sp.getRange(2, 1, n - 1, 1).getValues(); for (var i = 0; i < kk.length; i++) if (kk[i][0] === c.clave) { fila = i + 2; try { old = JSON.parse(sp.getRange(fila, 11).getValue() || '{}'); } catch (x) {} break; } }
        var nw = {}; try { nw = JSON.parse(c.datos || '{}'); } catch (x) {} var pares = old.pares || {}; Object.keys(nw.pares || {}).forEach(function (id) { var a = pares[id] || {}, b = nw.pares[id] || {}; pares[id] = { xp: Math.max(a.xp || 0, b.xp || 0), coins: Math.max(a.coins || 0, b.coins || 0) }; });
        var prof = old.prof || {}; Object.keys(nw.prof || {}).forEach(function (f) { prof[f] = Math.max(prof[f] || 0, nw.prof[f] || 0); }); var items = old.items || {}; Object.keys(nw.items || {}).forEach(function (k) { items[k] = 1; });
        var mg = { pares: pares, prof: prof, items: items, gastado: Math.max(old.gastado || 0, nw.gastado || 0), eq: nw.eq || old.eq || {} }, xp = 0, co = 0, pm = 0; Object.keys(pares).forEach(function (id) { xp += pares[id].xp || 0; co += pares[id].coins || 0; }); Object.keys(prof).forEach(function (f) { pm = Math.max(pm, prof[f]); });
        var row = [c.clave, new Date(), c.nombre, c.curso, c.par, Math.floor(Math.sqrt(xp / 60)) + 1, xp, Math.max(0, co - mg.gastado), pm, c.ins, JSON.stringify(mg)]; if (fila) sp.getRange(fila, 1, 1, row.length).setValues([row]); else sp.appendRow(row); });
      return json_({ ok: true }); }
    return json_({ error: 'modo' });
  } finally { lock.releaseLock(); }
}
