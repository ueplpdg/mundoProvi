// MUNDO PROVIDENCIA · Retos profundos: 12 familias con escalera adaptativa de 60 niveles.
// Cada familia genera sus niveles por código (nunca se repiten iguales). Para COMPROBAR, J1 pulsa E y J2 pulsa ENTER a la vez.
(function () {
  const W = window.MPX = {};
  const rng = s => { let a = 0; for (const c of String(s)) a = (a * 31 + c.charCodeAt(0)) | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const ri = (R, a, b) => a + Math.floor(R() * (b - a + 1)), pick = (R, A) => A[Math.floor(R() * A.length)], shuf = (R, A) => { A = A.slice(); for (let i = A.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [A[i], A[j]] = [A[j], A[i]]; } return A; };
  W.FAM = [
    ['robot', '🤖', 'Robot programable', 'alg', 'Bloques → bucles → funciones'],
    ['flujo', '🔀', 'Diagrama vivo', 'alg', 'La máquina ejecuta su diagrama'],
    ['parsons', '🧩', 'Ordena el código', 'ele', 'Arduino línea por línea'],
    ['debug', '🐞', 'Depurador', 'ele', 'Encuentra y corrige el error'],
    ['gear', '⚙️', 'Trenes de engranajes', 'mec', 'Velocidad exacta'],
    ['circ', '🔌', 'Circuitos', 'ele', 'Conecta sin quemar nada'],
    ['hanoi', '🗼', 'Torre de Hanói', 'log', 'Planifica el mínimo de movimientos'],
    ['serie', '🔢', 'Series', 'num', 'Descubre la regla'],
    ['nono', '🟦', 'Nonogramas', 'log', 'Lógica de pistas'],
    ['mind', '🎯', 'Mastermind', 'log', 'Prueba hipótesis'],
    ['graf', '🧭', 'Rutas y redes', 'num', 'El camino más corto'],
    ['cripto', '🔐', 'Criptografía', 'len', 'Descifra el mensaje']
  ];
  W.INICIO = { '8vo': 1, '9no': 5, '10mo': 9, '3BGU': 14 };
  W.TITULO = l => l < 10 ? 'Aprendiz' : l < 20 ? 'Explorador' : l < 30 ? 'Técnico' : l < 40 ? 'Ingeniero' : l < 50 ? 'Maestro' : 'Leyenda';

  W.make = function (React) {
    if (W._c) return W._c;
    const { useState, useEffect, useRef } = React, h = React.createElement;
    const NAVY = '#0a1a3a', OK = '#1f9d55', ER = '#c8413a', AM = '#f2c21b', BL = '#2f7bff', PK = '#ff6b9a', MU = '#5b6478', CARD = '#ffffff', LN = '#dde3f0';
    const D = (st, ...c) => h('div', { style: st }, ...c);
    const Btn = (t, on, o) => h('button', { onClick: on, disabled: o && o.dis, style: Object.assign({ background: (o && o.bg) || NAVY, color: (o && o.c) || '#fff', border: (o && o.bd) ? '2px solid ' + o.bd : 'none', borderRadius: 10, padding: (o && o.pad) || '10px 14px', fontWeight: 900, fontSize: (o && o.fs) || 15, cursor: o && o.dis ? 'default' : 'pointer', opacity: o && o.dis ? 0.45 : 1, whiteSpace: 'nowrap', fontFamily: 'inherit' }, (o && o.st) || {}) }, t);
    const Card = (st, ...c) => D(Object.assign({ background: CARD, border: '2px solid ' + LN, borderRadius: 14, padding: 14, display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }, st || {}), ...c);
    const Tip = t => D({ background: '#eef4ff', border: '2px solid #c9dafc', borderRadius: 12, padding: '10px 12px', fontSize: 15, lineHeight: 1.45, color: NAVY }, t);
    const Mono = { fontFamily: "'IBM Plex Mono',Consolas,monospace" };

    // ---------- 1 · ROBOT PROGRAMABLE ----------
    function genRobot(R, L) {
      const n = Math.min(8, 4 + Math.floor(L / 10)), grid = [...Array(n)].map(() => Array(n).fill(0)), dens = Math.min(0.32, 0.08 + L * 0.005);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (R() < dens) grid[i][j] = 1;
      const s = [0, n - 1], g = [n - 1, 0]; grid[s[1]][s[0]] = 0; grid[g[1]][g[0]] = 0;
      const q = [[s[0], s[1]]], seen = { [s]: 1 }; while (q.length) { const [x, y] = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < n && Y < n && !grid[Y][X] && !seen[[X, Y]]) { seen[[X, Y]] = 1; q.push([X, Y]); } }); }
      if (!seen[g]) return genRobot(R, L);
      const par = {}, q2 = [s], vis = { [s]: 1 }; while (q2.length) { const c = q2.shift(); if (c[0] === g[0] && c[1] === g[1]) break; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const X = c[0] + dx, Y = c[1] + dy; if (X >= 0 && Y >= 0 && X < n && Y < n && !grid[Y][X] && !vis[[X, Y]]) { vis[[X, Y]] = 1; par[[X, Y]] = c; q2.push([X, Y]); } }); }
      const camino = []; for (let c = g; c; c = par[c]) camino.unshift(c); const dirs = camino.slice(1).map((c, i) => [c[0] - camino[i][0], c[1] - camino[i][1]].join());
      let est = 0, d0 = '0,-1', run = 0; const cierra = () => { if (run) est += L >= 8 && run > 2 ? 2 : run; run = 0; }; dirs.forEach(d => { if (d !== d0) { cierra(); est += d === ['0,-1', '1,0', '0,1', '-1,0'][(['0,-1', '1,0', '0,1', '-1,0'].indexOf(d0) + 2) % 4] ? 2 : 1; d0 = d; } run++; }); cierra();
      const lim = Math.max(L < 8 ? 99 : L < 20 ? 12 : L < 35 ? 9 : 7, est + (L < 35 ? 2 : 0));
      return { n, grid, s, g, lim, loops: L >= 8, func: L >= 20 };
    }
    function runRobot(P, prog) {
      let x = P.s[0], y = P.s[1], d = 0; const D4 = [[0, -1], [1, 0], [0, 1], [-1, 0]], path = [[x, y, d]];
      const exec = (list, depth) => { for (const b of list) { if (path.length > 300 || depth > 6) return false; if (b === 'F') { const X = x + D4[d][0], Y = y + D4[d][1]; if (X < 0 || Y < 0 || X >= P.n || Y >= P.n || P.grid[Y][X]) { path.push([x, y, d, 'X']); return false; } x = X; y = Y; } else if (b === 'L') d = (d + 3) % 4; else if (b === 'R') d = (d + 1) % 4; else if (b && b.rep) { for (let k = 0; k < b.rep; k++) if (!exec(b.body, depth + 1)) return false; } else if (b === 'P') { if (!exec(prog.f || [], depth + 1)) return false; } path.push([x, y, d]); } return true; };
      exec(prog.m, 0); return { path, ok: x === P.g[0] && y === P.g[1] };
    }
    function Robot(p) {
      const [P] = useState(() => genRobot(p.R, p.L)), [m, setM] = useState([]), [f, setF] = useState([]), [ed, setEd] = useState('m'), [rep, setRep] = useState(null), [anim, setAnim] = useState(null), [msg, setMsg] = useState('');
      const cnt = l => l.reduce((a, b) => a + (b && b.rep ? 1 + cnt(b.body) : 1), 0), total = cnt(m) + cnt(f);
      const add = b => { if (rep) { setRep(Object.assign({}, rep, { body: rep.body.concat([b]) })); return; } (ed === 'm' ? setM : setF)(l => l.concat([b])); };
      const play = () => { const r = runRobot(P, { m, f }); let i = 0; setMsg(''); const t = setInterval(() => { setAnim(r.path[Math.min(i, r.path.length - 1)]); i++; if (i > r.path.length) { clearInterval(t); setMsg(r.ok ? (total > P.lim ? 'Llegó, pero usaron ' + total + ' bloques (máximo ' + P.lim + '). Usen bucles' + (P.func ? ' o la función P' : '') + '.' : '¡Llegó! Pulsen E + ENTER para comprobar.') : 'No llegó a la meta. Revisen el giro o los avances.'); } }, 240); };
      p.useCheck(() => { const r = runRobot(P, { m, f }); return r.ok && total <= P.lim ? [true, 'Programa correcto con ' + total + ' bloques.'] : [false, r.ok ? 'Demasiados bloques: ' + total + ' de ' + P.lim + '.' : 'El robot no llega a la meta.']; });
      const pos = anim || [P.s[0], P.s[1], 0], cs = Math.min(52, Math.floor(360 / P.n));
      const chip = (b, i, del) => D({ background: b === 'F' ? BL : b === 'L' || b === 'R' ? '#8e5be0' : b === 'P' ? AM : OK, color: b === 'P' ? NAVY : '#fff', borderRadius: 8, padding: '6px 9px', fontWeight: 900, fontSize: 14, cursor: del ? 'pointer' : 'default', display: 'flex', gap: 4, alignItems: 'center' }, b === 'F' ? '⬆ avanza' : b === 'L' ? '↺ izq.' : b === 'R' ? '↻ der.' : b === 'P' ? 'P' : '🔁 ' + b.rep + '× [ ' + b.body.map(x => x === 'F' ? '⬆' : x === 'L' ? '↺' : x === 'R' ? '↻' : 'P').join(' ') + ' ]');
      const lista = (l, set) => D({ display: 'flex', flexWrap: 'wrap', gap: 6, minHeight: 40, background: '#f4f7fc', borderRadius: 10, padding: 8 }, ...l.map((b, i) => h('div', { key: i, onClick: () => set(l.filter((_, k) => k !== i)) }, chip(b, i, true))), l.length ? null : D({ color: MU, fontSize: 14 }, 'vacío · toquen un bloque para quitarlo'));
      return D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 14 },
        Card({ alignItems: 'center' }, D({ display: 'grid', gridTemplateColumns: 'repeat(' + P.n + ',' + cs + 'px)', gap: 3 }, ...P.grid.flatMap((row, y) => row.map((c, x) => { const here = pos[0] === x && pos[1] === y, goal = P.g[0] === x && P.g[1] === y;
          return D({ key: x + '_' + y, width: cs, height: cs, borderRadius: 6, background: c ? '#3a4250' : goal ? '#dff6e8' : '#eef1f6', border: goal ? '3px solid ' + OK : '1px solid ' + LN, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: cs * 0.55, transform: here ? 'rotate(' + pos[2] * 90 + 'deg)' : 'none', transition: 'transform .2s' }, here ? (pos[3] ? '💥' : '🤖') : goal ? '🏁' : c ? '🧱' : ''); }))),
          D({ fontSize: 14, color: MU }, 'El robot empieza mirando hacia ARRIBA · máximo ' + (P.lim > 50 ? 'sin límite' : P.lim + ' bloques') + ' · usados: ' + total)),
        Card({}, D({ display: 'flex', gap: 6, flexWrap: 'wrap' }, Btn('⬆ avanza', () => add('F'), { bg: BL }), Btn('↺ izquierda', () => add('L'), { bg: '#8e5be0' }), Btn('↻ derecha', () => add('R'), { bg: '#8e5be0' }), P.func ? Btn('P (función)', () => add('P'), { bg: AM, c: NAVY }) : null),
          P.loops ? D({ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }, rep ? D({ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }, chip(rep), Btn('✓ cerrar bucle', () => { if (rep.body.length) (ed === 'm' ? setM : setF)(l => l.concat([rep])); setRep(null); }, { bg: OK }), Btn('✕', () => setRep(null), { bg: '#fff', c: ER, bd: ER })) : [2, 3, 4, 5].map(k => Btn('🔁 repetir ' + k + '×', () => setRep({ rep: k, body: [] }), { bg: OK, key: k }))) : null,
          P.func ? D({ display: 'flex', gap: 6 }, Btn('Programa principal', () => setEd('m'), { bg: ed === 'm' ? NAVY : '#fff', c: ed === 'm' ? '#fff' : NAVY, bd: NAVY }), Btn('Función P', () => setEd('f'), { bg: ed === 'f' ? AM : '#fff', c: NAVY, bd: AM })) : null,
          D({ fontWeight: 900, fontSize: 14 }, 'PROGRAMA'), lista(m, setM), P.func ? D({ fontWeight: 900, fontSize: 14 }, 'FUNCIÓN P') : null, P.func ? lista(f, setF) : null,
          D({ display: 'flex', gap: 8 }, Btn('▶ Probar', play, { bg: OK }), Btn('Borrar todo', () => { setM([]); setF([]); setAnim(null); setMsg(''); }, { bg: '#fff', c: NAVY, bd: LN })), msg ? Tip(msg) : null));
    }

    // ---------- 2 · DIAGRAMA DE FLUJO VIVO ----------
    const SIS = [
      { n: 'Luz del pasillo', s: 'luz', u: '', max: 1023, act: ['Encender lámpara', 'Apagar lámpara'], q: 'si hay poca luz', op: '<', th: 400 },
      { n: 'Ventilador del aula', s: 'temperatura', u: '°C', max: 40, act: ['Encender ventilador', 'Apagar ventilador'], q: 'si hace calor', op: '>', th: 26 },
      { n: 'Riego de la maceta', s: 'humedad', u: '%', max: 100, act: ['Encender bomba', 'Apagar bomba'], q: 'si la tierra está seca', op: '<', th: 30 },
      { n: 'Alarma de humo', s: 'humo', u: '', max: 1023, act: ['Sonar alarma', 'Silencio'], q: 'si hay humo', op: '>', th: 500 }];
    function Flujo(p) {
      const [S] = useState(() => { const s = pick(p.R, SIS), dos = p.L >= 15, th2 = dos ? Math.round(s.th + (s.op === '<' ? -1 : 1) * s.max * 0.15) : null; return Object.assign({}, s, { dos, th2, rep: p.L >= 30 }); });
      const [op, setOp] = useState(''), [th, setTh] = useState(Math.round(S.max / 2)), [si, setSi] = useState(''), [no, setNo] = useState(''), [res, setRes] = useState(null);
      const casos = [...Array(S.dos ? 6 : 4)].map((_, i) => Math.round(S.max * (0.08 + i * (0.84 / ((S.dos ? 6 : 4) - 1)))));
      const want = v => (S.op === '<' ? v < S.th : v > S.th);
      const got = v => { if (!op || !si || !no) return null; const c = op === '<' ? v < th : v > th; return c ? si : no; };
      const probar = () => setRes(casos.map(v => ({ v, ok: got(v) === (want(v) ? S.act[0] : S.act[1]) })));
      p.useCheck(() => { const r = casos.map(v => got(v) === (want(v) ? S.act[0] : S.act[1])); return r.every(Boolean) ? [true, 'El diagrama funciona en todos los casos.'] : [false, 'Falla en ' + r.filter(x => !x).length + ' de ' + r.length + ' casos. Prueben antes de comprobar.']; });
      const box = (t, bg, st) => D(Object.assign({ background: bg, color: '#fff', borderRadius: 10, padding: '8px 12px', fontWeight: 800, textAlign: 'center', fontSize: 15 }, st || {}), t);
      const sel = (v, set, opts, ph) => h('select', { value: v, onChange: e => set(e.target.value), style: { fontSize: 15, padding: '6px 8px', borderRadius: 8, border: '2px solid ' + BL, fontWeight: 700, fontFamily: 'inherit' } }, h('option', { value: '' }, ph), ...opts.map(o => h('option', { key: o, value: o }, o)));
      return D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 14 },
        Card({ alignItems: 'center' }, Tip(['Sistema: ', h('b', null, S.n), '. Debe hacer «' + S.act[0] + '» ' + S.q + ' (' + S.s + ' ' + S.op + ' ' + S.th + S.u + '); si no, «' + S.act[1] + '».']),
          box('INICIO', NAVY, { borderRadius: 999 }), D({ fontSize: 20 }, '↓'), box('Leer ' + S.s, '#8e5be0'), D({ fontSize: 20 }, '↓'),
          D({ background: '#fff4cc', border: '3px solid ' + AM, padding: '14px 18px', transform: 'rotate(0deg)', borderRadius: 10, display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }, '¿' + S.s, sel(op, setOp, ['<', '>'], '?'), h('input', { type: 'number', value: th, onChange: e => setTh(Number(e.target.value)), style: { width: 80, fontSize: 15, padding: 6, borderRadius: 8, border: '2px solid ' + BL, fontWeight: 700 } }), S.u + '?'),
          D({ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }, D({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }, D({ fontWeight: 900, color: OK }, 'Sí ↓'), sel(si, setSi, S.act, 'acción…')), D({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }, D({ fontWeight: 900, color: ER }, 'No ↓'), sel(no, setNo, S.act, 'acción…'))),
          D({ fontSize: 14, color: MU }, '↺ vuelve a leer (para siempre)')),
        Card({}, D({ fontWeight: 900 }, 'Pruebas de la máquina'), Btn('▶ Ejecutar con ' + casos.length + ' valores', probar, { bg: OK }),
          res ? D({ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 6 }, ...res.map((r, i) => D({ key: i, background: r.ok ? '#e3f6ea' : '#fde8e6', border: '2px solid ' + (r.ok ? OK : ER), borderRadius: 10, padding: 8, fontSize: 14 }, S.s + ' = ' + r.v + S.u, D({ fontWeight: 900 }, (got(r.v) || '—') + (r.ok ? ' ✓' : ' ✗'))))) : Tip('Completen el rombo y las dos acciones, luego ejecuten. Cada tarjeta verde es un caso que funciona.')));
    }

    // ---------- 3 · PARSONS (ordenar código) ----------
    const PROG = [
      ['Parpadeo del LED', ['void setup() {', '  pinMode(13, OUTPUT);', '}', 'void loop() {', '  digitalWrite(13, HIGH);', '  delay(500);', '  digitalWrite(13, LOW);', '  delay(500);', '}'], ['  pinMode(13, INPUT);', '  digitalWrite(13, OUTPUT);']],
      ['Botón y LED', ['void setup() {', '  pinMode(2, INPUT);', '  pinMode(13, OUTPUT);', '}', 'void loop() {', '  if (digitalRead(2) == HIGH) {', '    digitalWrite(13, HIGH);', '  } else {', '    digitalWrite(13, LOW);', '  }', '}'], ['  if (digitalRead(2) = HIGH) {', '  pinMode(2, OUTPUT);']],
      ['Sensor de luz', ['void setup() {', '  Serial.begin(9600);', '}', 'void loop() {', '  int luz = analogRead(A0);', '  Serial.println(luz);', '  delay(200);', '}'], ['  int luz = digitalRead(A0);', '  Serial.begin(luz);']],
      ['Semáforo', ['void loop() {', '  digitalWrite(12, HIGH);', '  delay(5000);', '  digitalWrite(12, LOW);', '  digitalWrite(11, HIGH);', '  delay(2000);', '  digitalWrite(11, LOW);', '}'], ['  delay(5);', '  digitalWrite(11, 2000);']],
      ['Servo de la puerta', ['#include <Servo.h>', 'Servo puerta;', 'void setup() {', '  puerta.attach(9);', '}', 'void loop() {', '  puerta.write(90);', '  delay(1000);', '  puerta.write(0);', '  delay(1000);', '}'], ['  puerta.write(900);', '  puerta.attach(A9);']]];
    function Parsons(p) {
      const [Q] = useState(() => { const b = pick(p.R, PROG.slice(0, Math.min(PROG.length, 2 + Math.floor(p.L / 8)))), nd = p.L < 10 ? 0 : p.L < 30 ? 1 : 2; return { n: b[0], ok: b[1], pool: shuf(p.R, b[1].concat(b[2].slice(0, nd))) }; });
      const [seq, setSeq] = useState([]);
      p.useCheck(() => { const t = seq.map(i => Q.pool[i]); const bad = t.findIndex((x, i) => x !== Q.ok[i]); return bad < 0 && t.length === Q.ok.length ? [true, '¡El programa compila y funciona!'] : [false, t.length !== Q.ok.length ? 'El programa tiene ' + Q.ok.length + ' líneas; llevan ' + t.length + '.' : 'La línea ' + (bad + 1) + ' no va ahí' + (Q.ok.includes(t[bad]) ? '.' : ': es un distractor con error.')]; });
      return D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 14 },
        Card({}, D({ fontWeight: 900 }, 'Líneas desordenadas · ' + Q.n), Tip(p.L < 10 ? 'Toquen las líneas en orden. setup() va primero, loop() después.' : 'Cuidado: hay líneas con error que NO deben usar.'),
          ...Q.pool.map((l, i) => h('button', { key: i, disabled: seq.includes(i), onClick: () => setSeq(seq.concat([i])), style: Object.assign({ textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: '2px solid ' + (seq.includes(i) ? LN : BL), background: seq.includes(i) ? '#eef1f6' : '#0f1720', color: seq.includes(i) ? MU : '#dfe8f5', fontSize: 14, whiteSpace: 'pre', cursor: 'pointer' }, Mono) }, l))),
        Card({}, D({ fontWeight: 900 }, 'Su programa'), D(Object.assign({ background: '#0f1720', color: '#dfe8f5', borderRadius: 10, padding: 10, minHeight: 120, whiteSpace: 'pre', fontSize: 14, overflowX: 'auto' }, Mono), seq.length ? seq.map((i, k) => (k + 1) + '  ' + Q.pool[i]).join('\n') : '// toquen las líneas…'),
          D({ display: 'flex', gap: 8 }, Btn('↶ Quitar la última', () => setSeq(seq.slice(0, -1)), { bg: '#fff', c: NAVY, bd: LN, dis: !seq.length }), Btn('Borrar', () => setSeq([]), { bg: '#fff', c: ER, bd: ER }))));
    }

    // ---------- 4 · DEPURADOR ----------
    const BUGS = [
      [['void setup() {', '  pinMode(13, OUTPUT);', '}', 'void loop() {', '  digitalWrite(13, HIGH)', '  delay(1000);', '}'], 4, ['  digitalWrite(13, HIGH);', '  digitalWrite(13, LOW);', '  digitalWrite(HIGH, 13);'], 'Falta el punto y coma.'],
      [['void setup() {', '  pinMode(13, OUTPUT);', '}', 'void loop() {', '  digitalwrite(13, HIGH);', '  delay(500);', '}'], 4, ['  digitalWrite(13, HIGH);', '  DigitalWrite(13, HIGH);', '  digitalwrite(13, high);'], 'Arduino distingue mayúsculas: digitalWrite.'],
      [['void loop() {', '  int t = analogRead(A0);', '  if (t = 500) {', '    digitalWrite(8, HIGH);', '  }', '}'], 2, ['  if (t == 500) {', '  if (t => 500) {', '  if (t === 500) {'], 'Para comparar se usa ==; un solo = guarda.'],
      [['void setup() {', '  pinMode(9, OUTPUT);', '}', 'void loop() {', '  digitalWrite(9, HIGH);', '  digitalWrite(9, LOW);', '}'], 5, ['  delay(500);\n  digitalWrite(9, LOW);', '  digitalWrite(9, LOW);;', '  digitalWrite(9, HIGH);'], 'Sin delay el cambio es tan rápido que no se ve.'],
      [['void setup() {', '  pinMode(2, OUTPUT);', '}', 'void loop() {', '  if (digitalRead(2) == HIGH) {', '    digitalWrite(13, HIGH);', '  }', '}'], 1, ['  pinMode(2, INPUT);', '  pinMode(2, HIGH);', '  digitalRead(2, INPUT);'], 'Un botón es una ENTRADA: INPUT.'],
      [['void loop() {', '  int d = medir();', '  if (d < 10) {', '    abrir();', '  } else {', '    abrir();', '  }', '}'], 5, ['    cerrar();', '    abrir(10);', '    d = 10;'], 'En el caso contrario (else) la puerta debe cerrarse.']];
    function Debug(p) {
      const [Q] = useState(() => { const b = pick(p.R, BUGS.slice(0, Math.min(BUGS.length, 2 + Math.floor(p.L / 6)))); return { code: b[0], bad: b[1], fix: shuf(p.R, b[2]), ans: b[2][0], ex: b[3] }; });
      const [ln, setLn] = useState(null), [fx, setFx] = useState('');
      p.useCheck(() => ln === Q.bad && fx === Q.ans ? [true, '¡Corregido! ' + Q.ex] : [false, ln !== Q.bad ? 'El error no está en la línea ' + ((ln == null ? 0 : ln) + 1) + '.' : 'Esa corrección no compila o no hace lo que se pide.']);
      return D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 14 },
        Card({}, D({ fontWeight: 900 }, '1 · Toquen la línea con error'), D(Object.assign({ background: '#0f1720', borderRadius: 10, padding: 8 }, Mono), ...Q.code.map((l, i) => h('div', { key: i, onClick: () => setLn(i), style: { cursor: 'pointer', padding: '3px 8px', borderRadius: 6, whiteSpace: 'pre', fontSize: 14, color: ln === i ? NAVY : '#dfe8f5', background: ln === i ? AM : 'transparent' } }, (i + 1) + '  ' + l)))),
        Card({}, D({ fontWeight: 900 }, '2 · Elijan la corrección'), ...Q.fix.map((f, i) => h('button', { key: i, onClick: () => setFx(f), style: Object.assign({ textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: '2px solid ' + (fx === f ? OK : LN), background: fx === f ? '#e3f6ea' : '#fff', fontSize: 14, whiteSpace: 'pre', cursor: 'pointer' }, Mono) }, f)), p.L < 12 ? Tip('Pista: revisen punto y coma, mayúsculas, = y ==, INPUT/OUTPUT y los delay.') : null));
    }

    // ---------- 5 · TRENES DE ENGRANAJES ----------
    const DT = [8, 10, 12, 16, 20, 24, 30, 36, 40];
    function Gear(p) {
      const [Q] = useState(() => { const pares = p.L < 12 ? 1 : p.L < 30 ? 2 : 3, rpm = pick(p.R, [60, 90, 120, 180, 240]); let r = 1; const sol = []; for (let k = 0; k < pares; k++) { let a, b; do { a = pick(p.R, DT); b = pick(p.R, DT); } while (a === b); sol.push([a, b]); r *= a / b; } const out = Math.round(rpm * r * 100) / 100; return { pares, rpm, out, sentido: pares % 2 ? 'contrario' : 'igual' }; });
      const [g, setG] = useState([...Array(Q.pares)].map(() => [12, 12]));
      const ratio = g.reduce((a, [x, y]) => a * x / y, 1), out = Math.round(Q.rpm * ratio * 100) / 100;
      p.useCheck(() => Math.abs(out - Q.out) < 0.01 ? [true, 'Salida exacta: ' + out + ' rpm.'] : [false, 'La salida da ' + out + ' rpm; necesitan ' + Q.out + ' rpm.']);
      const [ang, setAng] = useState(0); useEffect(() => { const t = setInterval(() => setAng(a => a + 3), 40); return () => clearInterval(t); }, []);
      const rueda = (n, k, sign) => { const r = 10 + n * 0.9; return h('svg', { width: 2 * r + 10, height: 2 * r + 10, viewBox: (-r - 5) + ' ' + (-r - 5) + ' ' + (2 * r + 10) + ' ' + (2 * r + 10), key: k }, h('g', { transform: 'rotate(' + (sign * ang * 12 / n) + ')' }, h('circle', { r: r - 3, fill: '#c9ccd1', stroke: '#5b6478', strokeWidth: 2 }), ...[...Array(n)].map((_, i) => h('rect', { key: i, x: -2.5, y: -r - 2, width: 5, height: 6, fill: '#8a8f98', transform: 'rotate(' + (360 / n * i) + ')' })), h('circle', { r: 3, fill: NAVY }), h('line', { x1: 0, y1: 0, x2: 0, y2: -(r - 8), stroke: ER, strokeWidth: 2 })), h('text', { y: 4, textAnchor: 'middle', fontSize: 11, fontWeight: 900, fill: NAVY }, n)); };
      return D({ display: 'flex', flexDirection: 'column', gap: 12 },
        Tip(['Motor: ', h('b', null, Q.rpm + ' rpm'), '. Necesitan una salida de ', h('b', null, Q.out + ' rpm'), ' usando ' + Q.pares + ' par' + (Q.pares > 1 ? 'es' : '') + ' de engranajes. Regla: salida = entrada × (dientes motriz ÷ dientes conducido).']),
        ...g.map(([a, b], i) => Card({ key: i }, D({ fontWeight: 900 }, 'Par ' + (i + 1) + (i ? ' (en el mismo eje que el conducido anterior)' : '')), D({ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' },
          D({ display: 'flex', flexDirection: 'column', gap: 4 }, D({ fontSize: 13, color: MU }, 'MOTRIZ'), D({ display: 'flex', gap: 4, flexWrap: 'wrap' }, ...DT.map(n => Btn(String(n), () => setG(g.map((x, k) => k === i ? [n, x[1]] : x)), { bg: a === n ? BL : '#fff', c: a === n ? '#fff' : NAVY, bd: LN, pad: '5px 8px', fs: 13, key: n })))),
          D({ display: 'flex', gap: 0, alignItems: 'center' }, rueda(a, 'a', 1), rueda(b, 'b', -1)),
          D({ display: 'flex', flexDirection: 'column', gap: 4 }, D({ fontSize: 13, color: MU }, 'CONDUCIDO'), D({ display: 'flex', gap: 4, flexWrap: 'wrap' }, ...DT.map(n => Btn(String(n), () => setG(g.map((x, k) => k === i ? [x[0], n] : x)), { bg: b === n ? PK : '#fff', c: b === n ? '#fff' : NAVY, bd: LN, pad: '5px 8px', fs: 13, key: n }))))))),
        Card({ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 }, D({ fontSize: 15 }, Q.rpm + ' × ' + g.map(([a, b]) => '(' + a + '/' + b + ')').join(' × ') + ' ='), D({ fontSize: 30, fontWeight: 900, color: Math.abs(out - Q.out) < 0.01 ? OK : NAVY }, out + ' rpm'), D({ color: MU, fontSize: 14 }, 'meta: ' + Q.out + ' rpm')));
    }

    // ---------- 6 · CIRCUITOS ----------
    const COMP = [
      { n: 'LED', pins: [['Pata larga (+)', 'D13 con resistencia 220 Ω'], ['Pata corta (−)', 'GND']], op: ['D13 con resistencia 220 Ω', 'D13 directo', 'GND', '5V', 'A0'] },
      { n: 'Sensor de luz (LDR)', pins: [['Pata 1', '5V'], ['Pata 2', 'A0 y resistencia 10 kΩ a GND']], op: ['5V', 'A0 y resistencia 10 kΩ a GND', 'D13', 'GND directo', 'D2'] },
      { n: 'Botón', pins: [['Pata 1', '5V'], ['Pata 2', 'D2 y resistencia 10 kΩ a GND']], op: ['5V', 'D2 y resistencia 10 kΩ a GND', 'A0', 'D13 con resistencia 220 Ω', 'GND'] },
      { n: 'Ultrasónico HC-SR04', pins: [['VCC', '5V'], ['Trig', 'D9'], ['Echo', 'D10'], ['GND', 'GND']], op: ['5V', 'D9', 'D10', 'GND', 'A0', '3.3V'] },
      { n: 'Servomotor', pins: [['Marrón', 'GND'], ['Rojo', '5V'], ['Naranja (señal)', 'D9 (PWM)']], op: ['GND', '5V', 'D9 (PWM)', 'D2', 'A0'] },
      { n: 'Relé + bomba', pins: [['IN', 'D7'], ['VCC', '5V'], ['GND', 'GND'], ['Bomba', 'COM y NO del relé con su propia fuente']], op: ['D7', '5V', 'GND', 'COM y NO del relé con su propia fuente', 'D7 directo a la bomba', 'A0'] }];
    function Circ(p) {
      const [Q] = useState(() => shuf(p.R, COMP.slice(0, Math.min(COMP.length, 2 + Math.floor(p.L / 7)))).slice(0, p.L < 20 ? 1 : 2));
      const [a, setA] = useState({}), all = Q.flatMap((c, i) => c.pins.map((pp, k) => [i + '.' + k, pp[1]]));
      p.useCheck(() => { const mal = all.filter(([k, v]) => a[k] !== v); return mal.length ? [false, mal.length + ' conexión' + (mal.length > 1 ? 'es' : '') + ' incorrecta' + (mal.length > 1 ? 's' : '') + '. Un error real podría quemar el componente.'] : [true, 'Circuito correcto: nada se quema y todo funciona.']; });
      return D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 14 }, ...Q.map((c, i) => Card({ key: i }, D({ fontWeight: 900, fontSize: 17 }, '🔌 ' + c.n), ...c.pins.map(([pn], k) => D({ key: k, display: 'flex', flexDirection: 'column', gap: 4 }, D({ fontWeight: 800, fontSize: 14 }, pn + ' →'), h('select', { value: a[i + '.' + k] || '', onChange: e => setA(Object.assign({}, a, { [i + '.' + k]: e.target.value })), style: { fontSize: 14, padding: '7px 8px', borderRadius: 8, border: '2px solid ' + BL, fontFamily: 'inherit' } }, h('option', { value: '' }, '¿a dónde va?'), ...c.op.map(o => h('option', { key: o, value: o }, o))))))), Tip('Reglas: + a la señal con resistencia, − a GND. Los sensores analógicos van a A0–A5. El servo usa un pin PWM (~). Los motores y bombas nunca van directo al Arduino.'));
    }

    // ---------- 7 · TORRE DE HANÓI ----------
    function Hanoi(p) {
      const n = Math.min(7, 3 + Math.floor(p.L / 12)), [T, setT] = useState(() => [[...Array(n)].map((_, i) => n - i), [], []]), [sel, setSel] = useState(null), [mv, setMv] = useState(0), min = 2 ** n - 1;
      const toca = i => { if (sel == null) { if (T[i].length) setSel(i); return; } if (sel === i) return setSel(null); const d = T[sel][T[sel].length - 1], top = T[i][T[i].length - 1]; if (top && top < d) return setSel(null); const N = T.map(x => x.slice()); N[sel].pop(); N[i].push(d); setT(N); setMv(mv + 1); setSel(null); };
      const tope = p.L < 24 ? min + Math.ceil(min * 0.5) : p.L < 40 ? min + 2 : min;
      p.useCheck(() => T[2].length === n ? (mv <= tope ? [true, 'Torre completa en ' + mv + ' movimientos (mínimo posible: ' + min + ').'] : [false, 'Lo lograron en ' + mv + ' movimientos; el máximo para este nivel es ' + tope + '.']) : [false, 'Todavía no están todos los discos en la torre C.']);
      const COL = ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#3498db', '#8e5be0', '#ff6b9a'];
      return D({ display: 'flex', flexDirection: 'column', gap: 12 }, Tip('Pasen todos los discos a la torre C. Nunca un disco grande sobre uno pequeño. Movimientos: ' + mv + ' · máximo permitido: ' + tope + ' · mínimo posible: ' + min + '.'),
        D({ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 10 }, ...T.map((t, i) => h('div', { key: i, onClick: () => toca(i), style: { background: sel === i ? '#fff4cc' : '#fff', border: '3px solid ' + (sel === i ? AM : LN), borderRadius: 14, height: 40 + n * 26, display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', padding: 8, cursor: 'pointer', position: 'relative' } },
          D({ position: 'absolute', bottom: 8, top: 24, width: 8, background: '#8a6f55', borderRadius: 4 }), ...t.map((d, k) => D({ key: k, width: (24 + d * 13) + '%', height: 22, background: COL[d - 1], borderRadius: 8, marginTop: 3, zIndex: 1, border: '2px solid rgba(0,0,0,.15)' })), D({ position: 'absolute', top: 2, fontWeight: 900, color: MU }, 'ABC'[i])))),
        Btn('↺ Reiniciar', () => { setT([[...Array(n)].map((_, i) => n - i), [], []]); setMv(0); setSel(null); }, { bg: '#fff', c: NAVY, bd: LN, st: { alignSelf: 'flex-start' } }));
    }

    // ---------- 8 · SERIES ----------
    function genSerie(R, L) {
      const t = L < 6 ? 0 : L < 14 ? ri(R, 0, 1) : L < 24 ? ri(R, 0, 3) : ri(R, 1, 5), a = ri(R, 1, 9), d = ri(R, 2, 4 + Math.floor(L / 5));
      let s, r;
      if (t === 0) { s = [...Array(6)].map((_, i) => a + i * d); r = 'Se suma ' + d + ' cada vez.'; }
      else if (t === 1) { const q = ri(R, 2, 3); s = [...Array(6)].map((_, i) => a * q ** i); r = 'Se multiplica por ' + q + '.'; }
      else if (t === 2) { const e = ri(R, 1, 3); s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] + d + (i - 1) * e); r = 'Las diferencias crecen de ' + e + ' en ' + e + ' (' + d + ', ' + (d + e) + ', ' + (d + 2 * e) + '…).'; }
      else if (t === 3) { const b = ri(R, 2, 5); s = [a, b]; for (let i = 2; i < 6; i++) s.push(s[i - 1] + s[i - 2]); r = 'Cada número es la suma de los dos anteriores.'; }
      else if (t === 4) { const e = ri(R, 1, 6); s = [a]; for (let i = 1; i < 6; i++) s.push(i % 2 ? s[i - 1] + d : s[i - 1] - e); r = 'Se alterna: +' + d + ', −' + e + '.'; }
      else { s = [...Array(6)].map((_, i) => (i + a) ** 2 - d); r = 'Son cuadrados (' + a + '², ' + (a + 1) + '²…) menos ' + d + '.'; }
      return { s, r };
    }
    function Serie(p) {
      const [Q] = useState(() => genSerie(p.R, p.L)), [v, setV] = useState('');
      p.useCheck(() => Number(v) === Q.s[5] ? [true, Q.r] : [false, 'No es ' + (v || '—') + '. Busquen qué cambia de un número al siguiente.']);
      return D({ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }, D({ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }, ...Q.s.slice(0, 5).map((x, i) => D({ key: i, minWidth: 64, padding: '14px 10px', borderRadius: 14, background: NAVY, color: '#fff', fontSize: 26, fontWeight: 900, textAlign: 'center' }, String(x).replace('-', '−'))), h('input', { value: v, onChange: e => setV(e.target.value.replace(/[^\d-]/g, '')), placeholder: '?', style: { width: 90, fontSize: 26, fontWeight: 900, textAlign: 'center', borderRadius: 14, border: '3px dashed ' + AM, padding: 10 } })),
        D({ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }, ...Q.s.slice(1, 5).map((x, i) => D({ key: i, background: '#eef4ff', borderRadius: 999, padding: '4px 10px', fontWeight: 800, color: BL }, Q.s[i] + ' → ' + x + ' : ' + ((x - Q.s[i] >= 0 ? '+' : '−') + Math.abs(x - Q.s[i]))))), Tip('Las diferencias están debajo. Si no son iguales, miren cómo cambian ellas, o prueben multiplicar.'));
    }

    // ---------- 9 · NONOGRAMA ----------
    function Nono(p) {
      const [Q] = useState(() => { const n = Math.min(10, 5 + Math.floor(p.L / 12)); let g; do { g = [...Array(n)].map(() => [...Array(n)].map(() => (p.R() < 0.55 ? 1 : 0))); } while (g.flat().every(x => !x)); const cl = a => { const o = []; let c = 0; a.forEach(x => { if (x) c++; else if (c) { o.push(c); c = 0; } }); if (c) o.push(c); return o.length ? o : [0]; }; return { n, g, fil: g.map(cl), col: g[0].map((_, j) => cl(g.map(r => r[j]))), cl }; });
      const [m, setM] = useState(() => [...Array(Q.n)].map(() => Array(Q.n).fill(0)));
      const tg = (i, j) => setM(m.map((r, a) => r.map((x, b) => a === i && b === j ? (x + 1) % 3 : x)));
      p.useCheck(() => { const okF = m.every((r, i) => Q.cl(r.map(x => x === 1 ? 1 : 0)).join() === Q.fil[i].join()), okC = m[0].every((_, j) => Q.cl(m.map(r => r[j] === 1 ? 1 : 0)).join() === Q.col[j].join()); return okF && okC ? [true, 'Todas las pistas se cumplen.'] : [false, 'Hay filas o columnas que no cumplen su pista.']; });
      const cs = Math.min(36, Math.floor(330 / Q.n));
      return D({ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }, Tip('Los números dicen cuántas casillas seguidas se pintan en cada fila y columna (en orden, con al menos un espacio entre grupos). Toquen: 1 vez = pintar, 2 veces = ✕ (vacía seguro), 3 = borrar.'),
        h('table', { style: { borderCollapse: 'collapse' } }, h('tbody', null, h('tr', null, h('td'), ...Q.col.map((c, j) => h('td', { key: j, style: { verticalAlign: 'bottom', textAlign: 'center', fontSize: 12, fontWeight: 900, color: BL, padding: '0 2px', lineHeight: 1.15 } }, c.map((x, k) => h('div', { key: k }, x))))),
          ...m.map((r, i) => h('tr', { key: i }, h('td', { style: { textAlign: 'right', paddingRight: 6, fontSize: 12, fontWeight: 900, color: PK, whiteSpace: 'nowrap' } }, Q.fil[i].join(' ')), ...r.map((x, j) => h('td', { key: j, onClick: () => tg(i, j), style: { width: cs, height: cs, border: '1px solid #9aa6c4', background: x === 1 ? NAVY : '#fff', textAlign: 'center', color: ER, fontWeight: 900, cursor: 'pointer', borderRight: (j % 5 === 4 ? '2px solid ' + NAVY : '1px solid #9aa6c4'), borderBottom: (i % 5 === 4 ? '2px solid ' + NAVY : '1px solid #9aa6c4') } }, x === 2 ? '✕' : '')))))));
    }

    // ---------- 10 · MASTERMIND ----------
    const MC = ['#e74c3c', '#2f7bff', '#2ecc71', '#f1c40f', '#8e5be0', '#ff8a3d'];
    function Mind(p) {
      const [Q] = useState(() => { const k = p.L < 15 ? 3 : p.L < 35 ? 4 : 5, c = p.L < 10 ? 4 : p.L < 30 ? 5 : 6; return { k, c, code: [...Array(k)].map(() => ri(p.R, 0, c - 1)), max: k === 3 ? 7 : k === 4 ? 8 : 9 }; });
      const [cur, setCur] = useState([]), [hist, setHist] = useState([]);
      const score = g => { let neg = 0, bl = 0; const a = [], b = []; g.forEach((x, i) => { if (x === Q.code[i]) neg++; else { a.push(x); b.push(Q.code[i]); } }); a.forEach(x => { const j = b.indexOf(x); if (j >= 0) { bl++; b.splice(j, 1); } }); return [neg, bl]; };
      const probar = () => { if (cur.length < Q.k || hist.length >= Q.max) return; setHist(hist.concat([[cur, score(cur)]])); setCur([]); };
      const gano = hist.some(x => x[1][0] === Q.k);
      p.useCheck(() => gano ? [true, 'Descifrado en ' + hist.length + ' intentos.'] : [false, hist.length >= Q.max ? 'Se acabaron los intentos. El código era otro: piensen antes de probar.' : 'Todavía no descifran el código.']);
      const bola = (c, k, sz) => D({ key: k, width: sz || 30, height: sz || 30, borderRadius: '50%', background: c == null ? '#eef1f6' : MC[c], border: '2px solid rgba(0,0,0,.15)' });
      return D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 14 },
        Card({}, Tip('Adivinen el código de ' + Q.k + ' colores (pueden repetirse). Después de cada intento: ● = color en su lugar exacto · ○ = color correcto en otro lugar. Intentos: ' + hist.length + ' de ' + Q.max + '.'),
          D({ display: 'flex', gap: 6 }, ...[...Array(Q.k)].map((_, i) => bola(cur[i], i, 38))), D({ display: 'flex', gap: 6, flexWrap: 'wrap' }, ...MC.slice(0, Q.c).map((c, i) => h('button', { key: i, onClick: () => cur.length < Q.k && setCur(cur.concat([i])), style: { width: 40, height: 40, borderRadius: '50%', background: c, border: '3px solid #fff', boxShadow: '0 0 0 2px ' + LN, cursor: 'pointer' } }))),
          D({ display: 'flex', gap: 8 }, Btn('Probar código', probar, { bg: OK, dis: cur.length < Q.k || gano }), Btn('↶', () => setCur(cur.slice(0, -1)), { bg: '#fff', c: NAVY, bd: LN }))),
        Card({}, D({ fontWeight: 900 }, 'Intentos'), ...hist.map(([g, [n, b]], i) => D({ key: i, display: 'flex', gap: 8, alignItems: 'center' }, D({ width: 22, color: MU, fontWeight: 900 }, i + 1), ...g.map((c, k) => bola(c, k, 26)), D({ marginLeft: 8, fontSize: 18, letterSpacing: 2 }, '●'.repeat(n) + '○'.repeat(b) || '—'))), hist.length ? null : D({ color: MU }, 'Aún no prueban.')));
    }

    // ---------- 11 · GRAFOS: ruta más corta ----------
    function Graf(p) {
      const [Q] = useState(() => { const C = Math.min(6, 3 + Math.floor(p.L / 15)), F = Math.min(5, 3 + Math.floor(p.L / 20)), E = {}; const k = (a, b) => a < b ? a + '-' + b : b + '-' + a;
        for (let r = 0; r < F; r++) for (let c = 0; c < C; c++) { const id = r * C + c; if (c < C - 1) E[k(id, id + 1)] = ri(p.R, 1, 9); if (r < F - 1) E[k(id, id + C)] = ri(p.R, 1, 9); }
        const N = C * F, ini = (F - 1) * C, fin = C - 1, dist = Array(N).fill(1e9); dist[ini] = 0; const vis = {}; for (;;) { let u = -1; dist.forEach((d, i) => { if (!vis[i] && d < 1e9 && (u < 0 || d < dist[u])) u = i; }); if (u < 0) break; vis[u] = 1; Object.entries(E).forEach(([kk, w]) => { const [a, b] = kk.split('-').map(Number); const v = a === u ? b : b === u ? a : -1; if (v >= 0 && dist[u] + w < dist[v]) dist[v] = dist[u] + w; }); }
        return { C, F, E, ini, fin, opt: dist[fin], k }; });
      const [ruta, setRuta] = useState([Q.ini]); const last = ruta[ruta.length - 1], cost = ruta.slice(1).reduce((a, n, i) => a + (Q.E[Q.k(ruta[i], n)] || 0), 0);
      const toca = n => { if (n === last && ruta.length > 1) return setRuta(ruta.slice(0, -1)); if (Q.E[Q.k(last, n)] && !ruta.includes(n)) setRuta(ruta.concat([n])); };
      p.useCheck(() => last !== Q.fin ? [false, 'La ruta todavía no llega a la feria 🎪.'] : cost === Q.opt ? [true, '¡Ruta óptima! Costo ' + cost + ' minutos.'] : [false, 'Llegan con ' + cost + ' minutos, pero existe una ruta más corta.']);
      const S = 70, P = n => [30 + (n % Q.C) * S, 30 + Math.floor(n / Q.C) * S];
      return D({ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }, Tip('Lleven al robot de reparto desde el colegio 🏫 hasta la feria 🎪 con el MENOR tiempo total. Los números son minutos. Toquen las esquinas en orden (toquen la última para deshacer). Tiempo actual: ' + cost + ' min.'),
        h('svg', { viewBox: '0 0 ' + (60 + (Q.C - 1) * S) + ' ' + (60 + (Q.F - 1) * S), style: { width: '100%', maxWidth: 520, background: '#fff', borderRadius: 14, border: '2px solid ' + LN } },
          ...Object.entries(Q.E).map(([kk, w]) => { const [a, b] = kk.split('-').map(Number), [x1, y1] = P(a), [x2, y2] = P(b), on = ruta.some((n, i) => i && Q.k(ruta[i - 1], n) === kk); return h('g', { key: kk }, h('line', { x1, y1, x2, y2, stroke: on ? OK : '#c5ccdb', strokeWidth: on ? 6 : 3 }), h('rect', { x: (x1 + x2) / 2 - 10, y: (y1 + y2) / 2 - 10, width: 20, height: 20, rx: 5, fill: '#fff', stroke: '#c5ccdb' }), h('text', { x: (x1 + x2) / 2, y: (y1 + y2) / 2 + 5, textAnchor: 'middle', fontSize: 13, fontWeight: 900, fill: NAVY }, w)); }),
          ...[...Array(Q.C * Q.F)].map((_, n) => { const [x, y] = P(n), on = ruta.includes(n); return h('g', { key: 'n' + n, onClick: () => toca(n), style: { cursor: 'pointer' } }, h('circle', { cx: x, cy: y, r: 14, fill: n === last ? AM : on ? OK : '#fff', stroke: NAVY, strokeWidth: 2 }), h('text', { x, y: y + 5, textAnchor: 'middle', fontSize: 14 }, n === Q.ini ? '🏫' : n === Q.fin ? '🎪' : '')); })),
        Btn('↺ Empezar de nuevo', () => setRuta([Q.ini]), { bg: '#fff', c: NAVY, bd: LN }));
    }

    // ---------- 12 · CRIPTOGRAFÍA ----------
    const PAL = ['ROBOT', 'ARDUINO', 'SENSOR', 'MOTOR', 'ENGRANAJE', 'CIRCUITO', 'PALANCA', 'POLEA', 'ALGORITMO', 'DIAGRAMA', 'PROVIDENCIA', 'CIENCIA', 'ENERGIA', 'BATERIA', 'SERVO'];
    const AB = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
    function Cripto(p) {
      const [Q] = useState(() => { const w = pick(p.R, PAL), k = p.L < 10 ? ri(p.R, 1, 3) : ri(p.R, 3, 12), tipo = p.L < 25 ? 'cesar' : pick(p.R, ['cesar', 'inverso', 'num']); let c;
        if (tipo === 'cesar') c = w.split('').map(x => AB[(AB.indexOf(x) + k) % AB.length]).join(''); else if (tipo === 'inverso') c = w.split('').reverse().map(x => AB[(AB.indexOf(x) + k) % AB.length]).join(''); else c = w.split('').map(x => AB.indexOf(x) + 1 + k).join('-');
        return { w, k, tipo, c, pista: p.L < 10 ? 'Cada letra se movió ' + k + ' lugar' + (k > 1 ? 'es' : '') + ' hacia adelante en el abecedario.' : tipo === 'cesar' ? 'César: todas las letras se movieron la misma cantidad. La palabra es de robótica o ciencia.' : tipo === 'inverso' ? 'La palabra está al revés y además corrida con César.' : 'Cada letra es su posición en el abecedario (A=1… con Ñ) más un número secreto.' }; });
      const [v, setV] = useState(''), [sh, setSh] = useState(0);
      p.useCheck(() => v.trim().toUpperCase() === Q.w ? [true, 'Mensaje descifrado: ' + Q.w + '.'] : [false, 'Esa no es la palabra. Usen la rueda para probar desplazamientos.']);
      const dec = Q.tipo === 'num' ? Q.c.split('-').map(n => AB[(Number(n) - 1 - sh + AB.length * 3) % AB.length] || '?').join('') : Q.c.split('').map(x => AB[(AB.indexOf(x) - sh + AB.length) % AB.length]).join('');
      return D({ display: 'flex', flexDirection: 'column', gap: 12 }, D({ fontSize: 30, fontWeight: 900, letterSpacing: 4, textAlign: 'center', color: NAVY, wordBreak: 'break-all' }, Q.c), Tip(Q.pista),
        Card({}, D({ fontWeight: 900 }, 'Rueda de prueba: retroceder ' + sh + ' lugar' + (sh === 1 ? '' : 'es')), h('input', { type: 'range', min: 0, max: 26, value: sh, onChange: e => setSh(Number(e.target.value)) }), D(Object.assign({ fontSize: 22, letterSpacing: 3, color: BL, fontWeight: 900, wordBreak: 'break-all' }, Mono), dec), Q.tipo === 'inverso' ? D({ fontSize: 13, color: MU }, 'Recuerden darle la vuelta al final.') : null),
        h('input', { value: v, onChange: e => setV(e.target.value.toUpperCase()), placeholder: 'Escriban la palabra descifrada', style: { fontSize: 22, padding: 10, borderRadius: 12, border: '3px solid ' + AM, fontWeight: 900, letterSpacing: 3 } }));
    }

    const COMPS = { robot: Robot, flujo: Flujo, parsons: Parsons, debug: Debug, gear: Gear, circ: Circ, hanoi: Hanoi, serie: Serie, nono: Nono, mind: Mind, graf: Graf, cripto: Cripto };

    // ---------- Contenedor: escalera adaptativa + confirmación en pareja ----------
    function Escalera(p) {
      const F = W.FAM.find(f => f[0] === p.fam), C = COMPS[p.fam], L = p.nivel, [k, setK] = useState(0), [fb, setFb] = useState(null), [keys, setKeys] = useState({}), chk = useRef(null), t0 = useRef(Date.now()), fails = useRef(0);
      const pend = useRef(null); useEffect(() => () => { if (pend.current) p.onResult.apply(null, pend.current); }, []);
      const useCheck = fn => { chk.current = fn; };
      const comprobar = () => { if (!chk.current) return; const [ok, txt] = chk.current(); const seg = Math.round((Date.now() - t0.current) / 1000);
        if (ok) { const salto = fails.current === 0 && seg < 120 ? 2 : 1; setFb({ ok, txt: txt + ' · +' + salto + ' nivel' + (salto > 1 ? 'es' : '') + ' (' + seg + ' s)' }); pend.current = [true, salto, seg]; }
        else { fails.current++; const baja = fails.current >= 3; setFb({ ok, txt: txt + (baja ? ' · Bajamos un nivel para practicar.' : ' · Intento ' + fails.current + ' de 3.') }); pend.current = [false, baja ? -1 : 0, seg]; if (baja) fails.current = 0; } };
      useEffect(() => { const pend = {}; const kd = e => { if (e.code !== 'KeyE' && e.code !== 'Enter' && e.code !== 'NumpadEnter') return; const tg = e.target && e.target.tagName; if (tg === 'INPUT' && e.code === 'KeyE') return; e.preventDefault(); const q = e.code === 'KeyE' ? 'a' : 'b'; pend[q] = Date.now(); setKeys(Object.assign({}, pend)); if (pend.a && pend.b && Math.abs(pend.a - pend.b) < 1500) { pend.a = pend.b = 0; setKeys({}); comprobar(); } setTimeout(() => { if (pend[q] && Date.now() - pend[q] >= 1500) { pend[q] = 0; setKeys(Object.assign({}, pend)); } }, 1600); }; window.addEventListener('keydown', kd); return () => window.removeEventListener('keydown', kd); }, []);
      const sig = () => { const pr = pend.current; pend.current = null; setFb(null); t0.current = Date.now(); setK(k + 1); if (pr) p.onResult.apply(null, pr); };
      const nav = (q, nombre, col) => D({ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 12, border: '3px solid ' + col, background: keys[q] ? col : '#fff', color: keys[q] ? '#fff' : NAVY, fontWeight: 900, transition: 'all .15s' }, D({ background: keys[q] ? '#fff' : col, color: keys[q] ? col : '#fff', borderRadius: 6, padding: '2px 8px', fontSize: 14 }, q === 'a' ? 'E' : 'ENTER'), nombre + (keys[q] ? ' ✓' : ''));
      return D({ display: 'flex', flexDirection: 'column', gap: 14 },
        D({ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }, D({ fontSize: 34 }, F[1]), D({ flex: 1, minWidth: 180 }, D({ fontSize: 22, fontWeight: 900, color: NAVY }, F[2]), D({ color: MU, fontSize: 14 }, F[4])),
          D({ background: NAVY, color: '#fff', borderRadius: 14, padding: '8px 14px', textAlign: 'center' }, D({ fontSize: 11, letterSpacing: '.12em', color: AM, fontWeight: 900 }, 'NIVEL'), D({ fontSize: 26, fontWeight: 900, lineHeight: 1 }, L + ' / 60'), D({ fontSize: 11 }, W.TITULO(L)))),
        D({ height: 10, background: '#e3e7f2', borderRadius: 5, overflow: 'hidden' }, D({ width: (L / 60 * 100) + '%', height: '100%', background: 'linear-gradient(90deg,#2f7bff,#ff6b9a)' })),
        fb ? null : h(C, { key: p.fam + '_' + L + '_' + k, R: rng(p.seed + p.fam + L + '_' + k), L, useCheck }),
        fb ? Card({ borderColor: fb.ok ? OK : ER, background: fb.ok ? '#e3f6ea' : '#fde8e6', alignItems: 'center', textAlign: 'center' }, D({ fontSize: 40 }, fb.ok ? '🎉' : '🔁'), D({ fontSize: 18, fontWeight: 900, color: fb.ok ? OK : ER }, fb.txt), Btn(fb.ok ? 'Siguiente nivel ➜' : 'Intentar con otro ejercicio', sig, { bg: fb.ok ? OK : NAVY })) :
          D({ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', background: '#f4f7fc', borderRadius: 14, padding: 10 }, D({ fontWeight: 900, color: NAVY }, 'Para comprobar, pulsen los DOS a la vez:'), nav('a', p.nA || 'J1', BL), nav('b', p.nB || 'J2', PK)));
    }
    W._c = { Escalera };
    return W._c;
  };
  // Nivel después de un resultado (adaptativo)
  W.siguiente = (L, salto) => Math.max(1, Math.min(60, L + salto));
})();
