// ═══════════════════════════════════════════════════════════════════
//  DIBUJOS DE LA ESCENA «ENERGÍA MECÁNICA»
//  Pasados del boceto aprobado (capturas/escena-energia-mecanica/boceto.html)
//  a trazados sobre el lienzo de p5, con las mismas coordenadas: mundo de
//  880 × 500. Una sola perspectiva: de frente (alzado). Luz desde arriba a la
//  izquierda. Usa forma(), R(), E(), T() y anchoT() de js/dibujo-comun.js.
// ═══════════════════════════════════════════════════════════════════

// Colores del boceto (los objetos no cambian con el tema)
const CO = {
    ink: '#071a2b', cyan: '#00c8ff', txt: '#eef7ff', mut: '#b5d3ec', cam: '#ffd84a',
    headBg: '#0e2238', headEdge: '#9fb9cc',
    // energías: cinética verde (como la velocidad), potencial azul cielo (como la altura), térmica naranja, mecánica blanca
    Ec: '#5ee89a', Ep: '#7cc4ff', Q: '#ff9a5c', Em: '#ffffff',
    Ecp: '#178a55', Epp: '#1f6fc0', Qp: '#d0661c', Emp: '#24323f',
};
const INK = CO.ink;
const SW = 880, SH = 500;               // mundo
let KT = 1;                             // factor de letra en el mundo (en el móvil el mundo se dibuja reducido)

Object.assign(GR, {
    cielo:    ['l', [0, 0, 0, 1], [[0, '#0d2350'], [0.45, '#27468a'], [0.75, '#6c65ad'], [1, '#e79c7f']]],
    sol:      ['r', [0.5, 0.5, 0.5], [[0, 'rgba(255,217,168,.95)'], [0.35, 'rgba(255,185,138,.45)'], [1, 'rgba(255,154,122,0)']]],
    cesped:   ['l', [0, 0, 0, 1], [[0, '#3f8a57'], [0.3, '#2d6a45'], [1, '#1b4430']]],
    cinta:    ['l', [0, 0, 1, 0], [[0, '#e9b405'], [0.45, '#ffe066'], [1, '#f2c21d']]],
    carro:    ['l', [0, 0, 0, 1], [[0, '#ff6b5e'], [0.55, '#e03a32'], [1, '#a8231f']]],
    carroAz:  ['l', [0, 0, 0, 1], [[0, '#6fb1ff'], [0.55, '#3a7ee0'], [1, '#2556a8']]],
    metal:    ['l', [0, 0, 1, 0], [[0, '#7f95a8'], [0.4, '#c4d3df'], [1, '#8ea3b5']]],
    crono:    ['l', [0, 0, 0, 1], [[0, '#e9f1f8'], [1, '#9fb2c3']]],
    laton:    ['r', [0.35, 0.3, 0.75], [[0, '#fff3c0'], [0.3, '#f0c75a'], [0.75, '#b8862a'], [1, '#6e4a12']]],
    pared:    ['l', [0, 0, 0, 1], [[0, '#0f2c48'], [0.6, '#17426a'], [1, '#1d5280']]],
    mesa:     ['l', [0, 0, 0, 1], [[0, '#e2b071'], [0.35, '#c68a4a'], [1, '#8f5a2a']]],
    viga:     ['l', [0, 0, 0, 1], [[0, '#9fb3c4'], [0.5, '#6d8498'], [1, '#3f5468']]],
    vineta:   ['r', [0.5, 0.45, 0.75], [[0.6, 'rgba(2,12,24,0)'], [1, 'rgba(2,12,24,.5)']]],
    plastico: ['l', [0, 0, 0, 1], [[0, 'rgba(223,243,255,.38)'], [1, 'rgba(159,212,245,.18)']]],
});

// Atajos: rectángulo, círculo y elipse con su caja (para los degradados)
const rect_ = (x, y, w, h, r, o) => forma(R(x, y, w, h, r), Object.assign({ bb: [x, y, w, h] }, o));
const circ_ = (cx, cy, r, o) => forma(E(cx, cy, r, r), Object.assign({ bb: [cx - r, cy - r, 2 * r, 2 * r] }, o));
const elip_ = (cx, cy, rx, ry, o) => forma(E(cx, cy, rx, ry), Object.assign({ bb: [cx - rx, cy - ry, 2 * rx, 2 * ry] }, o));
const f1 = (v, d = 1) => (v < -0.5 * Math.pow(10, -d) ? '−' : '') + Math.abs(v).toFixed(d).replace('.', i18n.lang === 'en' ? '.' : ',');
const ancho = (t, fs, w = 700, sys) => anchoT(t, { fs, w, sys });
function grupo(o, fn) {
    const ctx = cx2(); ctx.save();
    if (o.x || o.y) ctx.translate(o.x || 0, o.y || 0);
    if (o.rot) ctx.rotate(o.rot);
    if (o.s || o.sx || o.sy) ctx.scale(o.sx || o.s || 1, o.sy || o.s || 1);
    if (o.op != null) ctx.globalAlpha *= o.op;
    try { fn(); } finally { ctx.restore(); }
}
const Dpts = (pts) => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');

// Capa guardada: lo que no cambia (fondo, vía, laboratorio) se pinta una vez en un lienzo aparte
const CAPAS = new Map();
function capa(nombre, x, y, w, h, clave0, pinta) {
    const pd = Math.max(1, pixelDensity() * (KT > 1 ? 0.5 : 1)), M = 8, clave = [clave0, w, h, pd].join('|');
    let c = CAPAS.get(nombre);
    if (!c || c.clave !== clave) {
        const cv = c ? c.cv : document.createElement('canvas');
        cv.width = Math.ceil((w + 2 * M) * pd); cv.height = Math.ceil((h + 2 * M) * pd);
        const ctx = cv.getContext('2d');
        ctx.setTransform(pd, 0, 0, pd, (M - x) * pd, (M - y) * pd);
        ctx.clearRect(x - M, y - M, w + 2 * M, h + 2 * M);
        const antes = CTX_FUERA; CTX_FUERA = ctx;
        try { pinta(); } finally { CTX_FUERA = antes; }
        c = { clave, cv }; CAPAS.set(nombre, c);
    }
    cx2().drawImage(c.cv, x - M, y - M, w + 2 * M, h + 2 * M);
}

// ═════════ ROTULOS, ETIQUETAS Y LECTURAS ═════════
function etiqueta(x, y, t, col, an = 'middle', fs = 16) {
    fs *= KT;
    const w = ancho(t, fs) + 20 * KT, h = letraLegible(fs) + 11 * KT;
    const x0 = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
    forma(R(x0 + 2, y - h / 2 + 3, w, h, h / 2), { f: INK, op: 0.6 });
    forma(R(x0, y - h / 2, w, h, h / 2), { f: '#0b2236', fo: 0.93, s: col, sw: 2 });
    T(x0 + w / 2, y + letraLegible(fs) * 0.36, t, { fs, w: 700, a: 'middle', c: col });
    return w;
}
function rotuloEsc(x, y, t) {
    const fs = 15 * KT, w = ancho(t, fs, 400, true) + 26 * KT, h = 30 * KT;
    forma(R(x, y, w, h, h / 2), { f: '#06182a', op: 0.72 });
    T(x + 13 * KT, y + h * 0.68, t, { fs, c: '#dcebf6', sys: true });
    return w;
}
// Lectura de un instrumento (t, v): caja de metal con pantalla oscura
function lectura(x, y, lab, val, col) {
    grupo({ x, y, s: KT > 1 ? 1.25 : 1 }, () => {
        rect_(4, 6, 156, 60, 16, { f: INK, op: 0.5 });
        rect_(0, 0, 156, 60, 16, { f: 'g:crono', s: INK, sw: 3 });
        rect_(9, 9, 138, 42, 10, { f: CO.headBg, s: CO.headEdge, sw: 2 });
        rect_(14, 12, 44, 4, 2, { f: '#fff', op: 0.12 });
        T(22, 36, lab, { fs: 17, w: 700, c: col, fija: true });
        T(137, 38, val, { fs: 23, w: 700, a: 'end', c: '#fff', fija: true });
    });
}
function flecha(x1, y1, x2, y2, col, w = 2.4, hd = 9, borde) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p = (t) => [x2 - hd * Math.cos(a + t), y2 - hd * Math.sin(a + t)];
    const ex = x2 - hd * 0.7 * Math.cos(a), ey = y2 - hd * 0.7 * Math.sin(a);
    const pu = P([x2, y2], p(0.45), p(-0.45));
    if (borde) { forma(`M${x1} ${y1}L${ex} ${ey}`, { s: INK, sw: w + 3.5, lc: 'round' }); forma(pu, { f: INK, s: INK, sw: 3.5, lj: 'round' }); }
    forma(`M${x1} ${y1}L${ex} ${ey}`, { s: col, sw: w, lc: 'round' });
    forma(pu, { f: col, s: col, sw: 1, lj: 'round' });
}
// Sello de papel del momento clave (¡EMPATE!, ¡NO LLEGA!, ¡MISMA ALTURA!)
function selloPapel(x, y, t, sub, t0) {
    const fsT = 23 * KT, fsS = 15 * KT;
    const w = Math.max(316 * KT, ancho(t, fsT) + 50 * KT, ancho(sub, fsS, 600) + 40 * KT), h = 82 * KT;
    const e = salto(t0);
    if (KT > 1) { x = (SW - w) / 2; y = 140; }        // móvil: centrado, sin salirse del mundo
    grupo({ x: x + w / 2, y: y + h / 2, rot: -5 * Math.PI / 180, s: e }, () => {
        rect_(-w / 2 + 3, -h / 2 + 4, w, h, 10, { f: INK, op: 0.35 });
        rect_(-w / 2, -h / 2, w, h, 10, { f: '#fff6d6', s: '#a5281b', sw: 3.5 });
        rect_(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10, 7, { s: '#a5281b', sw: 1.2 });
        T(0, -h / 2 + 38 * KT, t, { fs: fsT, w: 700, a: 'middle', c: '#a5281b' });
        T(0, -h / 2 + 63 * KT, sub, { fs: fsS, w: 600, a: 'middle', c: '#a5281b' });
    });
    return w;
}
function vineta() { rect_(0, 0, SW, SH, 0, { f: 'g:vineta' }); }

// ═════════ PARQUE AL ATARDECER ═════════
// Mundo de la montaña rusa: x de 0 a 60 m, h de 0 a 32 m
const K = 12.6, X0 = 96, YH0 = 462;
const cx = (x) => X0 + x * K, cy = (h) => YH0 - h * K;

function bombillas(x1, y1, x2, y2, comba, n) {
    const qx = (x1 + x2) / 2, qy = (y1 + y2) / 2 + comba;
    forma(`M${x1} ${y1}Q${qx} ${qy} ${x2} ${y2}`, { s: '#0a1a30', sw: 1.6 });
    for (let i = 1; i < n; i++) {
        const t = i / n, x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * qx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * qy + t * t * y2;
        const c = ['#ffe28a', '#ff9ad8', '#8fe3ff', '#b2ff9e'][i % 4];
        circ_(x, y + 4, 7, { f: c, op: 0.18 });
        circ_(x, y + 4, 3.2, { f: c, s: '#0a1a30', sw: 1 });
    }
}
function noria(x, y, r) {
    grupo({ op: 0.55 }, () => {
        const col = '#1a2c55';
        forma(`M${x - r * 0.55} ${YH0 + 12}L${x} ${y}L${x + r * 0.55} ${YH0 + 12}`, { s: col, sw: 7 });
        circ_(x, y, r, { s: col, sw: 5 });
        circ_(x, y, r * 0.82, { s: col, sw: 2 });
        let radios = '';
        for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; radios += `M${x} ${y}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`; }
        forma(radios, { s: col, sw: 2 });
        for (let i = 0; i < 16; i++) {
            const a = i * Math.PI / 8, px = x + r * Math.cos(a), py = y + r * Math.sin(a);
            circ_(px, py, 2.6, { f: '#ffe28a' });
            if (i % 2 === 0) rect_(px - 8, py + 3, 16, 12, 3, { f: col });
        }
        circ_(x, y, 7, { f: col });
    });
}
function arboles() {
    [[18, 30], [150, 40], [230, 26], [470, 34], [560, 44], [640, 30], [760, 38], [860, 30]].forEach(([x, r]) => {
        circ_(x, YH0 + 8 - r * 0.6, r, { f: '#183a3a' });
        circ_(x + r * 0.6, YH0 + 10 - r * 0.3, r * 0.7, { f: '#1c4440' });
    });
}
function fondoParque() {
    rect_(0, 0, SW, SH, 0, { f: 'g:cielo' });
    circ_(660, YH0 - 10, 230, { f: 'g:sol' });
    [[80, 40], [210, 22], [330, 64], [520, 30], [610, 18], [730, 52], [800, 26], [410, 14], [150, 90]].forEach(([x, y], i) => circ_(x, y, i % 3 ? 1.2 : 1.8, { f: '#fff', op: 0.8 }));
    forma('M300 90q30 -16 60 0q24 -10 44 4q-10 10 -40 8q-40 6 -64 -12z', { f: '#8f86c8', op: 0.35 });
    forma('M560 150q36 -18 74 0q28 -8 46 6q-14 12 -50 8q-46 6 -70 -14z', { f: '#c792b8', op: 0.3 });
    noria(700, 300, 132); arboles();
    rect_(0, YH0 + 8, SW, SH - YH0 - 8, 0, { f: 'g:cesped' });
    forma(`M0 ${YH0 + 8}H${SW}`, { s: '#5aa874', sw: 2 });
    forma(`M0 ${YH0 + 24}H${SW}`, { s: '#c8b48a', sw: 7, op: 0.55 });
    bombillas(-10, 30, 300, 22, 30, 9); bombillas(560, 26, 890, 36, 30, 9);
}

// ═════════ VÍA: raíl rojo, espina gris, montantes y torres de celosía ═════════
function viaPts(key, dy = 0) { const p = []; for (let i = 0; i <= 300; i++) { const x = 60 * i / 300; p.push([cx(x), cy(profileHeight(key, x)) + dy]); } return p; }
function via(key, o = {}) {
    const dy = o.dy || 0, atras = o.atras;
    const rail = atras ? '#5b8fd6' : '#e8463b', railLuz = atras ? '#a9cbff' : '#ff9a8a', esp = atras ? '#4a5f78' : '#8fa3b5';
    grupo({ op: atras ? 0.8 : 1 }, () => {
        // torres cada 3 m, de la espina al suelo, con celosía en X
        for (let x = 1.5; x < 60; x += 3) {
            const h = profileHeight(key, x); if (h < 1.2) continue;
            const X = cx(x), Y = cy(h) + dy + 12, Yb = YH0 + 10;
            rect_(X - 7, Yb - 6, 14, 8, 2, { f: '#9aa4ad', s: INK, sw: 1.5 });
            const pat = `M${X - 4} ${Y}V${Yb - 5}M${X + 4} ${Y}V${Yb - 5}`;
            forma(pat, { s: INK, sw: 4.5 }); forma(pat, { s: esp, sw: 2.4 });
            let cel = '';
            for (let yy = Y + 6; yy < Yb - 14; yy += 14) cel += `M${X - 4} ${yy}L${X + 4} ${yy + 14}M${X + 4} ${yy}L${X - 4} ${yy + 14}`;
            if (cel) forma(cel, { s: esp, sw: 1.1, op: 0.9 });
        }
        const p = viaPts(key, dy), pe = viaPts(key, dy + 9), dp = Dpts(p), de = Dpts(pe);
        forma(de, { s: INK, sw: 8, lj: 'round' }); forma(de, { s: esp, sw: 5, lj: 'round' });
        grupo({ y: -1.5 }, () => forma(de, { s: '#e6eef5', sw: 1.2, op: 0.5, lj: 'round' }));
        let mont = '';
        for (let i = 0; i <= 300; i += 6) mont += `M${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)}L${pe[i][0].toFixed(1)} ${pe[i][1].toFixed(1)}`;
        forma(mont, { s: INK, sw: 3.2 }); forma(mont, { s: '#d7dee4', sw: 1.4 });
        forma(dp, { s: INK, sw: 9, lj: 'round', lc: 'round' }); forma(dp, { s: rail, sw: 6, lj: 'round', lc: 'round' });
        grupo({ y: -1.6 }, () => forma(dp, { s: railLuz, sw: 1.6, lj: 'round' }));
        // andenes con topes amarillos en los dos extremos
        if (!atras) [[0, -1], [60, 1]].forEach(([x, sg]) => {
            const X = cx(x), Y = cy(profileHeight(key, x)), bx = X + (sg < 0 ? -30 : 4);
            rect_(bx, Y - 16, 26, 22, 4, { f: '#ffd23f', s: INK, sw: 2.2 });
            forma(`M${bx + 4} ${Y - 10}l18 10M${bx + 4} ${Y - 2}l18 10`, { s: INK, sw: 3, op: 0.75 });
        });
    });
}

// ═════════ VAGONETA (más grande que a escala) ═════════
function vagoneta(o = {}) {
    const g = o.azul ? 'g:carroAz' : 'g:carro', piel = o.azul ? '#c98d63' : '#f2c39b', pelo = o.azul ? '#2a1a12' : '#6b3a1a';
    elip_(2, 4, 34, 5, { f: INK, op: 0.25 });
    // ruedas: de rodadura encima del raíl y de sujeción debajo (la vagoneta no puede despegarse)
    [-19, 19].forEach(wx => {
        rect_(wx - 3, -9, 6, 22, 2, { f: '#4b5d6e', s: INK, sw: 1.8 });
        circ_(wx, -6, 6.5, { f: '#2b3540', s: INK, sw: 2 });
        circ_(wx, -6, 2.6, { f: '#c4d3df' });
        circ_(wx, 12, 4, { f: '#2b3540', s: INK, sw: 1.8 });
    });
    // pasajero con los brazos arriba
    const brazos = 'M-4 -40L-12 -62M6 -40L14 -61';
    forma(brazos, { s: INK, sw: 6.5, lc: 'round' }); forma(brazos, { s: piel, sw: 4, lc: 'round' });
    circ_(-12.5, -63, 3.6, { f: piel, s: INK, sw: 1.6 }); circ_(14.5, -62, 3.6, { f: piel, s: INK, sw: 1.6 });
    rect_(-8, -44, 17, 14, 5, { f: o.azul ? '#ffcf4a' : '#3ec7a0', s: INK, sw: 2 });
    circ_(1, -50, 8.5, { f: piel, s: INK, sw: 2 });
    forma('M-7.5 -52q2 -9 9 -8.5q7 0 8 7q-4 -4 -9 -3.5q-4 .5 -8 5z', { f: pelo, s: INK, sw: 1.4 });
    circ_(4.5, -50.5, 1.3, { f: INK });
    forma('M2.5 -46.2q2.4 1.8 4.6 0', { s: INK, sw: 1.3, lc: 'round' });
    // carrocería con morro redondeado hacia delante
    forma('M-32 -12V-30q0 -6 6 -6H14q16 0 20 14l1 6q1 4 -3 4H-28q-4 0 -4 0z', { f: g, s: INK, sw: 2.6, lj: 'round', bb: [-32, -36, 68, 24] });
    forma('M-30 -22H31', { s: '#ffd23f', sw: 4 });
    grupo({ y: 2.4 }, () => forma('M-30 -22H31', { s: INK, sw: 0.8, op: 0.4 }));
    forma('M-26 -32H10', { s: '#fff', sw: 2.4, lc: 'round', op: 0.55 });
    circ_(27, -24, 3.2, { f: '#fff6c8', s: INK, sw: 1.4 });
    forma('M-10 -38q11 -9 22 0', { s: '#c4d3df', sw: 3, lc: 'round' });
    forma('M-10 -38q11 -9 22 0', { s: INK, sw: 1, op: 0.5 });
}
// Vagoneta sobre la vía en x (m); sentido −1: mira hacia la izquierda
function vagonetaEn(key, x, o = {}) {
    const e = 1e-3, hp = (profileHeight(key, x + e) - profileHeight(key, x - e)) / (2 * e);
    const X = cx(x), Y = cy(profileHeight(key, x)) + (o.dy || 0) - 3;
    const izq = o.sentido < 0;
    grupo({ x: X, y: Y, op: o.op }, () => grupo({ sx: izq ? -1 : 1, sy: 1 }, () => grupo({ rot: Math.atan2(izq ? hp : -hp, 1) }, () => vagoneta(o))));
}

// Cinta métrica vertical a la izquierda. Los números cuentan desde la línea
// h = 0 (href, en m, siempre entero): si se mueve la línea, cambian los números.
function cintaAlturas(href = 0, hmax = 32) {
    const X = 34, hb = Math.min(0, href), y0 = cy(hb), y1 = cy(hmax);
    rect_(X + 12, y1 - 14, 6, y0 - y1 + 30, 0, { f: '#5b6b7a', s: INK, sw: 1.5 });
    rect_(X - 2, y1 - 8, 26, y0 - y1 + 12, 3, { f: 'g:cinta', s: INK, sw: 2.2 });
    let fino = '', grueso = '';
    for (let h = hb; h <= hmax; h++) { const y = cy(h), gr = (h - href) % 5 === 0; if (gr) grueso += `M${X - 2} ${y}h12`; else fino += `M${X - 2} ${y}h6`; }
    forma(fino, { s: INK, sw: 1 }); forma(grueso, { s: INK, sw: 1.8 });
    for (let h = hb; h <= hmax; h++) if ((h - href) % 5 === 0) T(X + 20, cy(h) + 5, f1(h - href, 0), { fs: 12, w: 700, a: 'end', c: INK, sys: true, fija: true });
}

// Línea h = 0 (nivel de referencia) con asa para arrastrarla
function nivelCero(y, x1, x2, lab, xLab, anLab = 'start') {
    forma(`M${x1} ${y}H${x2}`, { s: '#ffffff', sw: 1.4, dash: [4, 6], op: 0.6 });
    if (KT === 1) etiqueta(xLab, y + 22, lab, '#dcebf6', anLab, 14);   // en el móvil, solo la línea y el asa
    // asa: píldora con flechas arriba y abajo en el extremo derecho
    const ax = x2 - 16;
    grupo({ x: ax, y }, () => {
        rect_(-15, -13, 30, 26, 13, { f: '#0b2236', fo: 0.93, s: '#dcebf6', sw: 2 });
        forma('M0 -8l-5 5h10zM0 8l-5 -5h10z', { f: '#dcebf6' });
    });
}
// Línea discontinua horizontal con rótulo (altura que puede alcanzar, al salir…)
function techo(Y, lab, x1, x2, tenue, xLab) {
    forma(`M${x1} ${Y}H${x2}`, { s: '#fff3c4', sw: tenue ? 1.6 : 2.6, dash: tenue ? [3, 6] : [10, 6], op: tenue ? 0.45 : 0.95 });
    if (!lab) return;
    // sin tapar las lecturas (t, v) de arriba a la derecha
    const tapa = KT === 1 && x2 > 500 && Y - 18 > 36 && Y - 18 < 136;
    etiqueta(xLab != null ? xLab : tapa ? 456 : x2 - 6, Y - 18 * KT, lab, tenue ? '#cdd9e4' : '#fff3c4', 'end', 15);
}

// ═════════ LABORATORIO DEL PÉNDULO ═════════
const PX0 = 420, PY0 = 70, LPX = 360;   // punto de suspensión; el hilo mide siempre 360 px
function fondoLab() {
    rect_(0, 0, SW, SH, 0, { f: 'g:pared' });
    let lad = '';
    for (let y = 110; y < 440; y += 40) lad += `M0 ${y}H${SW}`;
    for (let y = 110, r = 0; y < 440; y += 40, r++) for (let x = (r % 2) * 40; x < SW; x += 80) lad += `M${x} ${y}V${y + 40}`;
    forma(lad, { s: '#0b2238', sw: 1.2, op: 0.55 });
    // estantería al fondo con frascos
    rect_(40, 170, 170, 8, 2, { f: '#3a6a92' });
    rect_(58, 138, 16, 32, 3, { f: '#7cc4ff', fo: 0.5, s: '#9fd4f5', sw: 1.5 });
    rect_(82, 128, 22, 42, 4, { f: '#5ee89a', fo: 0.35, s: '#9fd4f5', sw: 1.5 });
    forma('M118 170l12 -34h12l12 34z', { f: '#ff9a5c', fo: 0.35, s: '#9fd4f5', sw: 1.5 });
    rect_(166, 146, 28, 24, 3, { f: '#cfd8e2', op: 0.5 });
    // viga del techo y mordaza
    rect_(0, 18, SW, 34, 0, { f: 'g:viga', s: INK, sw: 2.5 });
    forma(`M0 26H${SW}`, { s: '#fff', sw: 1.5, op: 0.3 });
    for (let x = 30; x < SW; x += 110) circ_(x, 35, 3.5, { f: '#3f5468', s: INK, sw: 1.2 });
    rect_(PX0 - 26, 48, 52, 16, 4, { f: 'g:metal', s: INK, sw: 2.2 });
    // mesa del laboratorio con un vaso y una balanza
    rect_(0, 452, SW, 16, 0, { f: 'g:mesa', s: INK, sw: 2.5 });
    rect_(0, 468, SW, SH - 468, 0, { f: '#5a3a1c' });
    forma(`M0 474H${SW}`, { s: '#000', sw: 2, op: 0.25 });
    rect_(70, 410, 34, 42, 4, { f: 'g:plastico', s: '#d8efff', sw: 2 });
    rect_(73, 428, 28, 22, 2, { f: '#3a9be0', op: 0.7 });
    rect_(540, 420, 64, 32, 6, { f: '#2b3540', s: INK, sw: 2 });
    rect_(548, 426, 40, 14, 3, { f: '#1b3a1f' });
    T(568, 438, '0,00', { fs: 11, w: 700, a: 'middle', c: '#7dff9a', sys: true, fija: true });
}
function transportador() {
    const r = 78;
    forma(`M${PX0 - r} ${PY0}A${r} ${r} 0 0 0 ${PX0 + r} ${PY0}Z`, { f: 'g:plastico', s: '#d8efff', sw: 1.8, bb: [PX0 - r, PY0, 2 * r, r] });
    let m = '';
    for (let a = -90; a <= 90; a += 10) { const t = a * Math.PI / 180, L = a % 30 === 0 ? 14 : 7; m += `M${PX0 + r * Math.sin(t)} ${PY0 + r * Math.cos(t)}L${PX0 + (r - L) * Math.sin(t)} ${PY0 + (r - L) * Math.cos(t)}`; }
    forma(m, { s: '#d8efff', sw: 1.2 });
}
function bola(x, y, r = 22) {
    circ_(x + 3, y + 4, r, { f: INK, op: 0.45 });
    circ_(x, y, r, { f: 'g:laton', s: INK, sw: 2.6 });
    grupo({ x: x - r * 0.32, y: y - r * 0.36, rot: -30 * Math.PI / 180 }, () => elip_(0, 0, r * 0.27, r * 0.18, { f: '#fff', op: 0.7 }));
}
function clavoD(x, y) {
    circ_(x, y, 9, { f: '#3f5468', s: INK, sw: 2 });
    circ_(x, y, 4.6, { f: 'g:laton', s: INK, sw: 1.5 });
}
// Regla vertical del péndulo: h = 0 de la regla en la línea de referencia (href, en m);
// yB = y del punto más bajo, KP px por metro, hTope = altura máxima que cubre (sobre el punto más bajo)
function pasoRegla(hTope) { return hTope <= 1.2 ? 0.05 : hTope <= 3 ? 0.1 : 0.25; }
function reglaPend(X, yB, KP, hTope, href = 0) {
    const paso = pasoRegla(hTope), rot = { 0.05: 0.2, 0.1: 0.5, 0.25: 1 }[paso], hb = Math.min(0, href), n0 = Math.round(hb / paso), n1 = Math.round(hTope / paso);
    const yTop = yB - n1 * paso * KP, yBot = yB - n0 * paso * KP;
    rect_(X, yTop - 4, 30, yBot - yTop + 12, 3, { f: 'g:cinta', s: INK, sw: 2.2 });
    let fino = '', grueso = '';
    const esGrueso = (i) => Math.abs(((i * paso - href) / rot) - Math.round((i * paso - href) / rot)) < 1e-6;
    for (let i = n0; i <= n1; i++) { const y = yB - i * paso * KP; if (esGrueso(i)) grueso += `M${X} ${y}h12`; else fino += `M${X} ${y}h6`; }
    forma(fino, { s: INK, sw: 1 }); forma(grueso, { s: INK, sw: 1.8 });
    const dec = rot < 1 ? 1 : 0;
    for (let i = n0; i <= n1; i++) if (esGrueso(i)) T(X + 27, yB - i * paso * KP + 5, f1(i * paso - href, dec), { fs: 12, w: 700, a: 'end', c: INK, sys: true, fija: true });
    etiqueta(X + 15, yTop - 22, 'h (m)', '#ffd23f', 'middle', 14);
}
