// Razonamiento interactivo · 3ro BGU (Mundo Providencia): numérico, lógico y verbal manipulables.
(function () {
  const NAVY = '#0a1a3a', OK = '#1f9d55', BAD = '#d33b2c', INK = '#13202e', MUTE = '#5d6b7e', OR = '#ff8a3d', BL = '#2563c9', PU = '#8e44ad', GR = '#1f9d55';
  const perms = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).map(p => [x].concat(p)));
  const NOM = ['Ana', 'Beto', 'Carla', 'Dani', 'Eva', 'Fer', 'Gabi', 'Hugo', 'Iris', 'Juan'];

  // ---------- Bancos verbales ----------
  const REL = { parte: 'es parte de', opuesto: 'es lo contrario de', herram: 'es la herramienta de', tipo: 'es un tipo de', causa: 'produce / causa', lugar: 'se encuentra en' };
  const ANA = [
    ['parte', 'Pétalo', 'Flor', 'Página', 'Libro', ['Lectura', 'Letra', 'Biblioteca']], ['parte', 'Rueda', 'Bicicleta', 'Tecla', 'Teclado', ['Escribir', 'Pantalla', 'Dedo']], ['parte', 'Rama', 'Árbol', 'Dedo', 'Mano', ['Uña', 'Guante', 'Brazo']],
    ['opuesto', 'Frío', 'Calor', 'Subir', 'Bajar', ['Escalar', 'Caminar', 'Arriba']], ['opuesto', 'Rápido', 'Lento', 'Abundante', 'Escaso', ['Mucho', 'Lleno', 'Rico']], ['opuesto', 'Valiente', 'Cobarde', 'Generoso', 'Tacaño', ['Amable', 'Rico', 'Bondadoso']],
    ['herram', 'Pincel', 'Pintor', 'Bisturí', 'Cirujano', ['Hospital', 'Enfermo', 'Médico general']], ['herram', 'Tijera', 'Sastre', 'Martillo', 'Carpintero', ['Clavo', 'Madera', 'Mesa']], ['herram', 'Calibrador', 'Mecánico', 'Estetoscopio', 'Médico', ['Corazón', 'Paciente', 'Receta']],
    ['tipo', 'Perro', 'Mamífero', 'Rosa', 'Flor', ['Espina', 'Jardín', 'Roja']], ['tipo', 'Arduino', 'Microcontrolador', 'Guitarra', 'Instrumento', ['Cuerda', 'Música', 'Músico']], ['tipo', 'Sardina', 'Pez', 'Águila', 'Ave', ['Pluma', 'Nido', 'Volar']],
    ['causa', 'Lluvia', 'Inundación', 'Virus', 'Enfermedad', ['Médico', 'Pastilla', 'Hospital']], ['causa', 'Fuego', 'Humo', 'Ejercicio', 'Cansancio', ['Deporte', 'Cancha', 'Correr']], ['causa', 'Estudio', 'Aprendizaje', 'Siembra', 'Cosecha', ['Semilla', 'Tierra', 'Agricultor']],
    ['lugar', 'Pez', 'Río', 'Estrella', 'Cielo', ['Luz', 'Noche', 'Brillar']], ['lugar', 'Libro', 'Biblioteca', 'Medicina', 'Farmacia', ['Pastilla', 'Enfermo', 'Doctor']], ['lugar', 'Avión', 'Aeropuerto', 'Tren', 'Estación', ['Vagón', 'Viaje', 'Riel']]
  ];
  const CAT = { Frutas: ['manzana', 'pera', 'mango', 'uva', 'piña', 'durazno'], Herramientas: ['martillo', 'destornillador', 'alicate', 'serrucho', 'llave inglesa', 'lima'], Instrumentos: ['guitarra', 'piano', 'violín', 'tambor', 'flauta', 'charango'], Emociones: ['alegría', 'tristeza', 'miedo', 'enojo', 'sorpresa', 'calma'],
    Planetas: ['Marte', 'Venus', 'Júpiter', 'Saturno', 'Mercurio', 'Neptuno'], Sensores: ['ultrasónico', 'LDR', 'PIR', 'termistor', 'infrarrojo', 'humedad'], Verbos: ['correr', 'saltar', 'nadar', 'escalar', 'trotar', 'remar'], Colores: ['rojo', 'azul', 'verde', 'amarillo', 'violeta', 'naranja'], Profesiones: ['ingeniero', 'médico', 'abogado', 'docente', 'arquitecto', 'chef'], Provincias: ['Azuay', 'Cañar', 'Loja', 'Pichincha', 'Guayas', 'Manabí'] };

  window.RAZJ = function (React) {
    const K = window.ESPACIAL_KIT; if (!K) return {};
    const { Marco, Btn, Card, Tag, D, rng, ri, mez } = K, h = React.createElement, { useState } = React;
    const Chip = (t, on, go, c, dis) => h('button', { onClick: go, disabled: dis, style: { padding: '9px 14px', borderRadius: 999, border: '2px solid ' + (on ? (c || NAVY) : '#d6dce7'), background: on ? (c || NAVY) : '#fff', color: on ? '#fff' : NAVY, fontWeight: 900, fontSize: 15, cursor: dis ? 'default' : 'pointer', whiteSpace: 'nowrap' } }, t);

    // ===== NUMÉRICO 1 · Balanza de ecuaciones =====
    function Platillo(L, x, t, ox) { const items = []; for (let i = 0; i < L.x; i++) items.push(['x', OR]); for (let i = 0; i < L.u; i++) items.push(['1', '#9aa6bd']);
      return items.map(([k, c], i) => { const col = i % 4, row = Math.floor(i / 4); return h('g', { key: ox + '-' + i }, h('rect', { x: ox - 46 + col * 24, y: -22 - row * 22, width: 21, height: 20, rx: 4, fill: k === 'x' && t != null ? '#ffd36b' : c, stroke: NAVY, strokeWidth: 1.2 }), h('text', { x: ox - 35.5 + col * 24, y: -7 - row * 22, textAnchor: 'middle', fontSize: 12, fontWeight: 900, fill: k === 'x' ? '#fff' : NAVY }, k === 'x' && t != null ? String(t) : k)); }); }
    function EjBal({ q, responder, bloqueado, apoyo }) {
      const [L, setL] = useState({ x: q.a, u: q.b }), [R, setR] = useState({ x: q.c, u: q.d }), [t, setT] = useState(null), [v, setV] = useState(''), [hist, setHist] = useState([]);
      const pesoL = t == null ? 0 : L.x * t + L.u, pesoR = t == null ? 0 : R.x * t + R.u, ang = t == null ? 0 : Math.max(-14, Math.min(14, (pesoR - pesoL) * 2.2));
      const quitar = k => { if (bloqueado || L[k] < 1 || R[k] < 1) return; setL(Object.assign({}, L, { [k]: L[k] - 1 })); setR(Object.assign({}, R, { [k]: R[k] - 1 })); setHist(hist.concat(['Quitamos 1 ' + (k === 'x' ? 'caja x' : 'pesa') + ' de cada lado'])); };
      const ec = s => (s.x ? (s.x > 1 ? s.x : '') + 'x' : '') + (s.x && s.u ? ' + ' : '') + (s.u || (!s.x ? '0' : ''));
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, 'La balanza está en EQUILIBRIO. Cada caja naranja pesa lo mismo (x). ¿Cuánto pesa una caja?'),
        h('svg', { viewBox: '-170 -130 340 175', style: { width: '100%', maxWidth: 460, display: 'block', margin: '0 auto' } }, h('polygon', { points: '-20,40 20,40 0,0', fill: NAVY }),
          h('g', { transform: 'rotate(' + ang + ')' , style: { transition: 'transform .4s' } }, h('rect', { x: -150, y: -4, width: 300, height: 8, rx: 4, fill: '#5d6b7e' }), h('g', { transform: 'translate(0,-4)' }, ...Platillo(L, 0, t, -95), ...Platillo(R, 0, t, 95)))),
        D({ textAlign: 'center', fontFamily: 'ui-monospace,Consolas,monospace', fontSize: 22, fontWeight: 900, color: NAVY }, ec(L) + '  =  ' + ec(R)),
        D({ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }, Btn('− 1 caja de cada lado', () => quitar('x'), { bg: OR, dis: bloqueado || L.x < 1 || R.x < 1 }), Btn('− 1 pesa de cada lado', () => quitar('u'), { bg: '#5d6b7e', dis: bloqueado || L.u < 1 || R.u < 1 }), Btn('↺ Reiniciar', () => { setL({ x: q.a, u: q.b }); setR({ x: q.c, u: q.d }); setHist([]); }, { bg: '#fff', c: NAVY, bd: NAVY })),
        hist.length ? D({ fontSize: 13, color: MUTE, textAlign: 'center' }, hist.slice(-3).join(' → ')) : null,
        D({ background: '#f6f8fb', borderRadius: 12, padding: 10, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }, D({ fontWeight: 800, fontSize: 14 }, '🔬 Probar un valor de x:'), ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => Chip(String(n), t === n, () => setT(t === n ? null : n), BL)), t != null ? D({ fontSize: 14, fontWeight: 900, color: pesoL === pesoR ? OK : BAD }, pesoL + ' vs ' + pesoR + (pesoL === pesoR ? ' · ¡equilibrio!' : ' · se inclina')) : null),
        D({ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }, D({ fontWeight: 900, fontSize: 20 }, 'x ='), h('input', { value: v, disabled: bloqueado, inputMode: 'numeric', onChange: e => setV(e.target.value.replace(/[^0-9]/g, '')), style: { width: 80, fontSize: 22, fontWeight: 900, textAlign: 'center', padding: 8, borderRadius: 10, border: '2px solid #9aa6bd' } }),
          Btn('Comprobar', () => { const k = Number(v) === q.x; responder(k, k ? 'x = ' + q.x + '. Quitar lo mismo de ambos lados mantiene el equilibrio: así se resuelve cualquier ecuación.' : 'Quiten cajas y pesas iguales de los dos lados hasta dejar solo cajas en un lado y pesas en el otro. Luego repartan.'); }, { dis: bloqueado || !v })));
    }
    const genBal = (r, ap) => { const x = ri(r, 1, ap ? 4 : 6); let a, c, b, d; for (let t = 0; t < 99; t++) { c = ap ? 0 : ri(r, 0, 2); a = c + ri(r, 1, 3); b = ri(r, 0, 4); d = (a - c) * x + b; if (a + b <= 8 && c + d <= 8 && d > 0) break; } if (a + b > 8 || c + d > 8) { a = 2; c = 0; b = 1; d = 2 * x + 1; }
      return { x, a, b, c, d }; };

    // ===== NUMÉRICO 2 · Máquina de series =====
    const apl = (v, op, n) => op === '+' ? v + n : op === '−' ? v - n : v * n;
    function EjMaq({ q, responder, bloqueado }) {
      const [o1, setO1] = useState('+'), [n1, setN1] = useState(1), [o2, setO2] = useState(''), [n2, setN2] = useState(1), [gen, setGen] = useState(null);
      const correr = () => { const s = [q.s[0]]; for (let i = 1; i < q.s.length; i++) { let v = apl(s[i - 1], o1, n1); if (o2) v = apl(v, o2, n2); s.push(v); } setGen(s); };
      const step = (n, set) => D({ display: 'flex', alignItems: 'center', gap: 4 }, Btn('−', () => set(Math.max(0, n - 1)), { bg: '#e6ebf3', c: NAVY, pad: '6px 12px' }), D({ minWidth: 34, textAlign: 'center', fontSize: 22, fontWeight: 900 }, String(n)), Btn('+', () => set(Math.min(20, n + 1)), { bg: '#e6ebf3', c: NAVY, pad: '6px 12px' }));
      const ok = gen && gen.every((v, i) => v === q.s[i]);
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, 'Programen la MÁQUINA para que fabrique esta serie. La regla se aplica al número anterior para sacar el siguiente.'),
        D({ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }, ...q.s.map((v, i) => D({ key: i, minWidth: 58, padding: '10px 8px', borderRadius: 12, textAlign: 'center', fontSize: 22, fontWeight: 900, background: gen ? (gen[i] === v ? '#e7f7ec' : '#fdecea') : '#f6f8fb', border: '2px solid ' + (gen ? (gen[i] === v ? OK : BAD) : '#d6dce7') }, String(v), gen ? D({ fontSize: 12, color: gen[i] === v ? OK : BAD }, gen[i] === v ? '✔' : 'salió ' + gen[i]) : null))),
        Card({ background: '#0f1b33', color: '#fff', gap: 8 }, Tag('⚙ REGLA DE LA MÁQUINA', '#f2c21b'), D({ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }, D({ fontWeight: 900 }, 'anterior'), ...['+', '−', '×'].map(o => Chip(o, o1 === o, () => setO1(o), OR)), step(n1, setN1)),
          q.dos ? D({ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }, D({ fontWeight: 900 }, 'luego'), ...['', '+', '−', '×'].map(o => Chip(o || 'nada', o2 === o, () => setO2(o), PU)), o2 ? step(n2, setN2) : null) : null),
        D({ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }, Btn('▶ Encender la máquina', correr, { bg: BL, dis: bloqueado }), Btn('Comprobar regla', () => responder(!!ok, ok ? 'La regla reproduce toda la serie. Siguiente número: ' + (() => { let v = apl(q.s[q.s.length - 1], o1, n1); if (o2) v = apl(v, o2, n2); return v; })() + '.' : 'La máquina no fabrica la serie. Calculen la diferencia (o la razón) entre números seguidos.'), { dis: bloqueado || !gen })));
    }
    const genMaq = (r, ap) => { const t = ap ? 0 : ri(r, 0, 3), a0 = ri(r, 1, 9); let s = [a0], dos = false;
      const k = ri(r, 2, 7), m = ri(r, 1, 5); s = [a0];
      for (let i = 1; i < 5; i++) { const p = s[i - 1]; s.push(t === 0 ? p + k : t === 1 ? p * 2 + 0 : t === 2 ? p * 2 + m : p * 3 - m); }
      if (t >= 2) dos = true; if (t === 1) s = [a0, a0 * 2, a0 * 4, a0 * 8, a0 * 16];
      return { s, dos }; };

    // ===== LÓGICO 1 · La fila (orden con pistas en vivo) =====
    function EjFila({ q, responder, bloqueado }) {
      const n = q.nom.length, [pos, setPos] = useState(Array(n).fill(null)), [sel, setSel] = useState(null);
      const poner = i => { if (bloqueado || sel == null) return; const p = pos.map(x => x === sel ? null : x); p[i] = sel; setPos(p); setSel(null); };
      const lleno = pos.every(x => x != null), est = q.pistas.map(c => lleno ? c.f(pos) : null);
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, 'Ordenen a las personas en la fila de la cafetería. Las pistas se encienden en VERDE cuando se cumplen.'),
        D({ display: 'flex', flexDirection: 'column', gap: 6 }, ...q.pistas.map((c, i) => D({ key: i, padding: '8px 12px', borderRadius: 10, fontSize: 16, fontWeight: 700, background: est[i] == null ? '#f6f8fb' : est[i] ? '#e7f7ec' : '#fdecea', borderLeft: '6px solid ' + (est[i] == null ? '#c9d2e0' : est[i] ? OK : BAD) }, (est[i] == null ? '○ ' : est[i] ? '✔ ' : '✘ ') + c.t))),
        D({ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }, ...q.nom.map(nm => Chip(nm, sel === nm, () => setSel(sel === nm ? null : nm), PU, bloqueado))),
        D({ display: 'flex', alignItems: 'flex-end', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }, D({ fontSize: 12, fontWeight: 900, color: MUTE, writingMode: 'vertical-rl' }, 'IZQUIERDA'), ...pos.map((x, i) => h('button', { key: i, onClick: () => poner(i), style: { width: 92, height: 96, borderRadius: 14, border: '3px dashed ' + (x ? PU : '#c9d2e0'), background: x ? '#f4ecfb' : '#fff', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 } }, D({ fontSize: 30 }, x ? '🧑' : '·'), D({ fontWeight: 900, color: NAVY }, x || 'puesto ' + (i + 1)))), D({ fontSize: 12, fontWeight: 900, color: MUTE, writingMode: 'vertical-rl' }, 'DERECHA · CAJA')),
        D({ display: 'flex', justifyContent: 'center', gap: 8 }, Btn('↺ Vaciar', () => setPos(Array(n).fill(null)), { bg: '#fff', c: NAVY, bd: NAVY }), Btn('Comprobar', () => { const k = est.every(Boolean); responder(k, k ? 'Todas las pistas se cumplen. Empezar por la pista más restrictiva (la de «inmediatamente») ahorra mucho tiempo.' : 'Alguna pista no se cumple. Empiecen por las pistas que fijan dos personas juntas.'); }, { dis: bloqueado || !lleno })));
    }
    const genFila = (r, ap) => { const n = ap ? 4 : ri(r, 4, 5), nom = mez(r, NOM).slice(0, n), sol = mez(r, nom), ix = (p, a) => p.indexOf(a);
      const C = []; nom.forEach(a => nom.forEach(b => { if (a === b) return; C.push({ t: a + ' está inmediatamente a la izquierda de ' + b + '.', f: p => ix(p, a) + 1 === ix(p, b) }); C.push({ t: a + ' está en algún lugar a la izquierda de ' + b + '.', f: p => ix(p, a) < ix(p, b) }); C.push({ t: a + ' y ' + b + ' NO están juntos.', f: p => Math.abs(ix(p, a) - ix(p, b)) > 1 }); }));
      nom.forEach(a => { C.push({ t: a + ' está en un extremo de la fila.', f: p => ix(p, a) === 0 || ix(p, a) === p.length - 1 }); C.push({ t: a + ' NO está en un extremo.', f: p => ix(p, a) > 0 && ix(p, a) < p.length - 1 }); C.push({ t: a + ' es el ' + (ix(sol, a) + 1) + '.º desde la izquierda.', f: p => ix(p, a) === ix(sol, a), fuerte: 1 }); });
      const P = perms(nom), V = mez(r, C.filter(c => c.f(sol) && !c.fuerte)).concat(mez(r, C.filter(c => c.f(sol) && c.fuerte))), pist = [];
      for (const c of V) { const ant = P.filter(p => pist.every(x => x.f(p))).length; const des = P.filter(p => pist.concat([c]).every(x => x.f(p))).length; if (des < ant) pist.push(c); if (des === 1) break; }
      return { nom, pistas: mez(r, pist), sol }; };

    // ===== LÓGICO 2 · Tabla de pistas (Einstein) =====
    function EjTabla({ q, responder, bloqueado }) {
      const n = q.nom.length, [m, setM] = useState({}), tap = (i, j) => { if (bloqueado) return; const k = i + '-' + j, v = ((m[k] || 0) + 1) % 3; setM(Object.assign({}, m, { [k]: v })); };
      const marcas = q.nom.map((_, i) => q.att.findIndex((_, j) => m[i + '-' + j] === 1)), lleno = marcas.every(x => x >= 0) && new Set(marcas).size === n;
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, '¿Qué ' + q.que + ' tiene cada estudiante? Toquen una casilla: 1 vez = ✔ (sí), 2 veces = ✘ (no). Usen los ✘ para descartar.'),
        D({ display: 'flex', flexDirection: 'column', gap: 6 }, ...q.pistas.map((c, i) => D({ key: i, padding: '8px 12px', borderRadius: 10, fontSize: 16, fontWeight: 700, background: '#f6f8fb', borderLeft: '6px solid ' + PU }, '🔎 ' + c.t))),
        D({ overflowX: 'auto' }, h('table', { style: { borderCollapse: 'separate', borderSpacing: 4, margin: '0 auto' } }, h('tbody', null, h('tr', null, h('td', null), ...q.att.map((a, j) => h('td', { key: j, style: { fontWeight: 900, fontSize: 14, textAlign: 'center', padding: '4px 6px', color: NAVY } }, a))),
          ...q.nom.map((nm, i) => h('tr', { key: i }, h('td', { style: { fontWeight: 900, paddingRight: 8, color: NAVY } }, nm), ...q.att.map((_, j) => { const v = m[i + '-' + j] || 0; return h('td', { key: j }, h('button', { onClick: () => tap(i, j), style: { width: 62, height: 52, borderRadius: 10, border: '2px solid ' + (v === 1 ? OK : v === 2 ? BAD : '#c9d2e0'), background: v === 1 ? '#e7f7ec' : v === 2 ? '#fdecea' : '#fff', fontSize: 24, fontWeight: 900, color: v === 1 ? OK : BAD, cursor: 'pointer' } }, v === 1 ? '✔' : v === 2 ? '✘' : '')); })))))),
        D({ display: 'flex', justifyContent: 'center', gap: 8 }, Btn('↺ Borrar', () => setM({}), { bg: '#fff', c: NAVY, bd: NAVY }), Btn('Comprobar', () => { const k = marcas.every((x, i) => x === q.sol[i]); responder(k, k ? '¡Exacto! Cada ✔ elimina toda su fila y su columna: así se deduce el resto.' : 'Revisen: cada estudiante tiene UN solo ' + q.que + ' y cada ' + q.que + ' es de UNA sola persona. Pongan ✘ en lo que las pistas descartan.'); }, { dis: bloqueado || !lleno })));
    }
    const TAB = [['deporte', ['Fútbol', 'Básquet', 'Vóley', 'Natación']], ['proyecto', ['Riego', 'Semáforo', 'Alarma', 'Robot']], ['materia', ['Física', 'Química', 'Robótica', 'Arte']]];
    const genTabla = (r, ap) => { const n = ap ? 3 : ri(r, 3, 4), T = TAB[ri(r, 0, 2)], nom = mez(r, NOM).slice(0, n), att = mez(r, T[1]).slice(0, n), sol = mez(r, [...Array(n).keys()]);
      const C = []; nom.forEach((a, i) => att.forEach((b, j) => { if (sol[i] === j) C.push({ t: a + ' practica ' + b + '.', f: p => p[i] === j, w: 1 }); else C.push({ t: a + ' NO practica ' + b + '.', f: p => p[i] !== j, w: 3 }); }));
      C.forEach(c => { if (T[0] !== 'deporte') c.t = c.t.replace('practica', 'eligió').replace('NO eligió', 'NO eligió'); });
      const P = perms([...Array(n).keys()]), V = mez(r, C.filter(c => c.w === 3)).concat(mez(r, C.filter(c => c.w === 1))), pist = [];
      for (const c of V) { const ant = P.filter(p => pist.every(x => x.f(p))).length, des = P.filter(p => pist.concat([c]).every(x => x.f(p))).length; if (des < ant) pist.push(c); if (des === 1) break; }
      return { nom, att, sol, que: T[0], pistas: mez(r, pist) }; };

    // ===== VERBAL 1 · Analogías en dos pasos =====
    function EjAna({ q, responder, bloqueado }) {
      const [rel, setRel] = useState(null), [w, setW] = useState(null);
      return D({ display: 'flex', flexDirection: 'column', gap: 12 }, D({ fontSize: 17, fontWeight: 800 }, 'Primero descubran la RELACIÓN entre las dos primeras palabras; después completen la segunda pareja con la misma relación.'),
        D({ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap', fontSize: 24, fontWeight: 900 }, D({ background: '#e8f0ff', borderRadius: 12, padding: '10px 16px', color: BL }, q.a), D({ color: MUTE }, rel ? '→ ' + REL[rel] + ' →' : '→ ? →'), D({ background: '#e8f0ff', borderRadius: 12, padding: '10px 16px', color: BL }, q.b)),
        D({ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }, ...q.rels.map(k => Chip(REL[k], rel === k, () => setRel(k), GR, bloqueado))),
        D({ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap', fontSize: 24, fontWeight: 900, opacity: rel ? 1 : 0.35 }, D({ background: '#f4ecfb', borderRadius: 12, padding: '10px 16px', color: PU }, q.c), D({ color: MUTE }, '→ ' + (rel ? REL[rel] : '?') + ' →'), D({ background: w ? '#f4ecfb' : '#fff', border: '3px dashed ' + PU, borderRadius: 12, padding: '10px 16px', color: PU, minWidth: 120, textAlign: 'center' }, w || '?')),
        D({ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }, ...q.ops.map(o => Chip(o, w === o, () => setW(o), PU, bloqueado || !rel))),
        D({ display: 'flex', justifyContent: 'center' }, Btn('Comprobar', () => { const k1 = rel === q.rel, k2 = w === q.d; responder(k1 && k2, k1 && k2 ? q.a + ' ' + REL[q.rel] + ' ' + q.b + ', igual que ' + q.c + ' ' + REL[q.rel] + ' ' + q.d + '.' : !k1 ? 'La relación no es esa. Digan una frase completa: «' + q.a + ' ___ ' + q.b + '» y prueben cada relación.' : 'La relación está bien, pero la palabra no. Prueben la frase con cada opción: «' + q.c + ' ' + REL[rel] + ' …».'); }, { dis: bloqueado || !rel || !w })));
    }
    const genAna = (r, ap) => { const A = ANA[ri(r, 0, ANA.length - 1)], rels = mez(r, [A[0]].concat(mez(r, Object.keys(REL).filter(k => k !== A[0])).slice(0, ap ? 2 : 3))); return { rel: A[0], a: A[1], b: A[2], c: A[3], d: A[4], ops: mez(r, [A[4]].concat(A[5].slice(0, ap ? 2 : 3))), rels }; };

    // ===== VERBAL 2 · Clasificar y excluir =====
    function EjGrupos({ q, responder, bloqueado }) {
      const [dest, setDest] = useState({}), [sel, setSel] = useState(null), [nom, setNom] = useState(['', '']);
      const bins = [0, 1, 2], tit = ['Grupo 1', 'Grupo 2', '🚫 No pertenece'], libres = q.pal.filter(p => dest[p] == null);
      const poner = b => { if (bloqueado || sel == null) return; setDest(Object.assign({}, dest, { [sel]: b })); setSel(null); };
      return D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ fontSize: 17, fontWeight: 800 }, 'Clasifiquen las palabras en dos grupos, pónganle NOMBRE a cada grupo y saquen la palabra que NO pertenece a ninguno.'),
        D({ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', minHeight: 44 }, ...libres.map(p => Chip(p, sel === p, () => setSel(sel === p ? null : p), BL, bloqueado)), libres.length ? null : D({ color: OK, fontWeight: 900 }, 'Todas ubicadas ✔')),
        D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 10 }, ...bins.map(b => h('div', { key: b, onClick: () => poner(b), style: { borderRadius: 14, border: '3px dashed ' + (b === 2 ? BAD : BL), background: b === 2 ? '#fff5f4' : '#f3f7ff', padding: 10, minHeight: 130, cursor: sel ? 'pointer' : 'default', display: 'flex', flexDirection: 'column', gap: 6 } },
          b < 2 ? h('select', { value: nom[b], disabled: bloqueado, onClick: e => e.stopPropagation(), onChange: e => { const c = nom.slice(); c[b] = e.target.value; setNom(c); }, style: { fontSize: 15, fontWeight: 800, padding: 6, borderRadius: 8, border: '2px solid ' + BL } }, h('option', { value: '' }, 'Nombre del grupo…'), ...q.cats.map(c => h('option', { key: c, value: c }, c))) : D({ fontWeight: 900, color: BAD }, tit[2]),
          ...q.pal.filter(p => dest[p] === b).map(p => h('button', { key: p, onClick: e => { e.stopPropagation(); if (!bloqueado) { const c = Object.assign({}, dest); delete c[p]; setDest(c); } }, style: { border: 'none', borderRadius: 8, padding: '6px 10px', background: '#fff', fontWeight: 800, color: NAVY, cursor: 'pointer', textAlign: 'left' } }, p + '  ×'))))),
        D({ display: 'flex', justifyContent: 'center' }, Btn('Comprobar', () => { const g = [0, 1].map(b => q.pal.filter(p => dest[p] === b)), ex = q.pal.filter(p => dest[p] === 2);
          const okG = [0, 1].every(b => nom[b] && g[b].length === 3 && g[b].every(p => q.de[p] === nom[b])) && nom[0] !== nom[1], okE = ex.length === 1 && ex[0] === q.intruso;
          responder(okG && okE, okG && okE ? '«' + q.intruso + '» no pertenece: es de ' + q.de[q.intruso] + '. Nombrar la categoría es la clave del término excluido.' : !okE ? 'La palabra excluida no es esa. Primero encuentren qué tienen en común los dos grupos de 3.' : 'Revisen los grupos y sus nombres: cada grupo debe tener 3 palabras de la misma categoría.'); }, { dis: bloqueado || libres.length > 0 })));
    }
    const genGrupos = (r, ap) => { const cs = mez(r, Object.keys(CAT)).slice(0, 3), de = {}, pal = [];
      [0, 1].forEach(i => mez(r, CAT[cs[i]]).slice(0, 3).forEach(p => { pal.push(p); de[p] = cs[i]; })); const it = mez(r, CAT[cs[2]])[0]; pal.push(it); de[it] = cs[2];
      return { pal: mez(r, pal), de, intruso: it, cats: mez(r, [cs[0], cs[1]].concat(mez(r, Object.keys(CAT).filter(c => !cs.includes(c))).slice(0, ap ? 1 : 2))) }; };

    // ---------- Configuración (Aprende + Ejemplo) ----------
    const T = {
      Balanza: { tit: 'Balanza de ecuaciones', meta: 3, Ej: EjBal, gen: genBal, teoria: ['Una ecuación es una BALANZA en equilibrio: lo que hay a la izquierda pesa igual que lo de la derecha.', 'Si quitan lo MISMO de ambos lados, sigue en equilibrio.', 'Quiten cajas de los dos lados hasta que queden solo en un lado; luego quiten pesas.', 'Al final: «3x = 12» → repartan 12 entre 3 cajas → x = 4.'],
        ejemplo: { q: '3x + 2 = x + 10', vis: () => D({ textAlign: 'center', fontSize: 28, fontWeight: 900, color: NAVY, fontFamily: 'ui-monospace,Consolas,monospace' }, '3x + 2  =  x + 10'), pasos: ['Quitamos 1 caja de cada lado: 2x + 2 = 10.', 'Quitamos 2 pesas de cada lado: 2x = 8.', 'Repartimos 8 entre 2 cajas: x = 4.', 'Comprobamos: 3·4 + 2 = 14 y 4 + 10 = 14. ✔'] } },
      Maquina: { tit: 'Máquina de series', meta: 3, Ej: EjMaq, gen: genMaq, teoria: ['Una serie se forma aplicando la MISMA regla al número anterior.', 'Calculen la diferencia entre números seguidos: si siempre es igual, la regla es «+ ese número».', 'Si la diferencia crece, prueben con «× 2» o «× 3».', 'Algunas series usan dos pasos: por ejemplo «× 2 y luego + 1».'],
        ejemplo: { q: '3, 7, 15, 31, …', vis: () => D({ textAlign: 'center', fontSize: 28, fontWeight: 900, color: NAVY }, '3 · 7 · 15 · 31 · ?'), pasos: ['Diferencias: 4, 8, 16 → se duplican, no es una suma fija.', 'Probamos × 2: 3·2 = 6, falta 1 para llegar a 7.', 'Regla: × 2 y luego + 1 → 7·2+1 = 15 ✔, 15·2+1 = 31 ✔.', 'Siguiente: 31·2 + 1 = 63. ✔'] } },
      Fila: { tit: 'La fila de la cafetería', meta: 3, Ej: EjFila, gen: genFila, teoria: ['Lean TODAS las pistas antes de mover a alguien.', 'Empiecen por las pistas más fuertes: «inmediatamente a la izquierda» une a dos personas como un bloque.', '«En un extremo» deja solo 2 lugares posibles; «no está en un extremo» los descarta.', 'Coloquen, revisen qué pistas se ponen en rojo y corrijan.'],
        ejemplo: { q: 'Ana justo a la izquierda de Beto · Dani es el último (extremo derecho) · Carla NO está junto a Beto', vis: () => D({ textAlign: 'center', fontSize: 30 }, '🧑🧑🧑🧑'), pasos: ['Dani va en el puesto 4 (extremo derecho).', 'Ana y Beto forman un bloque [Ana Beto]: cabe en los puestos 1-2 o 2-3.', 'Si fuera 1-2, Carla quedaría en el 3, junto a Beto ✘.', 'Entonces el bloque va en 2-3 y Carla en el 1.', 'Orden: Carla, Ana, Beto, Dani. Todas las pistas se cumplen. ✔'] } },
      Tabla: { tit: 'Tabla de pistas', meta: 3, Ej: EjTabla, gen: genTabla, teoria: ['Cada fila (persona) tiene UN solo ✔ y cada columna también.', 'Las pistas «NO» se marcan con ✘.', 'Si en una fila quedan todos ✘ menos una casilla, esa casilla es ✔.', 'Cada ✔ permite poner ✘ en el resto de su fila y de su columna.'],
        ejemplo: { q: 'Ana NO juega fútbol · Beto NO juega fútbol ni vóley', vis: () => D({ textAlign: 'center', fontSize: 16, color: MUTE }, 'Personas: Ana, Beto, Carla · Deportes: Fútbol, Básquet, Vóley'), pasos: ['Beto: ✘ fútbol, ✘ vóley → solo queda básquet ✔.', 'Básquet ya es de Beto: ✘ básquet para Ana y Carla.', 'Ana: ✘ fútbol, ✘ básquet → vóley ✔.', 'Carla se queda con fútbol ✔.'] } },
      Analogia: { tit: 'Analogías', meta: 4, Ej: EjAna, gen: genAna, teoria: ['Una analogía compara DOS parejas que tienen la MISMA relación.', 'Digan una frase con la primera pareja: «el pétalo ES PARTE DE la flor».', 'Usen esa misma frase con la segunda: «la página ES PARTE DEL ___».', 'Cuidado con las palabras «parecidas» que no cumplen la relación exacta.'],
        ejemplo: { q: 'Pincel : Pintor  ::  Bisturí : ?', vis: () => D({ textAlign: 'center', fontSize: 26, fontWeight: 900, color: NAVY }, 'Pincel : Pintor :: Bisturí : ?'), pasos: ['Frase: «el pincel ES LA HERRAMIENTA DEL pintor».', 'Aplicamos la frase: «el bisturí es la herramienta del ___».', '«Hospital» es un lugar, «enfermo» no lo usa…', 'Respuesta: cirujano. ✔'] } },
      Grupos: { tit: 'Clasificar y excluir', meta: 3, Ej: EjGrupos, gen: genGrupos, teoria: ['En el término excluido hay que encontrar la CATEGORÍA que une a la mayoría.', 'Nombren la categoría con una palabra: «frutas», «sensores»…', 'La palabra que no entra en ninguna categoría es la excluida.', 'Si dudan, prueben con la frase «___ es un tipo de (categoría)».'],
        ejemplo: { q: 'mango · Marte · uva · Venus · pera · Júpiter · piano', vis: () => D({ textAlign: 'center', fontSize: 18, fontWeight: 800 }, 'mango · Marte · uva · Venus · pera · Júpiter · piano'), pasos: ['mango, uva, pera → Frutas.', 'Marte, Venus, Júpiter → Planetas.', '«piano» no es fruta ni planeta: es un instrumento.', 'Palabra excluida: piano. ✔'] } }
    };
    const out = {}; Object.keys(T).forEach(id => { const cfg = T[id]; out['Rz' + id] = function (p) { return Marco(p, cfg); }; });
    return out;
  };
  const LISTA = [['RzBalanza', 'Balanza de ecuaciones', '⚖️', 'num'], ['RzMaquina', 'Máquina de series', '⚙️', 'num'], ['RzFila', 'La fila de la cafetería', '🧑‍🤝‍🧑', 'log'], ['RzTabla', 'Tabla de pistas', '🔎', 'log'], ['RzAnalogia', 'Analogías', '🔗', 'ver'], ['RzGrupos', 'Clasificar y excluir', '🗂️', 'ver']];
  const SC = { num: '#2563c9', log: '#8e44ad', ver: '#1f9d55' };
  (function espera() { const w = window, I = w.INV; if (!I || !I.MAQ || !I.MAQ['3BGU'] || !I._esp) return setTimeout(espera, 70); if (I._rz) return; I._rz = 1;
    const M = I.MAQ['3BGU']; LISTA.forEach(([id, n, ic, sec]) => { let k = -1; M.forEach((q, i) => { if (q[4] === sec) k = i; }); M.splice(k + 1, 0, [id, n, ic, SC[sec], sec]); }); })();
})();
