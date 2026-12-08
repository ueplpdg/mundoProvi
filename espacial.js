// Razonamiento espacial · 3ro BGU (Mundo Providencia): cubos, vistas, desarrollos y rotación mental.
(function () {
  const NAVY = '#0a1a3a', OK = '#1f9d55', BAD = '#d33b2c', INK = '#13202e', MUTE = '#5d6b7e', AC = '#0e9f8e', GOLD = '#f0c419';
  const hs = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let a = hs(seed) || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const mez = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Geometría ----------
  const HM = { // heightmap: hm[y][x], y=0 al fondo, y=n-1 al frente
    gen(r, n, hmax, minC) { for (let t = 0; t < 200; t++) { const hm = []; let c = 0; for (let y = 0; y < n; y++) { hm.push([]); for (let x = 0; x < n; x++) { const v = r() < 0.72 ? ri(r, 1, hmax) : 0; hm[y].push(v); c += v; } } if (c >= minC && HM.cols(hm) >= Math.min(n * n, n + 1)) return hm; } return [[1, 2], [1, 0]]; },
    cols: hm => hm.flat().filter(v => v > 0).length,
    total: hm => hm.flat().reduce((a, b) => a + b, 0),
    rot: hm => { const n = hm.length, o = []; for (let y = 0; y < n; y++) { o.push([]); for (let x = 0; x < n; x++) o[y].push(hm[n - 1 - x][y]); } return o; },
    frente: hm => hm[0].map((_, x) => Math.max(...hm.map(f => f[x]))),
    lado: hm => hm.map(f => Math.max(...f)).reverse(), // vista lateral derecha: de frente a fondo, izquierda→derecha
    arriba: hm => hm.map(f => f.map(v => v > 0 ? 1 : 0)),
    igualVistas: (a, b) => JSON.stringify([HM.frente(a), HM.lado(a), HM.arriba(a)]) === JSON.stringify([HM.frente(b), HM.lado(b), HM.arriba(b)])
  };
  // Polyominós
  const PO = {
    norm: c => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(p => [p[0] - mx, p[1] - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); },
    key: c => JSON.stringify(PO.norm(c)),
    rot: c => PO.norm(c.map(([x, y]) => [-y, x])),
    esp: c => PO.norm(c.map(([x, y]) => [-x, y])),
    rots: c => { const o = [PO.norm(c)]; for (let i = 0; i < 3; i++) o.push(PO.rot(o[o.length - 1])); return o; },
    gen(r, n) { for (let t = 0; t < 300; t++) { const c = [[0, 0]]; while (c.length < n) { const p = c[ri(r, 0, c.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][ri(r, 0, 3)], q = [p[0] + d[0], p[1] + d[1]]; if (!c.some(z => z[0] === q[0] && z[1] === q[1])) c.push(q); }
      const N = PO.norm(c), R = PO.rots(N).map(PO.key), M = PO.rots(PO.esp(N)).map(PO.key); if (new Set(R).size === 4 && !R.some(k => M.includes(k))) return N; } return PO.norm([[0, 0], [1, 0], [2, 0], [2, 1], [0, 1]].slice(0, n)); }
  };
  // Desarrollos de cubo: rodar un dado
  const ROLL = { E: f => ({ U: f.W, D: f.E, N: f.N, S: f.S, E: f.U, W: f.D }), W: f => ({ U: f.E, D: f.W, N: f.N, S: f.S, E: f.D, W: f.U }), N: f => ({ U: f.S, D: f.N, N: f.U, S: f.D, E: f.E, W: f.W }), S: f => ({ U: f.N, D: f.S, N: f.D, S: f.U, E: f.E, W: f.W }) };
  const plegar = cells => { // devuelve {ok, cara:{idx: face}} cara en la que cae cada cuadro (D = abajo)
    const key = p => p[0] + ',' + p[1], idx = {}; cells.forEach((p, i) => { idx[key(p)] = i; });
    const asg = {}, start = { U: 'U', D: 'D', N: 'N', S: 'S', E: 'E', W: 'W' }, q = [[cells[0], start]], seen = { [key(cells[0])]: 1 };
    while (q.length) { const [p, f] = q.shift(); asg[idx[key(p)]] = f.D; [['E', 1, 0], ['W', -1, 0], ['S', 0, 1], ['N', 0, -1]].forEach(([d, dx, dy]) => { const n = [p[0] + dx, p[1] + dy], k = key(n); if (idx[k] != null && !seen[k]) { seen[k] = 1; q.push([n, ROLL[d](f)]); } }); }
    const caras = Object.values(asg); return { ok: caras.length === 6 && new Set(caras).size === 6, cara: asg };
  };
  const OPP = { U: 'D', D: 'U', N: 'S', S: 'N', E: 'W', W: 'E' };
  const NETS_OK = [[[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [0, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [3, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [[0, 1], [1, 1], [1, 0], [2, 1], [3, 1], [2, 2]]];
  const NETS_NO = [[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 0]], [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [2, 0]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [2, 3]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2]]];
  const NETS_NO2 = NETS_NO.filter(n => n.length === 6 && !plegar(n).ok);
  const rotNet = (n, k) => { let c = n; for (let i = 0; i < k; i++) c = c.map(([x, y]) => [-y, x]); const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(p => [p[0] - mx, p[1] - my]); };

  function make(React) {
    const h = React.createElement, { useState, useEffect, useRef } = React;
    const D = (st, ...c) => h('div', { style: st }, ...c);
    const Btn = (t, go, o) => { o = o || {}; return h('button', { onClick: go, disabled: o.dis, style: { background: o.bg || AC, color: o.c || '#fff', border: o.bd ? '2px solid ' + o.bd : 'none', borderRadius: 12, padding: o.pad || '11px 18px', fontWeight: 900, fontSize: o.fs || 16, cursor: o.dis ? 'default' : 'pointer', opacity: o.dis ? 0.45 : 1, whiteSpace: 'nowrap', fontFamily: 'inherit' } }, t); };
    const Card = (st, ...c) => D(Object.assign({ background: '#fff', borderRadius: 16, padding: 16, boxShadow: '0 2px 0 rgba(10,26,58,.08), 0 6px 18px rgba(10,26,58,.08)', display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }, st || {}), ...c);
    const Tag = (t, c) => D({ fontSize: 12, letterSpacing: '.14em', fontWeight: 900, color: c || AC }, t);

    // ---------- Dibujo isométrico ----------
    const iso = (hm, o) => { o = o || {}; const n = hm.length, s = o.s || 26, cx = s * 0.866, cy = s * 0.5, W = (2 * n) * cx + 20, H = (n * 2) * cy + (o.hmax || 3) * s + 20, ox = W / 2, oy = 10 + (o.hmax || 3) * s;
      const P = (x, y, z) => [ox + (x - y) * cx, oy + (x + y) * cy - z * s], poly = (pts, f) => h('polygon', { points: pts.map(p => p.join(',')).join(' '), fill: f, stroke: '#0a1a3a', strokeWidth: 1.2, strokeLinejoin: 'round' }), out = [];
      // base
      out.push(h('polygon', { key: 'base', points: [P(0, 0, 0), P(n, 0, 0), P(n, n, 0), P(0, n, 0)].map(p => p.join(',')).join(' '), fill: '#eef2f8', stroke: '#c7d0de' }));
      for (let d = 0; d <= 2 * n; d++) for (let x = 0; x < n; x++) { const y = d - x; if (y < 0 || y >= n) continue; const v = hm[y] ? hm[y][x] : 0; for (let z = 0; z < v; z++) { const k = x + '-' + y + '-' + z, c = o.col || '#5ec2ff';
        out.push(h('g', { key: k }, poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], o.top || '#bfe7ff'), poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], c), poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], o.side || '#2f8fd6'))); } }
      if (o.frente) { const a = P(n / 2, n + 0.9, 0); out.push(h('text', { key: 'fr', x: a[0], y: a[1] + 14, textAnchor: 'middle', fontSize: 12, fontWeight: 900, fill: BAD }, '▲ FRENTE')); }
      return h('svg', { viewBox: '0 0 ' + W + ' ' + H, style: { width: '100%', maxWidth: o.max || 340, height: 'auto', display: 'block', margin: '0 auto' } }, ...out); };
    const vista = (cols, tit, o) => { o = o || {}; const n = cols.length, hm = o.hmax || Math.max(3, ...cols), s = 22, W = n * s + 4, H = hm * s + 4;
      const cells = []; cols.forEach((v, x) => { for (let z = 0; z < v; z++) cells.push(h('rect', { key: x + '-' + z, x: 2 + x * s, y: 2 + (hm - 1 - z) * s, width: s, height: s, fill: o.fill || '#ffd36b', stroke: NAVY, strokeWidth: 1.2 })); });
      return D({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }, h('svg', { viewBox: '0 0 ' + W + ' ' + H, style: { width: n * 26, height: 'auto', background: '#f5f7fb', borderRadius: 6 } }, h('line', { x1: 0, y1: H - 1, x2: W, y2: H - 1, stroke: '#9aa6bd', strokeWidth: 2 }), ...cells), D({ fontSize: 12, fontWeight: 900, color: MUTE, letterSpacing: '.08em' }, tit)); };
    const planta = (m, tit) => { const n = m.length, s = 22, W = n * s + 4; return D({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }, h('svg', { viewBox: '0 0 ' + W + ' ' + W, style: { width: n * 26, height: 'auto', background: '#f5f7fb', borderRadius: 6 } }, ...m.flatMap((f, y) => f.map((v, x) => h('rect', { key: x + '-' + y, x: 2 + x * s, y: 2 + y * s, width: s, height: s, fill: v ? '#9ee6a8' : '#fff', stroke: v ? NAVY : '#d6dce7', strokeWidth: v ? 1.2 : 1 })))), D({ fontSize: 12, fontWeight: 900, color: MUTE, letterSpacing: '.08em' }, tit)); };
    const poliSvg = (c, o) => { o = o || {}; const s = o.s || 22, w = Math.max(...c.map(p => p[0])) + 1, hh = Math.max(...c.map(p => p[1])) + 1, sz = Math.max(w, hh);
      return h('svg', { viewBox: '0 0 ' + (sz * s + 4) + ' ' + (sz * s + 4), style: { width: o.w || 96, height: 'auto', display: 'block' } }, ...c.map(([x, y], i) => h('rect', { key: i, x: 2 + x * s + (sz - w) * s / 2, y: 2 + y * s + (sz - hh) * s / 2, width: s, height: s, fill: i === 0 ? (o.c0 || '#ff8a3d') : (o.c || '#5ec2ff'), stroke: NAVY, strokeWidth: 1.4 }))); };
    const netSvg = (cells, o) => { o = o || {}; const s = o.s || 30, W = Math.max(...cells.map(p => p[0])) + 1, H = Math.max(...cells.map(p => p[1])) + 1;
      return h('svg', { viewBox: '0 0 ' + (W * s + 4) + ' ' + (H * s + 4), style: { width: Math.min(o.max || 220, W * s * 1.3), height: 'auto', display: 'block', margin: '0 auto' } }, ...cells.map(([x, y], i) => h('g', { key: i }, h('rect', { x: 2 + x * s, y: 2 + y * s, width: s, height: s, fill: (o.fill && o.fill[i]) || '#fff6d6', stroke: NAVY, strokeWidth: 1.6 }), o.lab && o.lab[i] ? h('text', { x: 2 + x * s + s / 2, y: 2 + y * s + s / 2 + 6, textAnchor: 'middle', fontSize: 17, fontWeight: 900, fill: NAVY }, o.lab[i]) : null))); };

    // ---------- Armazón común: Aprende → Ejemplo → Ejercicios (error = ejercicio nuevo) ----------
    function Marco(p, cfg) {
      const meta = p.apoyo ? Math.max(2, cfg.meta - 1) : cfg.meta;
      const [fase, setFase] = useState(p.doc ? 2 : 0), [paso, setPaso] = useState(0), [n, setN] = useState(0), [ok, setOk] = useState(0), [err, setErr] = useState(0), [fb, setFb] = useState(null), [fin, setFin] = useState(false);
      const R = useRef(null); if (!R.current || R.current.n !== n) R.current = { n, q: cfg.gen(rng(p.seed + '|' + n), p.apoyo) };
      const q = R.current.q;
      const responder = (bien, porque) => { if (fin || fb) return; p.onTry && p.onTry(bien); if (bien) { const k = ok + 1; setOk(k); setFb({ ok: true, t: porque || '¡Correcto!' }); if (k >= meta) { setFin(true); setTimeout(() => p.onScore && p.onScore(Math.max(0.6, 1 - err * 0.08)), 700); } } else { setErr(err + 1); setFb({ ok: false, t: porque || 'No es correcto.' }); } };
      const sig = () => { setFb(null); setN(n + 1); };
      const pasos = cfg.ejemplo.pasos;
      const cab = D({ display: 'flex', gap: 6, flexWrap: 'wrap' }, ...['1 · Aprende', '2 · Ejemplo resuelto', '3 · Ahora ustedes'].map((t, i) => h('button', { key: i, onClick: () => setFase(i), style: { border: 'none', borderRadius: 999, padding: '7px 14px', fontWeight: 900, fontSize: 14, cursor: 'pointer', background: fase === i ? NAVY : '#e6ebf3', color: fase === i ? '#fff' : NAVY, whiteSpace: 'nowrap' } }, t)));
      let cuerpo;
      if (fase === 0) cuerpo = Card({}, Tag('APRENDE · ' + cfg.tit.toUpperCase()), ...cfg.teoria.map((t, i) => D({ display: 'grid', gridTemplateColumns: '28px minmax(0,1fr)', gap: 8, fontSize: 17, lineHeight: 1.45, color: INK }, D({ width: 26, height: 26, borderRadius: 13, background: AC, color: '#fff', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }, String(i + 1)), D({}, t))), cfg.teoVis ? cfg.teoVis() : null, D({ display: 'flex', justifyContent: 'flex-end' }, Btn('Ver el ejemplo resuelto ➜', () => setFase(1))));
      else if (fase === 1) cuerpo = Card({}, Tag('EJEMPLO RESUELTO · PASO A PASO', '#a66bff'), cfg.ejemplo.vis(), D({ fontSize: 17, fontWeight: 800, color: NAVY }, cfg.ejemplo.q), ...pasos.slice(0, paso + 1).map((t, i) => D({ display: 'grid', gridTemplateColumns: '64px minmax(0,1fr)', gap: 10, fontSize: 16, lineHeight: 1.45, padding: '8px 10px', borderRadius: 10, background: i === paso ? '#f3ecff' : '#f6f8fb' }, D({ fontWeight: 900, color: '#a66bff', whiteSpace: 'nowrap' }, 'Paso ' + (i + 1)), D({}, t))),
        D({ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }, paso < pasos.length - 1 ? Btn('▶ Siguiente paso (' + (paso + 1) + '/' + pasos.length + ')', () => setPaso(paso + 1), { bg: '#a66bff' }) : Btn('¡Entendido! A practicar ➜', () => setFase(2))));
      else cuerpo = Card({}, D({ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }, Tag('EJERCICIO ' + (n + 1) + ' · NECESITAN ' + meta + ' CORRECTOS'), D({ display: 'flex', gap: 5 }, ...Array.from({ length: meta }, (_, i) => D({ key: i, width: 22, height: 22, borderRadius: 11, background: i < ok ? OK : '#e2e8f0', border: '2px solid ' + (i < ok ? OK : '#c9d2e0') })))),
        h(cfg.Ej, { key: n, q, responder, bloqueado: !!fb || fin, apoyo: p.apoyo }),
        fb ? D({ background: fb.ok ? '#e7f7ec' : '#fdecea', border: '2px solid ' + (fb.ok ? OK : BAD), borderRadius: 12, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }, D({ fontWeight: 900, fontSize: 17, color: fb.ok ? OK : BAD }, fb.ok ? '✔ ¡Correcto!' : '✘ Todavía no'), D({ fontSize: 15, lineHeight: 1.45, color: INK }, fb.t), !fb.ok ? D({ fontSize: 14, color: MUTE }, 'Les pondremos un ejercicio NUEVO. Revisen la teoría si lo necesitan.') : null, fin ? D({ fontWeight: 900, color: OK }, '🏁 ¡Reto completado!') : D({ display: 'flex', justifyContent: 'flex-end' }, Btn(fb.ok ? 'Siguiente ejercicio ➜' : 'Intentar con uno nuevo ➜', sig, { bg: fb.ok ? OK : NAVY }))) : null);
      return D({ display: 'flex', flexDirection: 'column', gap: 12, fontFamily: 'inherit', color: INK }, cab, cuerpo);
    }

    // ---------- 1 · Conteo de cubos (con giro) ----------
    function EjConteo({ q, responder, bloqueado }) {
      const [g, setG] = useState(0), [v, setV] = useState(''); let hm = q.hm; for (let i = 0; i < g; i++) hm = HM.rot(hm);
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, '¿Cuántos cubos forman esta figura? (todos los cubos están apoyados: no hay cubos flotando)'),
        D({ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 12, alignItems: 'center' }, iso(hm, { hmax: q.hmax, max: 320 }), D({ display: 'flex', flexDirection: 'column', gap: 8 }, Btn('⟲ Girar 90°', () => setG((g + 1) % 4), { bg: '#2563c9' }), D({ fontSize: 13, color: MUTE, maxWidth: 150 }, 'Giren la figura para ver los cubos escondidos.'))),
        D({ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }, h('input', { value: v, disabled: bloqueado, inputMode: 'numeric', onChange: e => setV(e.target.value.replace(/[^0-9]/g, '')), placeholder: 'Nº', style: { width: 90, fontSize: 22, fontWeight: 900, padding: '8px 10px', borderRadius: 10, border: '2px solid #9aa6bd', textAlign: 'center' } }),
          Btn('Comprobar', () => { const k = Number(v), T = HM.total(q.hm); responder(k === T, k === T ? 'Son ' + T + ' cubos. Contar columna por columna (de arriba) evita olvidar los de atrás.' : 'Cuenten por columnas: miren la figura desde arriba y escriban cuántos cubos tiene cada columna; luego sumen.'); }, { dis: bloqueado || !v })));
    }
    const genConteo = (r, ap) => { const lv = ap ? 1 : 0; return { hm: HM.gen(r, 3, 3 - lv, 6), hmax: 3 }; };

    // ---------- 2 · Vistas: ¿qué figura corresponde? ----------
    function EjVistas({ q, responder, bloqueado }) {
      const [sel, setSel] = useState(-1), [g, setG] = useState(0); const rot = hm => { let o = hm; for (let i = 0; i < g; i++) o = HM.rot(o); return o; };
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, q.preg),
        D({ display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap', background: '#f8fafc', borderRadius: 12, padding: 10 }, q.modo === 'vista' ? iso(q.hm, { hmax: 3, max: 240, frente: true }) : [vista(HM.frente(q.hm), 'FRENTE'), vista(HM.lado(q.hm), 'LADO DERECHO'), planta(HM.arriba(q.hm), 'ARRIBA')].map((x, i) => h('div', { key: i }, x))),
        D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 10 }, ...q.ops.map((o, i) => h('button', { key: i, disabled: bloqueado, onClick: () => setSel(i), style: { background: sel === i ? '#e6f6f4' : '#fff', border: '3px solid ' + (sel === i ? AC : '#d6dce7'), borderRadius: 12, padding: 8, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 } }, q.modo === 'vista' ? vista(o, 'Opción ' + 'ABCD'[i]) : [iso(rot(o), { hmax: 3, max: 170, s: 20 }), D({ key: 't', fontWeight: 900, color: NAVY }, 'Opción ' + 'ABCD'[i])]))),
        D({ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'space-between' }, q.modo === 'vista' ? D({}) : Btn('⟲ Girar las opciones', () => setG((g + 1) % 4), { bg: '#2563c9' }), Btn('Comprobar', () => { const k = sel === q.ans; responder(k, k ? q.ok : q.mal); }, { dis: bloqueado || sel < 0 })));
    }
    const genVistas = (r, ap) => {
      if (r() < 0.5) { // dado el sólido, ¿cuál es su vista de frente?
        const hm = HM.gen(r, 3, 3, 6), f = HM.frente(hm), ops = [f]; const k = JSON.stringify;
        const cand = [HM.lado(hm), f.slice().reverse(), f.map(v => Math.min(3, v + 1)), f.map((v, i) => i === 1 ? Math.max(0, v - 1) : v), HM.frente(HM.rot(HM.rot(hm)))]; cand.forEach(c => { if (ops.length < (ap ? 3 : 4) && !ops.some(o => k(o) === k(c)) && c.some(v => v)) ops.push(c); });
        while (ops.length < (ap ? 3 : 4)) { const c = f.map(v => Math.max(1, Math.min(3, v + ri(r, -1, 1)))); if (!ops.some(o => k(o) === k(c))) ops.push(c); }
        const m = mez(r, ops.map((o, i) => [o, i])); return { modo: 'vista', hm, preg: 'Miren el sólido desde la flecha roja (FRENTE). ¿Cuál es su vista frontal?', ops: m.map(x => x[0]), ans: m.findIndex(x => x[1] === 0), ok: 'La vista frontal muestra la columna MÁS ALTA de cada fila, mirando desde el frente.', mal: 'En la vista frontal cada columna tiene la altura del cubo más alto que se ve en esa línea. Los cubos de atrás quedan tapados.' };
      }
      const hm = HM.gen(r, 3, 3, 6), ops = [hm];
      for (let t = 0; t < 200 && ops.length < (ap ? 3 : 4); t++) { const c = hm.map(f => f.slice()); const y = ri(r, 0, 2), x = ri(r, 0, 2); c[y][x] = Math.max(0, Math.min(3, c[y][x] + (r() < 0.5 ? -1 : 1))); if (HM.total(c) > 0 && !ops.some(o => HM.igualVistas(o, c))) ops.push(c); }
      const m = mez(r, ops.map((o, i) => [o, i])); return { modo: 'solido', hm, preg: 'Estas son las tres vistas de un sólido. ¿Cuál de las figuras es?', ops: m.map(x => x[0]), ans: m.findIndex(x => x[1] === 0), ok: 'Coinciden las tres vistas: frente, lado y arriba.', mal: 'Comprueben UNA vista a la vez: primero la de arriba (dónde hay cubos), luego frente y lado (alturas).' };
    };

    // ---------- 3 · Construye con cubos ----------
    function EjCons({ q, responder, bloqueado }) {
      const n = q.n, [hm, setHm] = useState(() => Array.from({ length: n }, () => Array(n).fill(0)));
      const tocar = (y, x, d) => { if (bloqueado) return; const c = hm.map(f => f.slice()); c[y][x] = (c[y][x] + d + q.hmax + 1) % (q.hmax + 1); setHm(c); };
      const okF = JSON.stringify(HM.frente(hm)) === JSON.stringify(HM.frente(q.hm)), okL = JSON.stringify(HM.lado(hm)) === JSON.stringify(HM.lado(q.hm)), okA = JSON.stringify(HM.arriba(hm)) === JSON.stringify(HM.arriba(q.hm));
      const est = (b) => D({ fontSize: 13, fontWeight: 900, color: b ? OK : MUTE }, b ? '✔ coincide' : '…');
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, 'Construyan un sólido que tenga EXACTAMENTE estas tres vistas. Toquen cada casilla para poner cubos (clic = +1, clic derecho = −1).'),
        D({ display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap', background: '#f8fafc', borderRadius: 12, padding: 10 }, D({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }, vista(HM.frente(q.hm), 'FRENTE'), q.ayuda ? est(okF) : null), D({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }, vista(HM.lado(q.hm), 'LADO DERECHO'), q.ayuda ? est(okL) : null), D({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }, planta(HM.arriba(q.hm), 'ARRIBA'), q.ayuda ? est(okA) : null)),
        D({ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 12, alignItems: 'center' },
          D({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }, D({ fontSize: 12, fontWeight: 900, color: MUTE, letterSpacing: '.08em' }, 'FONDO'), D({ display: 'grid', gridTemplateColumns: 'repeat(' + n + ',52px)', gap: 4 }, ...hm.flatMap((f, y) => f.map((v, x) => h('button', { key: y + '-' + x, onClick: () => tocar(y, x, 1), onContextMenu: e => { e.preventDefault(); tocar(y, x, -1); }, style: { width: 52, height: 52, borderRadius: 8, border: '2px solid ' + NAVY, background: v ? ['#fff', '#bfe7ff', '#5ec2ff', '#2f8fd6'][v] : '#fff', fontSize: 22, fontWeight: 900, color: v > 2 ? '#fff' : NAVY, cursor: 'pointer' } }, v ? String(v) : '')))), D({ fontSize: 12, fontWeight: 900, color: BAD, letterSpacing: '.08em' }, '▲ FRENTE')),
          iso(hm, { hmax: q.hmax, max: 260, frente: true })),
        D({ display: 'flex', justifyContent: 'flex-end' }, Btn('Comprobar', () => { const k = okF && okL && okA; responder(k, k ? '¡Su sólido tiene las tres vistas! (Puede haber varias soluciones correctas.)' : 'Revisen vista por vista: ' + [okA ? '' : 'ARRIBA (dónde hay cubos)', okF ? '' : 'FRENTE (la columna más alta de cada fila)', okL ? '' : 'LADO (la más alta de cada fila de fondo a frente)'].filter(Boolean).join(', ') + '.'); }, { dis: bloqueado || HM.total(hm) === 0 })));
    }
    const genCons = (r, ap) => ({ n: 3, hmax: 3, hm: HM.gen(r, 3, ap ? 2 : 3, 5), ayuda: !!ap });

    // ---------- 4 · Desarrollos del cubo ----------
    function EjNet({ q, responder, bloqueado }) {
      const [sel, setSel] = useState(-1);
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, q.preg),
        q.modo === 'cual' ? D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 10 }, ...q.ops.map((o, i) => h('button', { key: i, disabled: bloqueado, onClick: () => setSel(i), style: { background: sel === i ? '#e6f6f4' : '#fff', border: '3px solid ' + (sel === i ? AC : '#d6dce7'), borderRadius: 12, padding: 10, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 } }, netSvg(o, { s: 24, max: 150 }), D({ fontWeight: 900, color: NAVY }, 'Opción ' + 'ABCD'[i]))))
          : D({ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }, netSvg(q.net, { s: 40, max: 280, lab: q.lab, fill: q.fill }), D({ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }, ...q.ops.map((o, i) => h('button', { key: i, disabled: bloqueado, onClick: () => setSel(i), style: { minWidth: 64, padding: '10px 16px', borderRadius: 12, border: '3px solid ' + (sel === i ? AC : '#d6dce7'), background: sel === i ? '#e6f6f4' : '#fff', fontSize: 20, fontWeight: 900, color: NAVY, cursor: 'pointer' } }, o)))),
        D({ display: 'flex', justifyContent: 'flex-end' }, Btn('Comprobar', () => { const k = sel === q.ans; responder(k, k ? q.ok : q.mal); }, { dis: bloqueado || sel < 0 })));
    }
    const genNet = (r, ap) => {
      if (ap || r() < 0.5) { const ok = rotNet(NETS_OK[ri(r, 0, NETS_OK.length - 1)], ri(r, 0, 3)), malos = mez(r, NETS_NO2).slice(0, ap ? 2 : 3).map(n => rotNet(n, ri(r, 0, 3))), m = mez(r, [[ok, 1]].concat(malos.map(x => [x, 0])));
        return { modo: 'cual', preg: '¿Cuál de estos desarrollos SÍ se puede doblar para formar un cubo?', ops: m.map(x => x[0]), ans: m.findIndex(x => x[1]), ok: 'Al doblarlo, cada cuadro cae en una cara distinta: 6 caras, ninguna repetida.', mal: 'Pistas: 6 en fila NO sirve; un bloque de 2×2 NO sirve (se encima); más de 4 en línea NO sirve. Imaginen doblar desde un cuadro central.' }; }
      const net = rotNet(NETS_OK[ri(r, 0, NETS_OK.length - 1)], ri(r, 0, 3)), P = plegar(net), L = 'ABCDEF'.split(''), lab = mez(r, L), q0 = ri(r, 0, 5), f0 = P.cara[q0], opp = Object.keys(P.cara).find(i => P.cara[i] === OPP[f0]);
      const fill = net.map((_, i) => i === q0 ? '#ffd36b' : '#fff6d6'), ops = mez(r, L.filter(x => x !== lab[q0])).slice(0, 3); if (!ops.includes(lab[opp])) ops[0] = lab[opp];
      const oo = mez(r, ops); return { modo: 'opuesta', net, lab, fill, preg: 'Al armar el cubo, ¿qué letra queda en la cara OPUESTA a la ' + lab[q0] + ' (la amarilla)?', ops: oo, ans: oo.indexOf(lab[opp]), ok: 'La ' + lab[opp] + ' queda enfrente. Regla: en una fila de 3 cuadros seguidos, los de los extremos son caras opuestas.', mal: 'Regla útil: dos cuadros separados por UNO en línea recta quedan opuestos. Las caras que se tocan nunca son opuestas.' };
    };

    // ---------- 5 · Rotación mental ----------
    function EjRot({ q, responder, bloqueado }) {
      const [sel, setSel] = useState(-1), [g, setG] = useState(0); let base = q.base; for (let i = 0; i < g; i++) base = PO.rot(base);
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, q.preg),
        D({ display: 'flex', gap: 14, alignItems: 'center', justifyContent: 'center', background: '#f8fafc', borderRadius: 12, padding: 10, flexWrap: 'wrap' }, poliSvg(base, { w: 120 }), q.girable ? Btn('⟳ Girar el modelo 90°', () => setG((g + 1) % 4), { bg: '#2563c9' }) : null),
        D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(110px,1fr))', gap: 10 }, ...q.ops.map((o, i) => h('button', { key: i, disabled: bloqueado, onClick: () => setSel(i), style: { background: sel === i ? '#e6f6f4' : '#fff', border: '3px solid ' + (sel === i ? AC : '#d6dce7'), borderRadius: 12, padding: 10, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 } }, poliSvg(o, { w: 90 }), D({ fontWeight: 900, color: NAVY }, 'Opción ' + 'ABCD'[i])))),
        D({ display: 'flex', justifyContent: 'flex-end' }, Btn('Comprobar', () => { const k = sel === q.ans; responder(k, k ? q.ok : q.mal); }, { dis: bloqueado || sel < 0 })));
    }
    const genRot = (r, ap) => { const n = ap ? 4 : ri(r, 5, 6), base = PO.gen(r, n), R = PO.rots(base), M = PO.rots(PO.esp(base)), dif = r() < 0.5 && !ap;
      if (!dif) { const ok = R[ri(r, 1, 3)], mal = mez(r, M).slice(0, ap ? 2 : 3), m = mez(r, [[ok, 1]].concat(mal.map(x => [x, 0])));
        return { base, girable: true, preg: '¿Cuál de las opciones es el MISMO modelo, solo girado? (La pieza naranja ayuda a orientarse.)', ops: m.map(x => x[0]), ans: m.findIndex(x => x[1]), ok: 'Girar no cambia la figura; los reflejos (espejo) sí la cambian.', mal: 'Las otras están en ESPEJO: no se pueden lograr solo girando. Usen el botón para girar el modelo y comparen.' }; }
      const mal = M[ri(r, 0, 3)], oks = mez(r, R).slice(0, 3), m = mez(r, oks.map(x => [x, 0]).concat([[mal, 1]]));
      return { base, girable: false, preg: '¿Cuál de las opciones NO es el mismo modelo girado? (Sin botón de girar: háganlo mentalmente.)', ops: m.map(x => x[0]), ans: m.findIndex(x => x[1]), ok: 'Esa es un reflejo en espejo: no se obtiene girando.', mal: 'Fíjense dónde está la pieza naranja y hacia qué lado sale el «brazo» de la figura. El espejo invierte ese lado.' }; };

    // ---------- Retos ----------
    const T = {
      Conteo: { tit: 'Contar cubos', meta: 4, Ej: EjConteo, gen: genConteo, teoria: ['Un sólido de cubos se cuenta mejor por COLUMNAS: mírenlo desde arriba.', 'Escriban en cada casilla cuántos cubos tiene esa columna.', 'Sumen todas las columnas. Los cubos escondidos detrás también cuentan si sostienen a otros.'],
        teoVis: () => D({ display: 'flex', gap: 14, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }, iso([[1, 2], [3, 1]], { hmax: 3, max: 170 }), D({ fontSize: 30, fontWeight: 900 }, '→'), D({ display: 'grid', gridTemplateColumns: 'repeat(2,40px)', gap: 3 }, ...[1, 2, 3, 1].map((v, i) => D({ key: i, width: 40, height: 40, border: '2px solid ' + NAVY, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 20 }, String(v)))), D({ fontSize: 22, fontWeight: 900, color: AC }, '= 7')),
        ejemplo: { q: '¿Cuántos cubos hay?', vis: () => iso([[2, 1, 0], [3, 2, 1], [1, 1, 0]], { hmax: 3, max: 230 }), pasos: ['Miramos desde arriba: hay 7 columnas con cubos.', 'Fila del fondo: 2 + 1 = 3 cubos.', 'Fila del medio: 3 + 2 + 1 = 6 cubos.', 'Fila del frente: 1 + 1 = 2 cubos.', 'Total: 3 + 6 + 2 = 11 cubos. ✔'] } },
      Vistas: { tit: 'Vistas de un sólido', meta: 4, Ej: EjVistas, gen: genVistas, teoria: ['Una VISTA es cómo se ve el sólido mirándolo de un solo lado, sin perspectiva.', 'FRENTE: en cada columna se ve la altura del cubo MÁS ALTO de esa línea; los de atrás quedan tapados.', 'ARRIBA (planta): se ve dónde hay cubos, sin importar la altura.', 'LADO DERECHO: igual que el frente, pero mirando desde la derecha.'],
        teoVis: () => { const hm = [[1, 0, 2], [2, 1, 1], [3, 0, 1]]; return D({ display: 'flex', gap: 14, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }, iso(hm, { hmax: 3, max: 200, frente: true }), vista(HM.frente(hm), 'FRENTE'), vista(HM.lado(hm), 'LADO'), planta(HM.arriba(hm), 'ARRIBA')); },
        ejemplo: { q: '¿Cuál es la vista frontal?', vis: () => iso([[2, 1, 0], [1, 3, 1], [1, 1, 2]], { hmax: 3, max: 220, frente: true }), pasos: ['Nos paramos en la flecha roja (FRENTE).', 'Columna izquierda: alturas 2, 1, 1 → se ve la mayor: 2.', 'Columna central: alturas 1, 3, 1 → se ve 3.', 'Columna derecha: alturas 0, 1, 2 → se ve 2.', 'Vista frontal: 2 · 3 · 2. ✔'] } },
      Construye: { tit: 'Construir desde las vistas', meta: 3, Ej: EjCons, gen: genCons, teoria: ['Empiecen por la vista de ARRIBA: marca dónde DEBE haber al menos un cubo.', 'La vista de FRENTE dice la altura máxima de cada columna (izquierda → derecha).', 'La vista de LADO dice la altura máxima de cada fila (frente → fondo).', 'Pongan en cada casilla el MENOR de los dos máximos; luego revisen que se vea cada altura.'],
        ejemplo: { q: 'Vistas: FRENTE 2·1 · LADO (frente→fondo) 2·1 · ARRIBA: las 4 casillas', vis: () => iso([[1, 1], [2, 1]], { hmax: 2, max: 170, frente: true }), pasos: ['ARRIBA: las 4 casillas deben tener al menos 1 cubo.', 'FRENTE: la columna izquierda llega a 2; la derecha solo a 1.', 'LADO: la fila del frente llega a 2; la del fondo solo a 1.', 'La única casilla que puede tener 2 es la que está a la izquierda Y al frente. Las demás llevan 1.', 'Revisamos las 3 vistas: coinciden. ✔'] } },
      Desarrollo: { tit: 'Desarrollos del cubo', meta: 4, Ej: EjNet, gen: genNet, teoria: ['Un DESARROLLO es el cubo «desarmado» y aplanado: 6 cuadrados unidos por sus lados.', 'Hay 11 desarrollos que sí forman un cubo. Ninguno tiene 5 o más cuadros en línea ni un bloque de 2×2.', 'Caras OPUESTAS: dos cuadros separados por exactamente uno, en línea recta.', 'Las caras que comparten un lado NUNCA son opuestas.'],
        teoVis: () => D({ display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap' }, D({ textAlign: 'center' }, netSvg(NETS_OK[0], { s: 26, max: 140, lab: ['A', 'B', 'C', 'D', 'E', 'F'] }), D({ fontWeight: 900, color: OK, fontSize: 13 }, '✔ forma cubo · A↔C, B↔D, E↔F')), D({ textAlign: 'center' }, netSvg(NETS_NO[1], { s: 26, max: 120 }), D({ fontWeight: 900, color: BAD, fontSize: 13 }, '✘ bloque 2×2'))),
        ejemplo: { q: 'En este desarrollo, ¿qué cara queda opuesta a la A?', vis: () => netSvg(NETS_OK[0], { s: 36, max: 220, lab: ['A', 'B', 'C', 'D', 'E', 'F'], fill: ['#ffd36b', '#fff6d6', '#fff6d6', '#fff6d6', '#fff6d6', '#fff6d6'] }), pasos: ['Buscamos cuadros en línea recta con la A: A, B, C, D.', 'A y C están separados por UN cuadro (la B) → son opuestas.', 'La B y la D también: separadas por la C.', 'E y F están arriba y abajo de la B → opuestas entre sí.', 'Respuesta: la cara opuesta a la A es la C. ✔'] } },
      Rotacion: { tit: 'Rotación mental', meta: 4, Ej: EjRot, gen: genRot, teoria: ['GIRAR una figura no la cambia: es la misma pieza en otra posición.', 'Un ESPEJO (reflejo) sí la cambia: es como la mano izquierda y la derecha.', 'Truco: ubiquen una pieza especial (la naranja) y vean hacia qué lado sale el resto.', 'Si para que coincida necesitan «darle la vuelta» al papel, es un espejo.'],
        teoVis: () => { const b = [[0, 0], [1, 0], [2, 0], [2, 1]]; return D({ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }, D({ textAlign: 'center' }, poliSvg(b, { w: 80 }), D({ fontSize: 13, fontWeight: 900 }, 'Modelo')), D({ textAlign: 'center' }, poliSvg(PO.rot(b), { w: 80 }), D({ fontSize: 13, fontWeight: 900, color: OK }, '✔ girado 90°')), D({ textAlign: 'center' }, poliSvg(PO.esp(b), { w: 80 }), D({ fontSize: 13, fontWeight: 900, color: BAD }, '✘ espejo'))); },
        ejemplo: { q: '¿Es la misma figura o un espejo?', vis: () => D({ display: 'flex', gap: 20, justifyContent: 'center' }, poliSvg([[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]], { w: 90 }), poliSvg(PO.rot([[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]]), { w: 90 })), pasos: ['Ubicamos la pieza naranja en las dos figuras.', 'En el modelo, desde la naranja la figura va a la DERECHA y luego hacia ABAJO.', 'Giramos la segunda 90° en sentido contrario al reloj mentalmente.', 'Desde la naranja vuelve a ir a la derecha y luego abajo: mismo recorrido.', 'Es la misma figura girada, no un espejo. ✔'] } }
    };
    const out = {}; Object.keys(T).forEach(id => { const cfg = T[id]; out['Esp' + id] = function (p) { return Marco(p, cfg); }; });
    window.ESPACIAL_KIT = { Marco, Btn, Card, Tag, D, rng, ri, mez };
    return out;
  }

  const LISTA = [['EspConteo', 'Contar cubos', '🧊'], ['EspVistas', 'Vistas de un sólido', '👁'], ['EspConstruye', 'Construir desde las vistas', '🧱'], ['EspDesarrollo', 'Desarrollos del cubo', '📦'], ['EspRotacion', 'Rotación mental', '🔄']];
  (function espera() {
    const w = window, I = w.INV, DD = w.MUNDO_DATOS;
    if (!I || !I.MAQ || !I.MAQ['3BGU'] || !I.make || !DD) return setTimeout(espera, 60);
    if (I._esp) return; I._esp = 1;
    const prev = I.make; I.make = function (React) { const o = prev(React); Object.assign(o, make(React)); if (w.RAZJ) Object.assign(o, w.RAZJ(React)); if (w.CREAJ) Object.assign(o, w.CREAJ(React)); return o; };
    const M = I.MAQ['3BGU'], k = M.findIndex(q => q[4] === 'sim'), nuevos = LISTA.map(([id, n, ic]) => [id, n, ic, '#0e9f8e', 'esp']);
    M.splice(k < 0 ? M.length : k, 0, ...nuevos);
    if (I.SEC && I.SEC['3BGU'] && !I.SEC['3BGU'].some(s => s[0] === 'esp')) { const S = I.SEC['3BGU'], j = S.findIndex(s => s[0] === 'sim'); S.splice(j < 0 ? S.length : j, 0, ['esp', '🧊 Razonamiento espacial', 'Cubos, vistas, desarrollos y rotación mental']); }
    DD.RAMA.esp = 'med'; DD.LUGAR['3BGU'].esp = 'lab';
    w.ESPACIAL = { HM, PO, plegar, NETS_OK, NETS_NO2 };
  })();
})();
