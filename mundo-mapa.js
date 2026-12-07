// MUNDO PROVIDENCIA · mapa del colegio basado en la distribución real del Campus 3D
// (bloque norte de 3 pisos con laboratorio y aulas, bloque oeste con bar y baños, bloque este,
//  cancha al centro, muro de piedra con graderío techado al sur e ingreso en la esquina sureste).
// Unidades en metros. x → derecha, z → abajo. Al llegar el plano de SolidWorks solo se cambian estos números.
(function () {
  const M = { W: 84, D: 63, inicio: [76, 61], borde: [72, 80] };
  // door: lado n|s|e|o, pos 0..1 a lo largo del lado, ancho en m
  M.edif = [
    { id: 'lab', n: 'LABORATORIO DE COMPUTACIÓN', x: 14, z: 2, w: 16, d: 12, h: 1.5, col: '#00b3a4', piso: '#0f2c2c', doors: [{ s: 's', p: 0.5, w: 3 }] },
    { id: 'bar', n: 'BAR Y COMEDOR', x: 2, z: 6, w: 11, d: 18, h: 1.5, col: '#e67e22', piso: '#33210f', doors: [{ s: 'e', p: 0.5, w: 3.5 }] },
    { id: 'banos', n: 'BAÑOS', x: 2, z: 27, w: 11, d: 16, h: 1.5, col: '#5dade2', piso: '#13283a', doors: [{ s: 'e', p: 0.5, w: 2.4 }] },
    { id: 'rector', n: 'RECTORADO · SECRETARÍA', x: 70, z: 19, w: 11, d: 12, h: 1.5, col: '#6b4fb3', piso: '#2a2147', doors: [{ s: 'o', p: 0.5, w: 2.6 }] },
    { id: 'biblio', n: 'BIBLIOTECA', x: 70, z: 32, w: 11, d: 13, h: 1.5, col: '#c0392b', piso: '#2e1717', doors: [{ s: 'o', p: 0.5, w: 2.6 }] },
    { id: 'capilla', n: 'CAPILLA', x: 2, z: 47, w: 12, d: 13, h: 1.8, col: '#b9893a', piso: '#3a2c17', doors: [{ s: 'e', p: 0.4, w: 3 }] },
    { id: 'entrada', n: 'ENTRADA · PORTERÍA', x: 70, z: 48, w: 12, d: 10, h: 1.6, col: '#2b4a8f', piso: '#1b2b4f', doors: [{ s: 'n', p: 0.5, w: 4 }, { s: 's', p: 0.5, w: 4 }] }
  ];
  // Aulas de cada curso (planta baja del bloque norte, puerta hacia el corredor)
  M.aulas = [
    { id: 'a8', curso: '8vo', n: 'AULA 8VO', x: 30, z: 2, w: 10, d: 12 },
    { id: 'a9', curso: '9no', n: 'AULA 9NO', x: 40, z: 2, w: 10, d: 12 },
    { id: 'a10', curso: '10mo', n: 'AULA 10MO', x: 50, z: 2, w: 10, d: 12 },
    { id: 'a3', curso: '3BGU', n: 'AULA 3RO BGU', x: 60, z: 2, w: 10, d: 12 }
  ];
  M.aulas.forEach(a => { a.doors = [{ s: 's', p: 0.5, w: 2.4 }]; a.spawn = [a.x + a.w / 2, 16]; });
  // Zonas abiertas (sin paredes)
  M.abiertas = [
    { id: 'aulas', n: 'CORREDOR', x: 13, z: 14, w: 60, d: 3.5, piso: '#2a3348' },
    { id: 'corrO', n: 'CORREDOR OESTE', x: 13, z: 17.5, w: 4, d: 27, piso: '#2a3348' },
    { id: 'patio', n: 'PATIO Y CANCHA', x: 17, z: 17.5, w: 52, d: 25.5, piso: '#3a4250', cancha: { x: 20.5, z: 19, w: 43, d: 22 } },
    { id: 'grader', n: 'GRADERÍO', x: 17, z: 44, w: 52, d: 7, piso: '#22304a', gradas: 4 }
  ];
  // Puntos de reto por lugar (se reparten automáticamente). x, z en metros.
  M.puntos = {
    lab: [[17.5, 6.5], [22, 6.5], [26.5, 6.5], [19.5, 10.8], [24.5, 10.8]],
    biblio: [[72.5, 34.5], [76.5, 34.5], [72.5, 38.5], [76.5, 38.5], [72.5, 42.5], [76.5, 42.5]],
    rector: [[73, 22], [77, 22], [73, 26.5], [77, 26.5], [75, 29.5]],
    bar: [[6, 9.5], [10, 9.5], [6, 14], [10, 14], [6, 18.5], [10, 18.5]],
    banos: [[8, 36], [8, 40]],
    patio: [[26, 24], [42, 24], [58, 24], [26, 36], [42, 36], [58, 36]],
    grader: [[22, 49], [32, 49], [42, 48], [52, 49], [62, 49]],
    capilla: [[8, 49.5], [5, 57.5], [11, 57.5], [8, 57.5]],
    entrada: [[76, 51]],
    aulas: [[18, 15.6], [35, 15.6], [45, 15.6], [55, 15.6], [65, 15.6]]
  };
  // Muebles y estructuras sólidas: [x, z, w, d, h, color]
  M.muebles = [];
  const add = (x, z, w, d, h, c) => M.muebles.push([x, z, w, d, h, c]);
  // Laboratorio: mesones con computadoras contra las paredes
  add(15, 2.3, 14, 1.1, 0.8, '#e8edf3'); add(14.3, 3.6, 1.1, 1.8, 0.8, '#e8edf3'); add(28.6, 3.6, 1.1, 1.8, 0.8, '#e8edf3');
  // Aulas: pupitres y pizarra
  M.aulas.forEach(a => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) add(a.x + 1.3 + j * 2.9, a.z + 4.2 + i * 2.3, 1.5, 0.9, 0.7, '#c9a27a'); add(a.x + 2, a.z + 0.35, 6, 0.3, 1.6, '#123'); });
  // Escalera del bloque norte (extremo este)
  add(70.4, 3, 2.6, 10.5, 1.3, '#b9c6cc');
  // Columnas del corredor techado
  for (let x = 16; x <= 70; x += 6) add(x, 17.1, 0.4, 0.4, 2.2, '#dff3fa');
  // Bar: mostrador y mesas
  add(2.3, 7, 1.4, 15, 1.1, '#b36b3a');
  // Baños: lavabos y cubículos
  add(2.3, 28, 1.2, 5, 0.9, '#f2f4f7'); for (let i = 0; i < 3; i++) add(10.6, 28 + i * 2.2, 2.2, 1.8, 1.6, '#9fb8c9');
  // Rectorado y biblioteca
  add(78.7, 21, 1.6, 3.6, 0.8, '#ddd'); for (let i = 0; i < 4; i++) add(79.6, 33 + i * 3, 1.1, 2.4, 2, '#7a4a2a');
  // Capilla: altar y bancas
  add(5, 47.4, 6, 1, 1.2, '#f2e6c9'); for (let i = 0; i < 2; i++) { add(3, 51.5 + i * 2.2, 3.6, 0.8, 0.5, '#7a4a2a'); add(9.4, 51.5 + i * 2.2, 3.6, 0.8, 0.5, '#7a4a2a'); }
  // Muro de piedra (con paso al centro hacia el graderío) y macetas
  add(17, 43, 22, 0.9, 1.1, '#77736c'); add(45, 43, 24, 0.9, 1.1, '#77736c');
  // Graderío: escalones
  for (let i = 0; i < 2; i++) { add(17, 44.4 + i * 1.1, 20, 0.6, 0.4 + i * 0.35, i % 2 ? '#3a78ad' : '#4a8cc4'); add(47, 44.4 + i * 1.1, 22, 0.6, 0.4 + i * 0.35, i % 2 ? '#3a78ad' : '#4a8cc4'); }
  // Portería: garita
  add(80.2, 49, 1.5, 2.4, 1.6, '#1f2a6b');
  // Árboles
  [[2, 2.5], [9, 2.5], [15.5, 61], [27, 61], [44, 61], [60, 61], [82, 6], [82, 14]].forEach(([x, z]) => add(x - 0.6, z - 0.6, 1.2, 1.2, 2.2, '#3f8f3a'));
  // Tableros de básquet (a los lados de la cancha) · colisionan
  M.cancha = { aros: [[22.2, 30], [61.8, 30]] };
  // Exploración cooperativa
  // Chips secretos: cada uno solo lo puede recoger su dueño (0 = J1, 1 = J2) → los dos tienen que recorrer el colegio.
  M.chips = [[28, 11.6, 0], [10, 21.5, 1], [5.5, 40, 0], [79, 29.2, 1], [74.5, 44, 0], [11.5, 50, 1], [35, 49, 0], [58, 49.5, 1], [42, 20.5, 0], [42, 39.5, 1], [67.5, 15.6, 0], [15, 31, 1]];
  // Cofres dobles: se abren solo si J1 y J2 pisan sus placas AL MISMO TIEMPO (placas lejos entre sí).
  M.cofres = [
    { id: 'c1', n: 'Cofre de la cancha', x: 42, z: 30, a: [24, 30], b: [60, 30] },
    { id: 'c2', n: 'Cofre del corredor', x: 44, z: 15.6, a: [16, 15.6], b: [72, 15.6] },
    { id: 'c3', n: 'Cofre del graderío', x: 42, z: 46.5, a: [18.5, 50.2], b: [67.5, 50.2] },
    { id: 'c4', n: 'Cofre secreto', x: 7.5, z: 25.5, a: [76, 46.5], b: [8, 61] }
  ];
  // Pedestales de los 12 retos profundos (escalera de 60 niveles)
  M.profundos = [[15, 22], [15, 28], [15, 34], [15, 40], [34, 30], [50, 30], [66, 22], [66, 40], [25, 56], [35, 56], [49, 56], [59, 56]];
  window.MUNDO_MAPA = M;
})();
