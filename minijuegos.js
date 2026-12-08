// Minijuegos del Mundo Providencia: básquet, penales y paintball cooperativo (2 jugadores, 1 teclado).
(function () {
  const NAVY = '#0a1a3a';
  window.MINIJ = { make(React) {
    const h = React.createElement, { useState, useEffect, useRef } = React;
    const D = (st, ...c) => h('div', { style: st }, ...c);
    const Btn = (t, go, o) => { o = o || {}; return h('button', { onClick: go, disabled: o.dis, style: { background: o.bg || '#f2c21b', color: o.c || NAVY, border: 'none', borderRadius: 12, padding: '10px 16px', fontWeight: 900, fontSize: 15, cursor: o.dis ? 'default' : 'pointer', opacity: o.dis ? 0.45 : 1, whiteSpace: 'nowrap' } }, t); };
    const COSTO = 3;
    function useCanvas(draw, deps) { const ref = useRef(null); useEffect(() => { const c = ref.current; if (!c) return; const ctx = c.getContext('2d'); let raf, t0 = performance.now(), last = t0; const loop = now => { const dt = Math.min(0.05, (now - last) / 1000); last = now; draw(ctx, dt, (now - t0) / 1000); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf); }, deps || []); return ref; }
    function useKeys(fn) { const f = useRef(fn); f.current = fn; useEffect(() => { const k = {}; const d = e => { if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(e.code)) e.preventDefault(); if (!k[e.code]) f.current(e.code, true); k[e.code] = 1; }, u = e => { k[e.code] = 0; f.current(e.code, false); }; window.addEventListener('keydown', d); window.addEventListener('keyup', u); return () => { window.removeEventListener('keydown', d); window.removeEventListener('keyup', u); }; }, []); }
    const cv = (ref) => h('canvas', { ref, width: 800, height: 450, style: { width: '100%', maxWidth: 900, aspectRatio: '16 / 9', display: 'block', margin: '0 auto', borderRadius: 16, background: '#0b1630' } });

    // ===== BÁSQUET =====
    function Basquet({ nA, nB, fin }) {
      const S = useRef({ turno: 0, tiro: 0, pts: [0, 0], fase: 'carga', p: 0, dir: 1, ban: [0.55, 0.72], bola: null, msg: '' });
      const tirar = q => { const s = S.current; if (s.fase !== 'carga' || q !== s.turno) return; s.fase = 'vuelo'; s.bola = { t: 0, ok: s.p >= s.ban[0] && s.p <= s.ban[1], p: s.p }; };
      useKeys((c, dn) => { if (!dn) return; if (c === 'KeyF') tirar(0); if (c === 'Enter') tirar(1); });
      const ref = useCanvas((x, dt, T) => { const s = S.current; x.clearRect(0, 0, 800, 450);
        const g = x.createLinearGradient(0, 0, 0, 450); g.addColorStop(0, '#13244a'); g.addColorStop(1, '#0b1630'); x.fillStyle = g; x.fillRect(0, 0, 800, 450); x.fillStyle = '#c47a3a'; x.fillRect(0, 380, 800, 70);
        x.fillStyle = '#fff'; x.fillRect(690, 120, 12, 260); x.fillStyle = '#eef'; x.fillRect(640, 90, 70, 50); x.strokeStyle = '#ff6b3d'; x.lineWidth = 5; x.beginPath(); x.ellipse(615, 160, 32, 8, 0, 0, 7); x.stroke();
        if (s.fase === 'carga') { s.p += s.dir * dt * (0.9 + s.tiro * 0.08); if (s.p > 1 || s.p < 0) { s.dir *= -1; s.p = Math.max(0, Math.min(1, s.p)); } }
        x.fillStyle = '#1b2b52'; x.fillRect(60, 60, 30, 300); x.fillStyle = 'rgba(46,232,109,.45)'; x.fillRect(60, 360 - s.ban[1] * 300, 30, (s.ban[1] - s.ban[0]) * 300); x.fillStyle = '#f2c21b'; x.fillRect(54, 356 - s.p * 300, 42, 8);
        const px = 170; x.fillStyle = s.turno ? '#ff6b9a' : '#2f7bff'; x.beginPath(); x.arc(px, 320, 18, 0, 7); x.fill(); x.fillRect(px - 14, 338, 28, 42);
        let bx = px + 20, by = 300;
        if (s.bola) { const b = s.bola; b.t += dt * 1.1; const k = Math.min(1, b.t), tx = b.ok ? 615 : 615 + (b.p - 0.63) * 260, ty = 160; bx = bx + (tx - bx) * k; by = by + (ty - by) * k - Math.sin(k * Math.PI) * 190;
          if (b.t >= 1 && !b.done) { b.done = 1; if (b.ok) s.pts[s.turno]++; s.msg = b.ok ? '¡CANASTA!' : 'Falló'; setTimeout(() => { s.tiro++; s.bola = null; s.p = 0; s.turno = s.tiro % 2; const c = 0.35 + Math.random() * 0.45, w = Math.max(0.08, 0.2 - s.tiro * 0.012); s.ban = [c, c + w]; s.fase = s.tiro >= 10 ? 'fin' : 'carga'; s.msg = ''; if (s.tiro >= 10) fin(s.pts); }, 700); } }
        x.fillStyle = '#ff8a3d'; x.beginPath(); x.arc(bx, by, 13, 0, 7); x.fill(); x.strokeStyle = '#7a3a12'; x.lineWidth = 2; x.stroke();
        x.fillStyle = '#fff'; x.font = '900 22px system-ui'; x.fillText(nA + ' ' + s.pts[0] + '  —  ' + s.pts[1] + ' ' + nB, 250, 40); x.font = '700 16px system-ui'; x.fillText(s.fase === 'fin' ? 'Fin del partido' : 'Tiro ' + (Math.floor(s.tiro / 2) + 1) + '/5 · lanza ' + (s.turno ? nB + ' (ENTER)' : nA + ' (F)') + ' · suelten en la zona verde', 250, 66);
        if (s.msg) { x.font = '900 40px system-ui'; x.fillStyle = s.msg === 'Falló' ? '#ff6b6b' : '#2ee86d'; x.fillText(s.msg, 330, 230); } });
      return cv(ref);
    }
    // ===== PENALES =====
    function Penales({ nA, nB, fin }) {
      const S = useRef({ r: 0, pts: [0, 0], t: 2.2, el: [1, 1], fase: 'elige', res: '', anim: 0 });
      useKeys((c, dn) => { if (!dn) return; const s = S.current; if (s.fase !== 'elige') return; const m1 = { KeyA: 0, KeyS: 1, KeyD: 2 }[c], m2 = { ArrowLeft: 0, ArrowDown: 1, ArrowRight: 2 }[c]; if (m1 != null) s.el[0] = m1; if (m2 != null) s.el[1] = m2; });
      const ref = useCanvas((x, dt) => { const s = S.current, pat = s.r % 2, por = 1 - pat; x.fillStyle = '#1e7a3e'; x.fillRect(0, 0, 800, 450); x.fillStyle = '#25914a'; for (let i = 0; i < 8; i++) if (i % 2) x.fillRect(0, i * 56, 800, 56);
        x.strokeStyle = '#fff'; x.lineWidth = 6; x.strokeRect(220, 70, 360, 150); x.lineWidth = 1; x.strokeStyle = 'rgba(255,255,255,.35)'; for (let i = 230; i < 580; i += 18) { x.beginPath(); x.moveTo(i, 70); x.lineTo(i, 220); x.stroke(); }
        if (s.fase === 'elige') { s.t -= dt; if (s.t <= 0) { s.fase = 'tiro'; s.anim = 0; s.gol = s.el[pat] !== s.el[por]; } }
        const zx = [290, 400, 510]; let bx = 400, by = 380, kx = 400;
        if (s.fase === 'tiro') { s.anim += dt * 1.6; const k = Math.min(1, s.anim); bx = 400 + (zx[s.el[pat]] - 400) * k; by = 380 + (150 - 380) * k; kx = 400 + (zx[s.el[por]] - 400) * Math.min(1, k * 1.3);
          if (s.anim >= 1 && !s.done) { s.done = 1; if (s.gol) s.pts[pat]++; s.res = s.gol ? '¡GOOOL!' : '¡ATAJADA!'; setTimeout(() => { s.r++; s.res = ''; s.done = 0; s.el = [1, 1]; s.t = 2.2; s.fase = s.r >= 10 ? 'fin' : 'elige'; if (s.r >= 10) fin(s.pts); }, 900); } }
        x.fillStyle = por ? '#ff6b9a' : '#2f7bff'; x.fillRect(kx - 30, 150, 60, 70); x.beginPath(); x.arc(kx, 138, 16, 0, 7); x.fill();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(bx, by, 14, 0, 7); x.fill(); x.strokeStyle = '#222'; x.stroke();
        x.fillStyle = '#fff'; x.font = '900 22px system-ui'; x.fillText(nA + ' ' + s.pts[0] + '  —  ' + s.pts[1] + ' ' + nB, 250, 34);
        x.font = '700 16px system-ui'; x.fillText(s.fase === 'fin' ? 'Fin de la tanda' : 'Patea ' + (pat ? nB : nA) + ' · ataja ' + (por ? nB : nA) + ' · J1: A S D  ·  J2: ← ↓ →  · elijan en secreto', 160, 262);
        if (s.fase === 'elige') { x.font = '900 46px system-ui'; x.fillStyle = '#f2c21b'; x.fillText(Math.ceil(s.t), 390, 330); }
        if (s.res) { x.font = '900 44px system-ui'; x.fillStyle = s.gol ? '#f2c21b' : '#38d6ff'; x.fillText(s.res, 300, 300); } });
      return cv(ref);
    }
    // ===== PAINTBALL COOPERATIVO =====
    const MUROS = [[150, 110, 30, 120], [330, 60, 140, 26], [330, 360, 140, 26], [620, 110, 30, 120], [150, 300, 30, 90], [620, 300, 30, 90], [380, 200, 40, 50]];
    const choca = (x, y, r) => x < r || y < r || x > 800 - r || y > 450 - r || MUROS.some(([a, b, w, hh]) => x > a - r && x < a + w + r && y > b - r && y < b + hh + r);
    function Paint({ nA, nB, fin }) {
      const S = useRef({ P: [{ x: 70, y: 200, dx: 1, dy: 0, c: '#2f7bff', cd: 0, hit: 0 }, { x: 70, y: 260, dx: 1, dy: 0, c: '#ff6b9a', cd: 0, hit: 0 }], E: [], B: [], vidas: 6, tiempo: 75, pts: 0, meta: 18, sp: 0, k: {}, fin: false, cab: 0 });
      useKeys((c, dn) => { S.current.k[c] = dn; });
      const ref = useCanvas((x, dt) => { const s = S.current; if (s.fin) return; const k = s.k;
        s.tiempo -= dt; s.sp -= dt; if (s.sp <= 0 && s.E.length < 6) { s.sp = 1.3; const lado = Math.random() < 0.5; let ex = lado ? 760 : 500 + Math.random() * 260, ey = lado ? 40 + Math.random() * 370 : (Math.random() < 0.5 ? 30 : 420); if (!choca(ex, ey, 18)) s.E.push({ x: ex, y: ey, hp: Math.random() < 0.35 ? 2 : 1, cas: 0, cd: 1 + Math.random() * 2, vx: (Math.random() - 0.5) * 60, vy: (Math.random() - 0.5) * 60 }); }
        const ctl = [[k.KeyW, k.KeyS, k.KeyA, k.KeyD, k.KeyF], [k.ArrowUp, k.ArrowDown, k.ArrowLeft, k.ArrowRight, k.Enter]];
        s.P.forEach((p, i) => { const [u, d, l, r, f] = ctl[i]; let mx = (r ? 1 : 0) - (l ? 1 : 0), my = (d ? 1 : 0) - (u ? 1 : 0); if (mx || my) { const n = Math.hypot(mx, my); p.dx = mx / n; p.dy = my / n; const nx = p.x + p.dx * 200 * dt, ny = p.y + p.dy * 200 * dt; if (!choca(nx, p.y, 14)) p.x = nx; if (!choca(p.x, ny, 14)) p.y = ny; }
          p.cd -= dt; p.hit = Math.max(0, p.hit - dt); if (f && p.cd <= 0) { p.cd = 0.22; s.B.push({ x: p.x + p.dx * 18, y: p.y + p.dy * 18, vx: p.dx * 520, vy: p.dy * 520, de: 'P', c: p.c }); } });
        s.E.forEach(e => { e.x += e.vx * dt; e.y += e.vy * dt; if (choca(e.x, e.y, 16)) { e.x -= e.vx * dt; e.y -= e.vy * dt; e.vx *= -1; e.vy *= -1; } e.cd -= dt; if (e.cd <= 0) { e.cd = 1.6 + Math.random() * 1.4; const t = s.P[Math.random() < 0.5 ? 0 : 1], a = Math.atan2(t.y - e.y, t.x - e.x); s.B.push({ x: e.x, y: e.y, vx: Math.cos(a) * 230, vy: Math.sin(a) * 230, de: 'E', c: '#f2c21b' }); } });
        s.B.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; if (choca(b.x, b.y, 3)) b.m = 1;
          if (b.de === 'P') s.E.forEach(e => { if (!b.m && Math.hypot(b.x - e.x, b.y - e.y) < 17) { b.m = 1; const cabeza = b.y < e.y - 6; e.hp -= cabeza ? 2 : 1; if (cabeza) s.cab++; if (e.hp <= 0) { e.m = 1; s.pts += cabeza ? 2 : 1; } } });
          else s.P.forEach(p => { if (!b.m && p.hit <= 0 && Math.hypot(b.x - p.x, b.y - p.y) < 15) { b.m = 1; p.hit = 1.2; s.vidas--; } }); });
        s.B = s.B.filter(b => !b.m); s.E = s.E.filter(e => !e.m);
        if (s.pts >= s.meta || s.vidas <= 0 || s.tiempo <= 0) { s.fin = true; fin([s.pts, s.pts >= s.meta ? 1 : 0, s.cab]); }
        x.fillStyle = '#16233f'; x.fillRect(0, 0, 800, 450); x.strokeStyle = 'rgba(56,214,255,.08)'; for (let i = 0; i < 800; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 450); x.stroke(); } for (let j = 0; j < 450; j += 40) { x.beginPath(); x.moveTo(0, j); x.lineTo(800, j); x.stroke(); }
        MUROS.forEach(([a, b, w, hh]) => { x.fillStyle = '#3a4f7a'; x.fillRect(a, b, w, hh); x.fillStyle = '#4d6699'; x.fillRect(a, b, w, 6); });
        s.E.forEach(e => { x.fillStyle = '#c0392b'; x.beginPath(); x.arc(e.x, e.y, 15, 0, 7); x.fill(); x.fillStyle = e.hp > 1 ? '#9aa6bd' : '#ffd36b'; x.beginPath(); x.arc(e.x, e.y - 8, 9, Math.PI, 0); x.fill(); x.fillStyle = '#fff'; x.fillRect(e.x - 6, e.y - 2, 4, 4); x.fillRect(e.x + 2, e.y - 2, 4, 4); });
        s.P.forEach((p, i) => { x.globalAlpha = p.hit > 0 && Math.floor(p.hit * 10) % 2 ? 0.35 : 1; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 14, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x + p.dx * 20, p.y + p.dy * 20); x.stroke(); x.globalAlpha = 1; x.fillStyle = '#fff'; x.font = '800 12px system-ui'; x.fillText(i ? nB : nA, p.x - 16, p.y - 20); });
        s.B.forEach(b => { x.fillStyle = b.c; x.beginPath(); x.arc(b.x, b.y, b.de === 'P' ? 4 : 5, 0, 7); x.fill(); });
        x.fillStyle = '#fff'; x.font = '900 18px system-ui'; x.fillText('🎯 ' + s.pts + '/' + s.meta + '   ❤ ' + Math.max(0, s.vidas) + '   ⏱ ' + Math.max(0, Math.ceil(s.tiempo)) + ' s   🪖 tiros a la cabeza: ' + s.cab, 16, 26); });
      return cv(ref);
    }
    // ===== TENIS (pong) =====
    function Tenis({ nA, nB, fin }) {
      const S = useRef({ y: [190, 190], b: { x: 400, y: 225, vx: 300, vy: 140 }, pts: [0, 0], k: {}, fin: false, pausa: 1 });
      useKeys((c, dn) => { S.current.k[c] = dn; });
      const ref = useCanvas((x, dt) => { const s = S.current, k = s.k; if (s.fin) return;
        const mv = (i, u, d) => { s.y[i] = Math.max(0, Math.min(450 - 80, s.y[i] + ((d ? 1 : 0) - (u ? 1 : 0)) * 360 * dt)); }; mv(0, k.KeyW, k.KeyS); mv(1, k.ArrowUp, k.ArrowDown);
        if (s.pausa > 0) s.pausa -= dt; else { const b = s.b; b.x += b.vx * dt; b.y += b.vy * dt; if (b.y < 8 || b.y > 442) { b.vy *= -1; b.y = Math.max(8, Math.min(442, b.y)); }
          [[0, 36], [1, 764]].forEach(([i, px]) => { const hit = i ? b.x > px - 8 && b.vx > 0 : b.x < px + 8 && b.vx < 0; if (hit && b.y > s.y[i] - 6 && b.y < s.y[i] + 86) { const rel = (b.y - (s.y[i] + 40)) / 40; b.vx = -b.vx * 1.06; b.vy = rel * 320; } });
          if (b.x < -10 || b.x > 810) { s.pts[b.x < 0 ? 1 : 0]++; s.b = { x: 400, y: 225, vx: (b.x < 0 ? 1 : -1) * 300, vy: (Math.random() - 0.5) * 300 }; s.pausa = 0.8; if (Math.max(...s.pts) >= 7) { s.fin = true; fin(s.pts); } } }
        x.fillStyle = '#0b1630'; x.fillRect(0, 0, 800, 450); x.strokeStyle = 'rgba(255,255,255,.25)'; x.setLineDash([10, 12]); x.beginPath(); x.moveTo(400, 0); x.lineTo(400, 450); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#2f7bff'; x.shadowColor = '#2f7bff'; x.shadowBlur = 18; x.fillRect(24, s.y[0], 12, 80); x.fillStyle = '#ff6b9a'; x.shadowColor = '#ff6b9a'; x.fillRect(764, s.y[1], 12, 80);
        x.fillStyle = '#f2c21b'; x.shadowColor = '#f2c21b'; x.beginPath(); x.arc(s.b.x, s.b.y, 9, 0, 7); x.fill(); x.shadowBlur = 0;
        x.fillStyle = '#fff'; x.font = '900 40px system-ui'; x.fillText(String(s.pts[0]), 340, 54); x.fillText(String(s.pts[1]), 440, 54); x.font = '800 14px system-ui'; x.fillText(nA, 60, 24); x.fillText(nB, 660, 24); });
      return cv(ref);
    }
    // ===== MOTOS DE LUZ =====
    function Motos({ nA, nB, fin }) {
      const G = 10, W = 80, H = 45, S = useRef({ r: 0, pts: [0, 0], fin: false });
      const ronda = () => { const s = S.current; s.m = [{ x: 15, y: 22, d: [1, 0], nd: [1, 0] }, { x: 64, y: 22, d: [-1, 0], nd: [-1, 0] }]; s.g = {}; s.acc = 0; s.msg = ''; s.esp = 1.2; };
      if (!S.current.m) ronda();
      useKeys((c, dn) => { if (!dn) return; const s = S.current, D1 = { KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] }[c], D2 = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[c];
        [[0, D1], [1, D2]].forEach(([i, d]) => { if (d && !(d[0] === -s.m[i].d[0] && d[1] === -s.m[i].d[1])) s.m[i].nd = d; }); });
      const ref = useCanvas((x, dt) => { const s = S.current; if (s.fin) return;
        if (s.esp > 0) s.esp -= dt; else if (!s.msg) { s.acc += dt; while (s.acc > 0.075 && !s.msg) { s.acc -= 0.075; s.m.forEach(m => { m.d = m.nd; s.g[m.x + ',' + m.y] = m === s.m[0] ? 1 : 2; m.x += m.d[0]; m.y += m.d[1]; });
          const muere = s.m.map(m => m.x < 0 || m.y < 0 || m.x >= W || m.y >= H || !!s.g[m.x + ',' + m.y]), mismo = s.m[0].x === s.m[1].x && s.m[0].y === s.m[1].y;
          if (muere[0] || muere[1] || mismo) { if (mismo || (muere[0] && muere[1])) s.msg = 'Choque doble'; else { const gana = muere[0] ? 1 : 0; s.pts[gana]++; s.msg = 'Punto para ' + (gana ? nB : nA); } s.r++;
            setTimeout(() => { if (s.r >= 5 || Math.max(...s.pts) >= 3) { s.fin = true; fin(s.pts); } else ronda(); }, 1200); } } }
        x.fillStyle = '#070d1a'; x.fillRect(0, 0, 800, 450); x.strokeStyle = 'rgba(56,214,255,.06)'; for (let i = 0; i <= W; i++) { x.beginPath(); x.moveTo(i * G, 0); x.lineTo(i * G, 450); x.stroke(); } for (let j = 0; j <= H; j++) { x.beginPath(); x.moveTo(0, j * G); x.lineTo(800, j * G); x.stroke(); }
        for (const k in s.g) { const [a, b] = k.split(',').map(Number); x.fillStyle = s.g[k] === 1 ? '#2f7bff' : '#ff6b9a'; x.fillRect(a * G + 1, b * G + 1, G - 2, G - 2); }
        s.m.forEach((m, i) => { x.fillStyle = '#fff'; x.shadowColor = i ? '#ff6b9a' : '#2f7bff'; x.shadowBlur = 14; x.fillRect(m.x * G, m.y * G, G, G); x.shadowBlur = 0; });
        x.fillStyle = '#fff'; x.font = '900 20px system-ui'; x.fillText(nA + ' ' + s.pts[0] + '  —  ' + s.pts[1] + ' ' + nB + '   · gana quien llegue a 3', 16, 28);
        if (s.esp > 0) { x.font = '900 46px system-ui'; x.fillStyle = '#f2c21b'; x.fillText(String(Math.ceil(s.esp)), 388, 240); } if (s.msg) { x.font = '900 34px system-ui'; x.fillStyle = '#f2c21b'; x.fillText(s.msg, 250, 240); } });
      return cv(ref);
    }
    // ===== REFLEJOS 1 vs 1 =====
    function Reflejos({ nA, nB, fin }) {
      const S = useRef({ r: 0, pts: [0, 0], est: 'esp', t: 1.5 + Math.random() * 2.5, msg: '', go: 0, fin: false });
      useKeys((c, dn) => { if (!dn) return; const s = S.current, i = c === 'KeyF' ? 0 : c === 'Enter' ? 1 : -1; if (i < 0 || s.fin || s.est === 'res') return;
        if (s.est === 'esp') { s.pts[1 - i]++; s.msg = (i ? nB : nA) + ' tocó antes: punto para ' + (i ? nA : nB); } else { s.pts[i]++; s.msg = (i ? nB : nA) + ' fue más rápido · ' + Math.round(performance.now() - s.go) + ' ms'; }
        s.est = 'res'; s.r++; setTimeout(() => { if (s.r >= 7 || Math.max(...s.pts) >= 4) { s.fin = true; fin(s.pts); } else { s.est = 'esp'; s.t = 1.5 + Math.random() * 2.5; s.msg = ''; } }, 1300); });
      const ref = useCanvas((x, dt) => { const s = S.current; if (s.est === 'esp') { s.t -= dt; if (s.t <= 0) { s.est = 'ya'; s.go = performance.now(); } }
        const c = s.est === 'ya' ? '#2ee86d' : s.est === 'res' ? '#38d6ff' : '#c0392b'; x.fillStyle = '#0b1630'; x.fillRect(0, 0, 800, 450); x.fillStyle = c; x.shadowColor = c; x.shadowBlur = 40; x.beginPath(); x.arc(400, 235, 120, 0, 7); x.fill(); x.shadowBlur = 0;
        x.fillStyle = '#fff'; x.font = '900 34px system-ui'; x.textAlign = 'center'; x.fillText(s.est === 'ya' ? '¡AHORA!' : s.est === 'esp' ? 'Esperen…' : '', 400, 247); x.font = '900 22px system-ui'; x.fillText(nA + ' ' + s.pts[0] + '  —  ' + s.pts[1] + ' ' + nB + '  · gana quien llegue a 4', 400, 40); if (s.msg) { x.font = '800 18px system-ui'; x.fillText(s.msg, 400, 410); } x.textAlign = 'start'; });
      return cv(ref);
    }
    const JUEGOS = [['basquet', '🏀', 'Básquet 1 vs 1', 'Suelten la tecla en la zona verde. 5 tiros cada uno; la zona se achica.', 'J1: F · J2: ENTER', Basquet], ['penales', '⚽', 'Penales', 'Uno patea y el otro ataja, eligiendo en secreto izquierda, centro o derecha.', 'J1: A S D · J2: ← ↓ →', Penales], ['paint', '🎨', 'Paintball en equipo', 'Juntos contra los robots: 18 puntos antes de que se acaben las vidas. Tiro a la cabeza = 2 puntos (y rompe el casco).', 'J1: WASD + F · J2: flechas + ENTER', Paint], ['tenis', '🎾', 'Tenis de mesa', 'Devuelvan la pelota: si pega en el borde de la paleta sale con más ángulo. Gana quien llegue a 7.', 'J1: W S · J2: ↑ ↓', Tenis], ['motos', '🏍', 'Motos de luz', 'Cada moto deja una estela. Encierren al rival sin chocar con nada. Gana quien llegue a 3.', 'J1: WASD · J2: flechas', Motos], ['reflejos', '⚡', 'Reflejos', 'El círculo se pone verde de repente: el primero en tocar gana. Si tocan antes, el punto es del otro.', 'J1: F · J2: ENTER', Reflejos]];
    return function Minijuegos(p) {
      const [j, setJ] = useState(null), [res, setRes] = useState(null), [k, setK] = useState(0);
      const jugar = id => { if (!p.gastar(COSTO)) return; setRes(null); setJ(id); setK(k + 1); };
      const fin = (id, r) => { let t, premio = 0; if (id === 'paint') { premio = r[1] ? 6 : Math.floor(r[0] / 4); t = r[1] ? '¡Misión cumplida en equipo! ' + r[0] + ' puntos, ' + r[2] + ' tiros a la cabeza.' : 'Se acabó: ' + r[0] + ' puntos. ¡Inténtenlo otra vez!'; } else { const g = r[0] === r[1] ? 'Empate' : 'Gana ' + (r[0] > r[1] ? p.nA : p.nB); t = g + ' · ' + r[0] + ' a ' + r[1]; premio = 1; } if (premio) p.premiar(premio); setRes(t + (premio ? ' · +' + premio + ' monedas' : '')); };
      const J = JUEGOS.find(x => x[0] === j);
      return D({ display: 'flex', flexDirection: 'column', gap: 14, color: '#fff', maxWidth: 960, margin: '0 auto', width: '100%' },
        D({ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }, D({ fontSize: 24, fontWeight: 900, flex: 1 }, J ? J[1] + ' ' + J[2] : '🎮 Minijuegos'), D({ background: '#1b2b52', borderRadius: 999, padding: '6px 14px', fontWeight: 900, color: '#f2c21b', whiteSpace: 'nowrap', flex: 'none' }, '🪙 ' + p.coins + ' monedas'), J ? Btn('← Elegir otro', () => setJ(null), { bg: '#38d6ff' }) : null, Btn('✕ Volver al colegio', p.onClose, { bg: '#fff' })),
        J ? D({ display: 'flex', flexDirection: 'column', gap: 10 }, D({ textAlign: 'center', fontWeight: 800, color: '#b9c7e6' }, J[3] + '  ·  ' + J[4]), h(J[5], { key: k, nA: p.nA, nB: p.nB, fin: r => fin(J[0], r) }), res ? D({ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }, D({ fontSize: 22, fontWeight: 900, color: '#2ee86d' }, res), Btn('Jugar otra vez (' + COSTO + ' 🪙)', () => jugar(J[0]), { dis: p.coins < COSTO })) : null)
          : D({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }, ...JUEGOS.map(([id, ic, n, d, c]) => D({ key: id, background: 'linear-gradient(160deg,#18305f,#0d1a36)', border: '1px solid #2a4278', boxShadow: '0 8px 24px rgba(0,0,0,.25)', borderRadius: 18, padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }, D({ fontSize: 44 }, ic), D({ fontSize: 20, fontWeight: 900 }, n), D({ fontSize: 14, color: '#b9c7e6', lineHeight: 1.4, flex: 1 }, d), D({ fontSize: 13, fontWeight: 900, color: '#38d6ff' }, '⌨ ' + c), Btn('Jugar · ' + COSTO + ' 🪙', () => jugar(id), { dis: p.coins < COSTO })))),
        !J ? D({ textAlign: 'center', color: '#8fa0c4', fontSize: 14 }, 'Las monedas se ganan resolviendo retos, chips y cofres. Cada partida cuesta ' + COSTO + ' monedas. Los minijuegos no cambian la nota.') : null);
    };
  } };
})();
