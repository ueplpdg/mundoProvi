// MUNDO PROVIDENCIA · datos: cursos, paralelos, ramas, niveles, insignias y ubicación de retos en el colegio.
(function () {
  const D = {};
  D.CURSOS = [['8vo', '8vo EGB', '⚙️', 'a8'], ['9no', '9no EGB', '🤖', 'a9'], ['10mo', '10mo EGB', '📏', 'a10'], ['3BGU', '3ro BGU', '🎓', 'a3']];
  D.PAR = { '8vo': ['A', 'B', 'C', 'D'], '9no': ['A', 'B', 'C', 'D'], '10mo': ['A', 'B', 'C', 'D', 'E'], '3BGU': ['A', 'B', 'C'] };
  D.RAMAS = { mec: ['Mecánica', '⚙️', '#f2c21b'], ele: ['Electrónica', '⚡', '#38d6ff'], alg: ['Algoritmos', '🧭', '#a66bff'], med: ['Medición y diseño', '📐', '#2ee86d'], num: ['Números', '🔢', '#ff8a3d'], log: ['Lógica', '🧠', '#ff6b9a'], len: ['Lenguaje', '📚', '#5dade2'] };
  D.RAMA = { blq: 'alg', cad: 'med', eng: 'mec', fue: 'mec', pol: 'mec', pal: 'mec', lib: 'mec', mov: 'mec', mec: 'mec', cab: 'ele', pwm: 'ele', ctl: 'alg', seg: 'alg', med: 'med', esp: 'med', cal: 'med', dib: 'med', fab: 'med', num: 'num', log: 'log', abs: 'log', ver: 'len', sim: 'log' };
  // Sección del reto → lugar del colegio
  D.LUGAR = {
    '8vo': { blq: 'lab', eng: 'lab', fue: 'patio', pol: 'bar', pal: 'grader', mov: 'capilla', lib: 'rector' },
    '9no': { blq: 'lab', cab: 'lab', pwm: 'capilla', ctl: 'patio', seg: 'bar', mec: 'biblio' },
    '10mo': { cad: 'lab', med: 'rector', cal: 'lab', dib: 'biblio', fab: 'bar' },
    '3BGU': { num: 'biblio', log: 'capilla', abs: 'grader', ver: 'bar', esp: 'lab', sim: 'rector' }
  };
  D.NLUGAR = { lab: 'Laboratorio', patio: 'Patio y cancha', bar: 'Bar y comedor', grader: 'Graderío', capilla: 'Capilla', rector: 'Rectorado', biblio: 'Biblioteca', banos: 'Baños', entrada: 'Entrada', aulas: 'Pasillo de aulas' };
  D.GUIA = 3; // retos del camino guiado antes de abrir el mundo
  // Estaciones de un curso: 1 reto = 1 estación (en 3ro BGU, 1 etapa con sus 3 niveles = 1 estación)
  D.estaciones = function (curso, MAQ, MAPA) {
    const L = MAQ || [], LU = D.LUGAR[curso] || {}, out = [], usados = {};
    const grupos = [];
    L.forEach(q => { const base = curso === '3BGU' ? String(q[0]).replace(/\d+$/, '') : q[0]; let g = grupos.find(x => x.base === base); if (!g) { g = { base, ids: [], q, sec: q[4] }; grupos.push(g); } g.ids.push(q[0]); });
    grupos.forEach((g, i) => { const lug = LU[g.sec] || 'patio', pts = MAPA.puntos[lug] || MAPA.puntos.patio, k = usados[lug] || 0; usados[lug] = k + 1; const p = pts[k % pts.length], extra = Math.floor(k / pts.length);
      out.push({ id: 'E' + i, ids: g.ids, x: p[0] + extra * 1.6, z: p[1] + extra * 1.2, lugar: lug, sec: g.sec, rama: D.RAMA[g.sec] || 'log', icon: g.q[2], label: curso === '3BGU' ? String(g.q[1]).split(' · ')[0] : g.q[1] }); });
    return out;
  };
  D.nivel = xp => Math.floor(Math.sqrt((xp || 0) / 60)) + 1;
  D.xpNivel = n => 60 * (n - 1) * (n - 1);
  D.TITULOS = ['Aprendiz', 'Explorador', 'Inventor', 'Ingeniero', 'Maestro', 'Leyenda'];
  D.titulo = n => D.TITULOS[Math.min(D.TITULOS.length - 1, Math.floor((n - 1) / 3))];
  D.INSIGNIAS = [
    ['primero', '🚀', 'Primer reto', s => s.ok >= 1], ['cinco', '🔥', '5 retos', s => s.ok >= 5], ['diez', '💎', '10 retos', s => s.ok >= 10],
    ['racha3', '⚡', 'Racha de 3 sin errores', s => s.rachaMax >= 3], ['racha6', '🌩️', 'Racha de 6 sin errores', s => s.rachaMax >= 6],
    ['oro', '🥇', '3 medallas de oro', s => s.oro >= 3], ['explora', '🧭', 'Visitó 8 lugares', s => s.lugares >= 8], ['vecino', '👀', 'Visitó otra aula', s => s.otras >= 1],
    ['multi', '🌈', '3 ramas en nivel 2+', s => s.ramas2 >= 3], ['todo', '🏆', 'Completó todo el curso', s => s.todo], ['sinpista', '🧠', '5 retos sin pistas', s => s.sinp >= 5], ['dias', '📅', 'Jugó 3 días distintos', s => s.dias >= 3],
    ['prof10', '⭐', 'Nivel 10 en un reto profundo', s => s.profMax >= 10], ['prof30', '🌟', 'Nivel 30 en un reto profundo', s => s.profMax >= 30], ['prof12', '🧩', 'Jugó los 12 retos profundos', s => s.profN >= 12],
    ['semana', '📆', 'Superó el reto de la semana', s => s.semana >= 1], ['chips', '💠', 'Encontró todos los chips', s => s.chipsT > 0 && s.chips >= s.chipsT], ['cofres', '🧰', 'Abrió los 4 cofres en equipo', s => s.cofres >= 4]
  ];
  D.ACC = [['nada', '—', 1], ['gorra', '🧢', 2], ['lentes', '🤓', 3], ['audif', '🎧', 5], ['casco', '⛑️', 7], ['corona', '👑', 10]];
  D.COLORES = ['#2f7bff', '#ff6b9a', '#2ee86d', '#f2c21b', '#a66bff', '#ff8a3d', '#38d6ff', '#e74c3c'];
  D.TIENDA = [['robot', '🤖', 'Robot mascota', 30, 'pet'], ['perro', '🐶', 'Perro robot', 40, 'pet'], ['dron', '🛸', 'Dron', 50, 'pet'], ['buho', '🦉', 'Búho sabio', 60, 'pet'],
    ['estela', '✨', 'Estela de chispas', 45, 'fx'], ['aura', '🔆', 'Aura neón', 70, 'fx'], ['mago', '🎩', 'Sombrero de mago', 35, 'acc'], ['astro', '🪐', 'Casco espacial', 80, 'acc']];
  D.semana = () => Math.floor((Date.now() - Date.UTC(2026, 0, 5)) / 604800000);
  D.claveAlumno = (full, curso, par) => String(full || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z ]/g, '').replace(/\s+/g, ' ').trim() + '|' + curso + '|' + par;
  window.MUNDO_DATOS = D;
})();
