// MUNDO PROVIDENCIA · motor 2.5D (canvas). Dos jugadores en un teclado: J1 WASD · J2 flechas.
(function () {
  const TILT = 0.82, HS = 0.62, R = 0.42;
  function crear(cv, O) {
    const ctx = cv.getContext('2d'), M = O.mapa, keys = {}, P = [{ x: M.inicio[0] - 1, z: M.inicio[1], dx: 0, dz: 1, t: 0 }, { x: M.inicio[0] + 1, z: M.inicio[1], dx: 0, dz: 1, t: 0 }];
    let W = 0, H = 0, S = 22, cam = { x: P[0].x, z: P[0].z }, raf = 0, paused = false, st = [], av = O.avatars || [], target = null, hold = null, zonaAct = '', t0 = performance.now(), cerradas = {}, focus = null;
    const walls = [], solids = [];
    const wallSeg = (x1, z1, x2, z2, h, col) => { const th = 0.3; walls.push({ x: Math.min(x1, x2) - (x1 === x2 ? th / 2 : 0), z: Math.min(z1, z2) - (z1 === z2 ? th / 2 : 0), w: Math.abs(x2 - x1) || th, d: Math.abs(z2 - z1) || th, h, col }); };
    const lado = (x1, z1, x2, z2, h, col, doors) => { const L = Math.hypot(x2 - x1, z2 - z1), ux = (x2 - x1) / L, uz = (z2 - z1) / L; const gaps = (doors || []).map(d => [d.p * L - d.w / 2, d.p * L + d.w / 2]).sort((a, b) => a[0] - b[0]); let c = 0; gaps.forEach(([a, b]) => { if (a > c) wallSeg(x1 + ux * c, z1 + uz * c, x1 + ux * a, z1 + uz * a, h, col); c = b; }); if (c < L) wallSeg(x1 + ux * c, z1 + uz * c, x2, z2, h, col); };
    const caja = (e, h, col) => { const D = s => (e.doors || []).filter(d => d.s === s); lado(e.x, e.z, e.x + e.w, e.z, h, col, D('n')); lado(e.x, e.z + e.d, e.x + e.w, e.z + e.d, h, col, D('s')); lado(e.x, e.z, e.x, e.z + e.d, h, col, D('o')); lado(e.x + e.w, e.z, e.x + e.w, e.z + e.d, h, col, D('e')); };
    M.edif.forEach(e => caja(e, e.h, e.col));
    (M.aulas || []).forEach(a => { caja(a, 1.4, '#2f7bff'); });
    lado(0, 0, M.W, 0, 2, '#1a2540'); const bd = M.borde || [34, 46]; lado(0, M.D, bd[0], M.D, 2, '#1a2540'); lado(bd[1], M.D, M.W, M.D, 2, '#1a2540'); lado(0, 0, 0, M.D, 2, '#1a2540'); lado(M.W, 0, M.W, M.D, 2, '#1a2540');
    M.muebles.forEach(m => solids.push({ x: m[0], z: m[1], w: m[2], d: m[3], h: m[4], col: m[5] }));
    (M.cancha.aros || []).forEach(a => solids.push({ x: a[0] - 0.3, z: a[1] - 0.3, w: 0.6, d: 0.6, h: 3, col: '#f2c21b', aro: true }));
    const AB = walls.concat(solids);
    let chipsOk = {}, cofresOk = {}, mouseDe = 0; const plate = [0, 0];
    const zonaDe = (x, z) => { const a = (M.aulas || []).find(a => x >= a.x && x <= a.x + a.w && z >= a.z && z <= a.z + a.d); if (a) return a.id; const e = M.edif.find(e => x >= e.x && x <= e.x + e.w && z >= e.z && z <= e.z + e.d); if (e) return e.id; const o = M.abiertas.find(e => x >= e.x && x <= e.x + e.w && z >= e.z && z <= e.z + e.d); return o ? o.id : 'exterior'; };
    const cerrado = (x, z) => { const zz = zonaDe(x, z); return cerradas[zz]; };
    const choca = (x, z) => { if (x < R || z < R || x > M.W - R || z > M.D - R) return true; for (const b of AB) { const cx = Math.max(b.x, Math.min(x, b.x + b.w)), cz = Math.max(b.z, Math.min(z, b.z + b.d)); if ((x - cx) ** 2 + (z - cz) ** 2 < R * R) return true; } return cerrado(x, z); };
    const kd = e => { if (paused) return; const k = e.code; if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) { const tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return; e.preventDefault(); keys[k] = true; } };
    const ku = e => { keys[e.code] = false; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    const blur = () => { for (const k in keys) keys[k] = false; }; window.addEventListener('blur', blur);
    const resize = () => { const r = cv.parentElement.getBoundingClientRect(), dpr = Math.min(1.5, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const ro = new ResizeObserver(resize); ro.observe(cv.parentElement); resize();
    const sx = x => (x - cam.x) * S + W / 2, sy = (z, y) => (z - cam.z) * S * TILT + H / 2 - (y || 0) * S * HS;
    const quad = (pts, fill, stroke) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); } };
    const shade = (hex, k) => { let hh = hex.slice(1); if (hh.length === 3) hh = hh.split('').map(c => c + c).join(''); const n = parseInt(hh, 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return 'rgb(' + Math.round(r * k) + ',' + Math.round(g * k) + ',' + Math.round(b * k) + ')'; };
    const boxDraw = (b, alpha) => { const x0 = sx(b.x), x1 = sx(b.x + b.w), zT = sy(b.z, b.h), zB = sy(b.z + b.d, b.h), zF = sy(b.z + b.d, 0); ctx.globalAlpha = alpha; quad([[x0, zB], [x1, zB], [x1, zF], [x0, zF]], shade(b.col, 0.55)); quad([[x0, zT], [x1, zT], [x1, zB], [x0, zB]], shade(b.col, b.aro ? 1 : 0.95)); if (b.h > 1) { ctx.strokeStyle = shade(b.col, 1.25); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, zT); ctx.lineTo(x1, zT); ctx.stroke(); } ctx.globalAlpha = 1; };
    const rectFloor = (x, z, w, d, col, line) => { quad([[sx(x), sy(z)], [sx(x + w), sy(z)], [sx(x + w), sy(z + d)], [sx(x), sy(z + d)]], col, line); };
    const label = (txt, x, z, col, fs) => { ctx.font = '900 ' + (fs || 12) + 'px Nunito, system-ui, sans-serif'; const tw = ctx.measureText(txt).width, X = sx(x), Y = sy(z); ctx.fillStyle = 'rgba(7,12,24,.78)'; ctx.beginPath(); ctx.roundRect(X - tw / 2 - 8, Y - 11, tw + 16, 22, 11); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, X, Y + 1); };
    const TI = id => (((window.MUNDO_DATOS || {}).TIENDA) || []).find(x => x[0] === id);
    const avatar = (p, a, i, t) => { const X = sx(p.x), Yg = sy(p.z), bob = Math.abs(Math.sin(p.t * 10)) * 3, col = (a && a.color) || (i ? '#ff6b9a' : '#2f7bff');
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(X, Yg, R * S * 1.05, R * S * 0.5, 0, 0, 7); ctx.fill();
      const by = Yg - 0.9 * S * HS - bob; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(X - 0.34 * S, by, 0.68 * S, 0.9 * S * HS + 2, 6); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.5; ctx.stroke();
      const hy = by - 0.32 * S; ctx.fillStyle = '#f1c9a5'; ctx.beginPath(); ctx.arc(X, hy, 0.3 * S, 0, 7); ctx.fill(); ctx.fillStyle = '#13202e'; ctx.beginPath(); ctx.arc(X - 0.11 * S + p.dx * 2, hy + p.dz * 1.5, 1.8, 0, 7); ctx.arc(X + 0.11 * S + p.dx * 2, hy + p.dz * 1.5, 1.8, 0, 7); ctx.fill();
      const acc = a && a.acc; if (acc === 'gorra') { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X, hy - 2, 0.31 * S, Math.PI, 0); ctx.fill(); ctx.fillRect(X - 2, hy - 4, 0.42 * S, 3); } else if (acc === 'casco') { ctx.fillStyle = '#f2c21b'; ctx.beginPath(); ctx.arc(X, hy - 1, 0.34 * S, Math.PI, 0); ctx.fill(); } else if (acc === 'lentes') { ctx.strokeStyle = '#13202e'; ctx.lineWidth = 1.6; ctx.strokeRect(X - 0.22 * S, hy - 3, 0.18 * S, 6); ctx.strokeRect(X + 0.04 * S, hy - 3, 0.18 * S, 6); } else if (acc === 'corona') { ctx.fillStyle = '#f2c21b'; ctx.beginPath(); ctx.moveTo(X - 0.26 * S, hy - 0.2 * S); for (let k = 0; k <= 4; k++) ctx.lineTo(X - 0.26 * S + k * 0.13 * S, hy - 0.2 * S - (k % 2 ? 4 : 10)); ctx.lineTo(X + 0.26 * S, hy - 0.2 * S); ctx.fill(); } else if (acc === 'audif') { ctx.strokeStyle = '#13202e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(X, hy, 0.33 * S, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      if (acc && ['nada', 'gorra', 'casco', 'lentes', 'corona', 'audif'].indexOf(acc) < 0) { const Q = TI(acc); if (Q) { ctx.save(); ctx.font = Math.round(0.62 * S) + 'px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(Q[1], X, hy - 0.42 * S); ctx.restore(); } }
      if (a && a.fx) { ctx.save(); if (a.fx === 'aura') { ctx.strokeStyle = col; ctx.globalAlpha = 0.55 + 0.3 * Math.sin(t * 5); ctx.lineWidth = 3; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.ellipse(X, Yg, R * S * 1.45, R * S * 0.72, 0, 0, 7); ctx.stroke(); } else { ctx.fillStyle = '#ffe66b'; ctx.shadowColor = '#ffe66b'; ctx.shadowBlur = 8; for (let k = 0; k < 7; k++) { const ph = (t * 1.6 + k / 7) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.arc(X - (p.dx || 0) * ph * S * 1.4 + Math.sin(k * 7 + t * 3) * R * S * 0.9, Yg + 1 - (p.dz || 0) * ph * S * 0.25 - ph * 4, 2.6 * (1 - ph) + 0.6, 0, 7); ctx.fill(); } } ctx.restore(); }
      if (a && a.pet) { const Q = TI(a.pet); if (Q) { const px = X + 0.95 * S * (i ? 1 : -1) - (p.dx || 0) * S * 0.35, pz = Yg + 2; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(px, pz, 8, 3.5, 0, 0, 7); ctx.fill(); ctx.font = Math.round(0.72 * S) + 'px system-ui'; ctx.textAlign = 'center'; ctx.fillText(Q[1], px, pz - 3 - Math.abs(Math.sin(t * 6)) * 4); ctx.restore(); } }
      if (i === mouseDe) { ctx.save(); ctx.font = '16px system-ui'; ctx.textAlign = 'center'; ctx.fillText('🖱', X + 0.55 * S, by - 0.75 * S); ctx.restore(); }
      const nm = (a && a.name) || (i ? 'J2' : 'J1'); ctx.font = '900 11px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.75)'; ctx.lineWidth = 3; ctx.strokeText(nm, X, hy - 0.5 * S); ctx.fillText(nm, X, hy - 0.5 * S); };
    const estacion = (s, t) => { const X = sx(s.x), Y = sy(s.z), col = s.estado === 'ok' ? '#2ee86d' : s.estado === 'lock' ? '#5b6478' : s.estado === 'next' ? '#f2c21b' : '#38d6ff', pul = s.estado === 'lock' ? 0 : (Math.sin(t * 4 + s.x) + 1) / 2;
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.shadowColor = col; ctx.shadowBlur = 10 + pul * 12; ctx.beginPath(); ctx.ellipse(X, Y, 1.25 * S, 1.25 * S * TILT, 0, 0, 7); ctx.stroke(); ctx.restore();
      ctx.fillStyle = col + '22'; ctx.beginPath(); ctx.ellipse(X, Y, 1.25 * S, 1.25 * S * TILT, 0, 0, 7); ctx.fill();
      const iy = Y - 1.6 * S * HS - pul * 4; ctx.fillStyle = 'rgba(7,12,24,.85)'; ctx.beginPath(); ctx.arc(X, iy, 15, 0, 7); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); ctx.font = '16px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(s.estado === 'ok' ? '✓' : s.estado === 'lock' ? '🔒' : (s.icon || '★'), X, iy + 1);
      if (s.h != null) { ctx.strokeStyle = '#f2c21b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(X, iy, 19, -Math.PI / 2, -Math.PI / 2 + s.h * Math.PI * 2); ctx.stroke(); } };
    const flecha = (t) => { if (!target) return; const cx = (P[0].x + P[1].x) / 2, cz = (P[0].z + P[1].z) / 2, dx = target.x - cx, dz = target.z - cz, d = Math.hypot(dx, dz); if (d < 2.5) return; const a = Math.atan2(dz * TILT, dx), X = sx(cx) + Math.cos(a) * 46, Y = sy(cz, 1.5) + Math.sin(a) * 46;
      ctx.save(); ctx.translate(X, Y); ctx.rotate(a); ctx.fillStyle = '#f2c21b'; ctx.shadowColor = '#f2c21b'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-8, -9); ctx.lineTo(-3, 0); ctx.lineTo(-8, 9); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.font = '900 11px Nunito, sans-serif'; ctx.fillStyle = '#f2c21b'; ctx.textAlign = 'center'; ctx.fillText(Math.round(d) + ' m', X, Y - 16); };
    const minimapa = () => { const mw = Math.min(170, W * 0.22), k = mw / M.W, mh = M.D * k, X0 = W - mw - 12, Y0 = H - mh - 12; ctx.fillStyle = 'rgba(7,12,24,.8)'; ctx.fillRect(X0 - 4, Y0 - 4, mw + 8, mh + 8); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeRect(X0 - 4, Y0 - 4, mw + 8, mh + 8);
      M.abiertas.forEach(e => { ctx.fillStyle = e.piso; ctx.fillRect(X0 + e.x * k, Y0 + e.z * k, e.w * k, e.d * k); }); M.edif.forEach(e => { ctx.fillStyle = shade(e.col, cerradas[e.id] ? 0.3 : 0.7); ctx.fillRect(X0 + e.x * k, Y0 + e.z * k, e.w * k, e.d * k); });
      st.forEach(s => { ctx.fillStyle = s.estado === 'ok' ? '#2ee86d' : s.estado === 'next' ? '#f2c21b' : s.estado === 'lock' ? '#5b6478' : '#38d6ff'; ctx.fillRect(X0 + s.x * k - 1.5, Y0 + s.z * k - 1.5, 3, 3); });
      P.forEach((p, i) => { ctx.fillStyle = (av[i] && av[i].color) || (i ? '#ff6b9a' : '#2f7bff'); ctx.beginPath(); ctx.arc(X0 + p.x * k, Y0 + p.z * k, 3.2, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke(); });
      if (target) { ctx.strokeStyle = '#f2c21b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X0 + target.x * k, Y0 + target.z * k, 5, 0, 7); ctx.stroke(); } };
    const draw = (t) => {
      ctx.fillStyle = '#070d1a'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(56,214,255,.06)'; ctx.lineWidth = 1; for (let x = 0; x <= M.W; x += 2) { ctx.beginPath(); ctx.moveTo(sx(x), sy(0)); ctx.lineTo(sx(x), sy(M.D)); ctx.stroke(); } for (let z = 0; z <= M.D; z += 2) { ctx.beginPath(); ctx.moveTo(sx(0), sy(z)); ctx.lineTo(sx(M.W), sy(z)); ctx.stroke(); }
      rectFloor(0, 0, M.W, M.D, 'rgba(30,42,70,.35)');
      M.abiertas.forEach(e => { rectFloor(e.x, e.z, e.w, e.d, e.piso); if (e.cancha) { const c = e.cancha; ctx.lineWidth = 2; rectFloor(c.x, c.z, c.w, c.d, '#1f5b3a', 'rgba(255,255,255,.8)'); ctx.beginPath(); ctx.moveTo(sx(c.x + c.w / 2), sy(c.z)); ctx.lineTo(sx(c.x + c.w / 2), sy(c.z + c.d)); ctx.stroke(); ctx.beginPath(); ctx.ellipse(sx(c.x + c.w / 2), sy(c.z + c.d / 2), 2.5 * S, 2.5 * S * TILT, 0, 0, 7); ctx.stroke(); } if (e.gradas) for (let g = 0; g < e.gradas; g++) rectFloor(e.x, e.z + g * e.d / e.gradas, e.w, e.d / e.gradas - 0.2, shade('#5b6478', 0.6 + g * 0.12)); });
      M.edif.forEach(e => { rectFloor(e.x, e.z, e.w, e.d, cerradas[e.id] ? '#11141c' : e.piso); if (e.pasillo) rectFloor(e.pasillo.x, e.z, e.pasillo.w, e.d, '#1c2b49'); });
      (M.aulas || []).forEach(a => rectFloor(a.x, a.z, a.w, a.d, '#1a2a48'));
      (M.cofres || []).forEach(c => { const ok = cofresOk[c.id]; [['a', 0], ['b', 1]].forEach(([k, i]) => { const p = c[k], on = P[i] && Math.hypot(P[i].x - p[0], P[i].z - p[1]) < 0.9, col = i ? '#ff6b9a' : '#2f7bff'; if (ok) return; ctx.save(); ctx.globalAlpha = on ? 1 : 0.75; quad([[sx(p[0] - 0.7), sy(p[1] - 0.7)], [sx(p[0] + 0.7), sy(p[1] - 0.7)], [sx(p[0] + 0.7), sy(p[1] + 0.7)], [sx(p[0] - 0.7), sy(p[1] + 0.7)]], on ? col : col + '55', col); ctx.fillStyle = '#fff'; ctx.font = '900 10px Nunito,sans-serif'; ctx.textAlign = 'center'; ctx.fillText(i ? 'J2' : 'J1', sx(p[0]), sy(p[1]) + 4); ctx.restore(); });
        const X = sx(c.x), Y = sy(c.z, 0.5); ctx.save(); ctx.shadowColor = ok ? '#2ee86d' : '#f2c21b'; ctx.shadowBlur = ok ? 4 : 12 + Math.sin(t * 4) * 6; ctx.fillStyle = ok ? '#3d4a5c' : '#c88a1f'; ctx.fillRect(X - 0.6 * S, Y - 0.35 * S, 1.2 * S, 0.7 * S); ctx.fillStyle = ok ? '#2ee86d' : '#f2c21b'; ctx.fillRect(X - 0.6 * S, Y - 0.12 * S, 1.2 * S, 0.12 * S); ctx.fillRect(X - 0.08 * S, Y - 0.2 * S, 0.16 * S, 0.26 * S); ctx.restore(); });
      (M.chips || []).forEach((c, k) => { if (chipsOk[k]) return; const col = c[2] ? '#ff6b9a' : '#2f7bff', X = sx(c[0]), Y = sy(c[1], 0.6 + Math.sin(t * 3 + k) * 0.15); ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(X, Y - 9); ctx.lineTo(X + 7, Y); ctx.lineTo(X, Y + 9); ctx.lineTo(X - 7, Y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); });
      st.forEach(s => estacion(s, t));
      const dr = AB.map(b => ({ z: b.z + b.d, f: () => { const near = P.some(p => p.z < b.z + b.d && p.z > b.z - 2.5 && p.x > b.x - 0.5 && p.x < b.x + b.w + 0.5 && b.h > 1); boxDraw(b, near ? 0.35 : 1); } })).concat(P.map((p, i) => ({ z: p.z, f: () => avatar(p, av[i], i, t) })));
      dr.sort((a, b) => a.z - b.z).forEach(d => d.f());
      M.edif.forEach(e => label(e.n, e.x + e.w / 2, e.z + 0.2, cerradas[e.id] ? '#5b6478' : e.col, 11)); (M.aulas || []).forEach(a => label(a.n, a.x + a.w / 2, a.z + a.d / 2 + 2.8, '#2f7bff', 10)); M.abiertas.forEach(e => label(e.n, e.x + e.w / 2, e.z + e.d / 2, '#2ee86d', 11));
      st.filter(s => s.label && s.estado !== 'lock').forEach(s => { const near = P.some(p => Math.hypot(p.x - s.x, p.z - s.z) < 4); if (near) label(s.label, s.x, s.z + 1.9, '#38d6ff', 11); });
      flecha(t); minimapa();
      if (focus) { ctx.fillStyle = 'rgba(242,196,27,.12)'; ctx.fillRect(0, 0, W, H); }
    };
    let lastF = 0; const step = now => { lastF = performance.now(); raf = requestAnimationFrame(stepSafe); const dt = Math.min(0.05, (now - (step.l || now)) / 1000); step.l = now; const t = (now - t0) / 1000;
      if (!paused) {
        [[['KeyW', 'KeyS', 'KeyA', 'KeyD'], 0], [['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'], 1]].forEach(([K, i]) => { const p = P[i]; let vx = (keys[K[3]] ? 1 : 0) - (keys[K[2]] ? 1 : 0), vz = (keys[K[1]] ? 1 : 0) - (keys[K[0]] ? 1 : 0); const l = Math.hypot(vx, vz); if (l) { vx /= l; vz /= l; p.dx = vx; p.dz = vz; p.t += dt; const sp = 6.2 * dt; if (!choca(p.x + vx * sp, p.z)) p.x += vx * sp; if (!choca(p.x, p.z + vz * sp)) p.z += vz * sp; } });
        const z = zonaDe((P[0].x + P[1].x) / 2, (P[0].z + P[1].z) / 2); if (z !== zonaAct) { zonaAct = z; O.onZone && O.onZone(z); }
        const en = st.find(s => s.estado !== 'lock' && P.every(p => Math.hypot(p.x - s.x, p.z - s.z) < 1.3));
        st.forEach(s => { s.h = null; });
        (M.chips || []).forEach((c, k) => { if (chipsOk[k]) return; const p = P[c[2]]; if (p && Math.hypot(p.x - c[0], p.z - c[1]) < 0.8) { chipsOk[k] = 1; O.onChip && O.onChip(k, c[2]); } });
        (M.cofres || []).forEach(c => { if (cofresOk[c.id]) return; if (Math.hypot(P[0].x - c.a[0], P[0].z - c.a[1]) < 0.9 && Math.hypot(P[1].x - c.b[0], P[1].z - c.b[1]) < 0.9) { cofresOk[c.id] = 1; O.onCofre && O.onCofre(c); } });
        if (en) { if (!hold || hold.id !== en.id) hold = { id: en.id, t: 0 }; hold.t += dt; en.h = Math.min(1, hold.t / 0.9); if (hold.t >= 0.9) { hold = null; for (const k in keys) keys[k] = false; O.onEnter && O.onEnter(en.id); } }
        else { hold = null; const uno = st.find(s => s.estado !== 'lock' && P.some(p => Math.hypot(p.x - s.x, p.z - s.z) < 1.3)); O.onHint && O.onHint(uno ? 'falta' : ''); }
      }
      const cx = (P[0].x + P[1].x) / 2, cz = (P[0].z + P[1].z) / 2, sep = Math.max(Math.abs(P[0].x - P[1].x) * 1.15, Math.abs(P[0].z - P[1].z) * 1.4);
      const fit = Math.max(14, Math.min(34, Math.min(W, H) / (sep + 14))), tx = focus ? focus.x : cx, tz = focus ? focus.z : cz;
      S += (fit - S) * Math.min(1, dt * 3); cam.x += (tx - cam.x) * Math.min(1, dt * 4); cam.z += (tz - cam.z) * Math.min(1, dt * 4);
      draw(t); };
    const step0 = step; const stepSafe = now => { try { step0(now); } catch (e) { console.error('MUNDO', e); window.__mpErr = String(e && e.stack || e); } }; 
    raf = requestAnimationFrame(stepSafe); window.__mpDraw = () => draw(1); window.__mpTick = n => { let t = performance.now(); step.l = t; for (let i = 0; i < n; i++) { t += 33; step0(t); } cancelAnimationFrame(raf); };
    const fb = setInterval(() => { if (performance.now() - lastF > 120) { cancelAnimationFrame(raf); stepSafe(performance.now()); } }, 33);
    const API = {
      setStations(a) { st = a.map(s => Object.assign({}, s)); }, setAvatars(a) { av = a || []; }, pause(v) { paused = !!v; if (v) for (const k in keys) keys[k] = false; },
      setTarget(p) { target = p; }, setCerradas(o) { cerradas = o || {}; }, setFocus(p) { focus = p; },
      setExplora(ch, co) { chipsOk = Object.assign({}, ch || {}); cofresOk = Object.assign({}, co || {}); },
      setMouse(i) { mouseDe = i; },
      teleport(x, z) { P[0].x = x - 0.8; P[0].z = z; P[1].x = x + 0.8; P[1].z = z; for (let k = 0; k < 40 && (choca(P[0].x, P[0].z) || choca(P[1].x, P[1].z)); k++) { P[0].z += 0.5; P[1].z += 0.5; } },
      pos() { return P.map(p => ({ x: p.x, z: p.z })); }, zona() { return zonaAct; },
      destroy() { cancelAnimationFrame(raf); clearInterval(fb); ro.disconnect(); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); window.removeEventListener('blur', blur); }
    };
    window.__mpEng = API; return API;
  }
  window.MUNDO = { crear };
})();
