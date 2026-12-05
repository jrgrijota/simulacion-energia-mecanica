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
    Ec: '#63e77a', Ep: '#4a94ff', Q: '#ff9a5c', Em: '#ffffff',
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
    cieloLuna: ['l', [0, 0, 0, 1], [[0, '#01040c'], [0.7, '#060d1f'], [1, '#0d1830']]],
    haloTierra:['r', [0.5, 0.5, 0.5], [[0.55, 'rgba(124,196,255,.35)'], [1, 'rgba(124,196,255,0)']]],
    oceano:   ['r', [0.35, 0.3, 0.8], [[0, '#8fd0ff'], [0.5, '#2f7fd6'], [1, '#12408a']]],
    suLuna:   ['l', [0, 0, 0, 1], [[0, '#8d949c'], [0.3, '#666d76'], [1, '#3a4048']]],
    cieloMarte:['l', [0, 0, 0, 1], [[0, '#3b2a33'], [0.4, '#8a5444'], [0.78, '#c58a66'], [1, '#b9b3bb']]],
    solMarte: ['r', [0.5, 0.5, 0.5], [[0, 'rgba(214,234,255,.95)'], [0.3, 'rgba(160,200,245,.45)'], [1, 'rgba(150,190,240,0)']]],
    suMarte:  ['l', [0, 0, 0, 1], [[0, '#b5573a'], [0.3, '#8a3d28'], [1, '#5a2518']]],
    cieloJup: ['l', [0, 0, 0, 1], [[0, '#070b1c'], [0.5, '#2a2440'], [0.8, '#8a5a52'], [1, '#e0a878']]],
    solJup:   ['r', [0.5, 0.5, 0.5], [[0, 'rgba(255,236,200,.75)'], [0.25, 'rgba(255,200,150,.3)'], [1, 'rgba(255,180,130,0)']]],
    plataforma:['l', [0, 0, 0, 1], [[0, '#6b7b8a'], [0.35, '#3e4a57'], [1, '#232c36']]],
    acero:    ['l', [0, 0, 1, 0], [[0, '#8a97a3'], [0.3, '#f2f6f9'], [0.6, '#aab6c0'], [1, '#5d6a76']]],
    cereza:   ['l', [0, 0, 0, 1], [[0, '#ff5a4d'], [0.5, '#c81e24'], [1, '#7d0f16']]],
    cronoAm:  ['l', [0, 0, 0, 1], [[0, '#ffe58a'], [0.5, '#f5bd12'], [1, '#c98a00']]],
    grafito:  ['l', [0, 0, 0, 1], [[0, '#4d5c6c'], [0.5, '#2b3540'], [1, '#1a222b']]],
    lente:    ['r', [0.4, 0.35, 0.7], [[0, '#9fe7ff'], [0.5, '#2a7fb8'], [1, '#0b2a44']]],
    paredHab: ['l', [0, 0, 0, 1], [[0, '#15212d'], [0.6, '#22374a'], [1, '#2b4459']]],
    luzLab:   ['r', [0.5, 0.5, 0.5], [[0, 'rgba(120,180,230,.22)'], [1, 'rgba(120,180,230,0)']]],
    latonL:   ['l', [0, 0, 1, 0], [[0, '#b8862a'], [0.35, '#ffe9a8'], [1, '#9a6c1c']]],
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
// Cronómetro digital (t): carcasa amarilla con dos pulsadores, anilla y pantalla de cristal líquido
function cronometro(x, y, val, colgado) {
    grupo({ x, y, s: KT > 1 ? 1.25 : 1 }, () => {
        if (colgado) {      // cuelga de una alcayata por su cordón
            forma('M78 -13Q62 -30 78 -44Q94 -30 78 -13', { s: '#e8463b', sw: 2.2 });
            forma('M72 -46h12', { s: '#c4d3df', sw: 3.4, lc: 'round' }); circ_(78, -46, 2.4, { f: '#5b6b7a' });
        }
        rect_(4, 7, 156, 62, 24, { f: INK, op: 0.45 });
        rect_(32, -9, 24, 14, 4, { f: '#e8463b', s: INK, sw: 2 }); rect_(36, -6, 16, 3, 1.5, { f: '#fff', op: 0.35 });
        rect_(100, -9, 24, 14, 4, { f: '#c4d3df', s: INK, sw: 2 }); rect_(104, -6, 16, 3, 1.5, { f: '#fff', op: 0.5 });
        circ_(78, -7, 6.5, { s: INK, sw: 5.5 }); circ_(78, -7, 6.5, { s: '#c4d3df', sw: 2.6 });
        rect_(0, 0, 156, 62, 24, { f: 'g:cronoAm', s: INK, sw: 3 });
        forma('M22 6.5H74', { s: '#fff', sw: 2.6, lc: 'round', op: 0.55 });
        rect_(12, 12, 132, 38, 9, { f: '#cbd9c2', s: INK, sw: 2.2 });
        forma('M16 15.5H140', { s: INK, sw: 2.4, op: 0.16 });
        T(22, 38, 't', { fs: 16, w: 700, c: '#566a58', fija: true });
        T(136, 40, val, { fs: 23, w: 700, a: 'end', c: '#10251a', fija: true });
        circ_(26, 56, 1.6, { f: INK, op: 0.5 }); circ_(130, 56, 1.6, { f: INK, op: 0.5 });
    });
}
// Velocímetro digital (v): caja de grafito con sensor óptico y pantalla verde
function velocimetro(x, y, val, soporte) {
    grupo({ x, y, s: KT > 1 ? 1.25 : 1 }, () => {
        if (soporte) { rect_(60, -12, 36, 14, 3, { f: 'g:metal', s: INK, sw: 2 }); circ_(70, -5, 2, { f: INK }); circ_(86, -5, 2, { f: INK }); }
        rect_(4, 7, 156, 62, 14, { f: INK, op: 0.45 });
        rect_(0, 0, 156, 62, 14, { f: 'g:grafito', s: INK, sw: 3 });
        forma('M12 6.5H66', { s: '#fff', sw: 2.4, lc: 'round', op: 0.22 });
        circ_(19, 31, 10.5, { f: '#0b1620', s: '#8ea3b5', sw: 2.4 }); circ_(19, 31, 6, { f: 'g:lente' }); circ_(16.5, 28.5, 1.8, { f: '#fff', op: 0.85 });
        rect_(36, 11, 110, 40, 8, { f: '#062319', s: '#5ee89a', sw: 1.8 });
        forma('M40 14.5H142', { s: '#000', sw: 2.4, op: 0.35 });
        T(44, 38, 'v', { fs: 16, w: 700, c: '#5ee89a', fija: true });
        T(140, 39, val, { fs: 21.5, w: 700, a: 'end', c: '#8dffba', fija: true });
        circ_(19, 52, 2.2, { f: '#5ee89a' }); circ_(19, 52, 5, { f: '#5ee89a', op: 0.25 });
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
// Vector velocidad con sus componentes: v (verde, grueso) y, más finas, vx (horizontal) y vy (vertical)
// (dx, dy) en px de pantalla; vx, vy en m/s con y hacia arriba
function vectorV(ox, oy, dx, dy, vx, vy, dec = 1) {
    const cX = '#bff6d6', cY = '#bff6d6', min = 9;
    if (Math.abs(dx) > min && Math.abs(dy) > min) {
        // rectángulo de la descomposición, a trazos
        forma(`M${ox + dx} ${oy}V${oy + dy}M${ox} ${oy + dy}H${ox + dx}`, { s: '#bff6d6', sw: 1.4, dash: [3, 4], op: 0.75 });
    }
    if (Math.abs(dx) > min) flecha(ox, oy, ox + dx, oy, cX, 2.4, 9, true);
    if (Math.abs(dy) > min) flecha(ox, oy, ox, oy + dy, cY, 2.4, 9, true);
    flecha(ox, oy, ox + dx, oy + dy, CO.Ec, 4, 13, true);
    if (KT > 1) return;
    const rot = (x, y, t, a) => { T(x, y, t, { fs: 14, w: 700, a, c: '#eafff3', borde: INK, bw: 4 }); };
    if (Math.abs(dx) > 26) rot(ox + dx / 2, oy + (dy < -6 ? 19 : -9), 'vₓ = ' + f1(vx, dec), 'middle');
    if (Math.abs(dy) > 26) rot(ox + (dx > 0 ? -8 : 8), oy + dy / 2 + 5, 'vᵧ = ' + f1(vy, dec), dx > 0 ? 'end' : 'start');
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

// ═════════ LOS CUATRO LUGARES DE LA MONTAÑA RUSA ═════════
// Mundo de la montaña rusa: x de 0 a 60 m, h de 0 a 32 m
const K = 12.6, X0 = 96, YH0 = 462;
const cx = (x) => X0 + x * K, cy = (h) => YH0 - h * K;
let LUGAR_DIB = 'tierra';               // lo fija la escena antes de dibujar (traje, casco, vagoneta de Marte)

function estrellas(n, sem, yMax, op = 0.85, x0 = 0, w = SW, y0 = 0) {
    let s = sem; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = 0; i < n; i++) { const x = x0 + r() * w, y = y0 + r() * yMax, g = r(); circ_(x, y, g < 0.12 ? 1.9 : g < 0.4 ? 1.3 : 0.9, { f: g < 0.2 ? '#cfe4ff' : '#fff', op: op * (0.35 + 0.65 * r()) }); }
}
function bombillas(x1, y1, x2, y2, comba, n) {
    const qx = (x1 + x2) / 2, qy = (y1 + y2) / 2 + comba;
    forma(`M${x1} ${y1}Q${qx} ${qy} ${x2} ${y2}`, { s: '#0a1a30', sw: 1.6 });
    for (let i = 1; i < n; i++) {
        const t = i / n, x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * qx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * qy + t * t * y2;
        const c = ['#ffe28a', '#ff9ad8', '#8fe3ff', '#b2ff9e'][i % 4];
        circ_(x, y + 4, 9, { f: c, op: 0.16 });
        rect_(x - 1.6, y - 1, 3.2, 3, 1, { f: '#0a1a30' });
        circ_(x, y + 4.4, 3.4, { f: c, s: '#0a1a30', sw: 1 });
        circ_(x - 1, y + 3.4, 1, { f: '#fff', op: 0.8 });
    }
}
function suelo(g, borde, camino) {
    rect_(0, YH0 + 8, SW, SH - YH0 - 8, 0, { f: g });
    forma(`M0 ${YH0 + 8}H${SW}`, { s: borde, sw: 2 });
    if (camino) forma(`M0 ${YH0 + 24}H${SW}`, { s: camino, sw: 7, op: 0.55 });
}
function noria(x, y, r) {
    grupo({ op: 0.6 }, () => {
        const col = '#1a2c55';
        forma(`M${x - r * 0.55} ${YH0 + 12}L${x} ${y}L${x + r * 0.55} ${YH0 + 12}`, { s: col, sw: 7 });
        forma(`M${x - r * 0.3} ${YH0 - 40}H${x + r * 0.3}`, { s: col, sw: 3 });
        circ_(x, y, r, { s: col, sw: 5 });
        circ_(x, y, r * 0.82, { s: col, sw: 2 });
        circ_(x, y, r * 0.4, { s: col, sw: 1.6 });
        let radios = '';
        for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; radios += `M${x} ${y}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`; }
        forma(radios, { s: col, sw: 2 });
        for (let i = 0; i < 16; i++) {
            const a = i * Math.PI / 8, px = x + r * Math.cos(a), py = y + r * Math.sin(a);
            circ_(px, py, 2.6, { f: '#ffe28a' });
            if (i % 2 === 0) {
                forma(`M${px} ${py}v5`, { s: col, sw: 1.6 });
                rect_(px - 9, py + 5, 18, 13, 4, { f: ['#3a4f8a', '#4a3f80', '#35607f', '#553a70'][(i / 2) % 4] });
                rect_(px - 6, py + 8, 12, 4, 1, { f: '#ffe28a', op: 0.55 });
            }
        }
        circ_(x, y, 9, { f: col }); circ_(x, y, 3.5, { f: '#ffe28a', op: 0.8 });
    });
}
function arboles() {
    [[18, 30], [150, 40], [230, 26], [470, 34], [560, 44], [640, 30], [760, 38], [860, 30]].forEach(([x, r]) => {
        forma(`M${x + r * 0.2} ${YH0 + 8}v${-r * 0.7}`, { s: '#10282a', sw: 5 });
        circ_(x, YH0 + 8 - r * 0.6, r, { f: '#183a3a' });
        circ_(x + r * 0.6, YH0 + 10 - r * 0.3, r * 0.7, { f: '#1c4440' });
        circ_(x - r * 0.3, YH0 + 2 - r * 0.9, r * 0.45, { f: '#225049', op: 0.8 });
    });
}
function farola(x) {
    forma(`M${x} ${YH0 + 8}V${YH0 - 44}`, { s: '#0e1c36', sw: 3.4 });
    forma(`M${x - 7} ${YH0 - 44}H${x + 7}`, { s: '#0e1c36', sw: 3 });
    circ_(x, YH0 - 52, 20, { f: '#ffe7a0', op: 0.16 });
    circ_(x, YH0 - 52, 7, { f: '#ffe7a0', s: '#0e1c36', sw: 1.6 });
}
function carpa(x) {
    const yb = YH0 + 8;
    grupo({ op: 0.9 }, () => {
        rect_(x - 30, yb - 24, 60, 24, 0, { f: '#f3e3c8', s: '#101c36', sw: 1.6 });
        for (let i = 0; i < 3; i++) rect_(x - 30 + i * 24, yb - 24, 12, 24, 0, { f: '#c9463b' });
        rect_(x - 7, yb - 16, 14, 16, 0, { f: '#101c36', op: 0.7 });
        forma(`M${x - 36} ${yb - 24}L${x} ${yb - 58}L${x + 36} ${yb - 24}Z`, { f: '#c9463b', s: '#101c36', sw: 1.6, lj: 'round' });
        forma(`M${x - 14} ${yb - 24}L${x} ${yb - 58}L${x + 14} ${yb - 24}Z`, { f: '#f3e3c8' });
        forma(`M${x - 36} ${yb - 24}q6 7 12 0q6 7 12 0q6 7 12 0q6 7 12 0q6 7 12 0q6 7 12 0`, { f: '#f3e3c8', s: '#101c36', sw: 1.2 });
        forma(`M${x} ${yb - 58}v-14`, { s: '#101c36', sw: 1.6 });
        forma(`M${x} ${yb - 72}l14 4l-14 5z`, { f: '#ffd23f', s: '#101c36', sw: 1 });
    });
}
function fondoTierra() {
    rect_(0, 0, SW, SH, 0, { f: 'g:cielo' });
    circ_(660, YH0 - 10, 230, { f: 'g:sol' });
    estrellas(46, 23, 210, 0.8);
    forma('M300 90q30 -16 60 0q24 -10 44 4q-10 10 -40 8q-40 6 -64 -12z', { f: '#8f86c8', op: 0.35 });
    forma('M560 150q36 -18 74 0q28 -8 46 6q-14 12 -50 8q-46 6 -70 -14z', { f: '#c792b8', op: 0.3 });
    forma('M120 190q22 -10 46 0q18 -6 30 4q-10 8 -34 6q-28 4 -42 -10z', { f: '#8f86c8', op: 0.22 });
    forma(`M0 436q90 -44 200 -22q80 -32 170 -6q110 -38 220 -4q90 -28 180 0q60 -14 110 4V${YH0 + 8}H0z`, { f: '#2c3d74', op: 0.55 });
    noria(700, 300, 132); arboles(); carpa(318); farola(128); farola(520);
    suelo('g:cesped', '#5aa874', '#c8b48a');
    let valla = ''; for (let x = 6; x < SW; x += 22) valla += `M${x} ${YH0 + 15}v-9`;
    forma(valla, { s: '#e9dcc0', sw: 2, op: 0.5 }); forma(`M0 ${YH0 + 9}H${SW}`, { s: '#e9dcc0', sw: 1.4, op: 0.45 });
}
// Cúpula de un hábitat (Luna y Marte)
function cupula(x, r, tono) {
    const yb = YH0 + 8;
    forma(`M${x - r} ${yb}A${r} ${r} 0 0 1 ${x + r} ${yb}Z`, { f: tono, op: 0.9 });
    forma(`M${x - r} ${yb}A${r} ${r} 0 0 1 ${x + r} ${yb}`, { s: '#dff3ff', sw: 1.4, op: 0.55 });
    forma(`M${x} ${yb - r}V${yb}M${x - r * 0.62} ${yb - r * 0.78}Q${x - r * 0.3} ${yb - r * 0.4} ${x - r * 0.34} ${yb}M${x + r * 0.62} ${yb - r * 0.78}Q${x + r * 0.3} ${yb - r * 0.4} ${x + r * 0.34} ${yb}M${x - r * 0.93} ${yb - r * 0.36}H${x + r * 0.93}`, { s: '#dff3ff', sw: 1, op: 0.3 });
    for (let i = -1; i <= 1; i++) rect_(x + i * r * 0.42 - 4, yb - r * 0.26, 8, 7, 1.5, { f: '#ffe28a', op: 0.85 });
    rect_(x - r - 4, yb - 5, 2 * r + 8, 6, 2, { f: '#2a3140' });
}
function fondoLuna() {
    rect_(0, 0, SW, SH, 0, { f: 'g:cieloLuna' });
    estrellas(150, 7, 440, 0.95);
    // la Tierra en el cielo, en fase
    const ex = 592, ey = 212, er = 46;
    circ_(ex, ey, er + 26, { f: 'g:haloTierra' });
    recortar(E(ex, ey, er, er), () => {
        circ_(ex, ey, er, { f: 'g:oceano' });
        forma(`M${ex - 40} ${ey - 20}q14 -18 34 -12q10 8 2 20q-6 12 -20 10q-12 6 -16 -18zM${ex - 6} ${ey + 8}q16 -6 24 6q6 16 -6 28q-12 4 -16 -12q-6 -12 -2 -22zM${ex + 20} ${ey - 34}q12 -4 20 6q-4 10 -16 8z`, { f: '#5fbf7a' });
        forma(`M${ex - 50} ${ey + 2}q26 -10 50 -2q18 6 40 -6M${ex - 44} ${ey + 28}q22 -8 40 0q20 8 44 -4M${ex - 30} ${ey - 30}q20 -6 36 2`, { s: '#fff', sw: 5, lc: 'round', op: 0.75 });
        circ_(ex + 34, ey - 6, er * 1.12, { f: '#01040c', op: 0.86 });
    });
    circ_(ex, ey, er, { s: '#bfe3ff', sw: 1.2, op: 0.5 });
    // sierras y cráteres lejanos
    forma(`M0 428q50 -26 110 -12l40 -22q40 -8 70 14q60 -26 120 2l50 -18q50 -6 80 18q70 -30 140 -2q60 -22 110 4q50 -16 100 0q40 -10 60 4V${YH0 + 8}H0z`, { f: '#2b313b' });
    forma(`M0 446q80 -22 170 -8q90 -20 180 0q100 -22 200 -2q90 -18 170 2q90 -16 160 0V${YH0 + 8}H0z`, { f: '#3d444f' });
    forma('M0 428q50 -26 110 -12l40 -22q40 -8 70 14', { s: '#9aa3ad', sw: 1.4, op: 0.5 });
    cupula(640, 44, '#31506e'); cupula(742, 30, '#2c4864');
    rect_(676, YH0 - 6, 44, 12, 4, { f: '#2a3140' });
    // módulo de alunizaje a lo lejos (sin marcas)
    grupo({ x: 500, y: YH0 + 8, op: 0.95 }, () => {
        forma('M-22 0l10 -20M22 0l-10 -20M-26 0h10M16 0h10', { s: '#aab3bd', sw: 2.4, lc: 'round' });
        rect_(-15, -30, 30, 13, 2, { f: '#c9a23a', s: '#1a1f28', sw: 1.4 });
        forma('M-11 -30l4 -16h14l4 16z', { f: '#b9c2cc', s: '#1a1f28', sw: 1.4 });
        rect_(-3, -42, 6, 6, 1, { f: '#17202c' });
        forma('M10 -46l8 -12', { s: '#aab3bd', sw: 1.4 }); circ_(19, -60, 5, { s: '#aab3bd', sw: 1.4 });
    });
    suelo('g:suLuna', '#c2c8cf', null);
    [[70, 8, 26], [220, 16, 34], [392, 10, 22], [566, 18, 40], [812, 12, 30]].forEach(([x, dy, rx]) => {
        elip_(x, YH0 + 12 + dy, rx, rx * 0.2, { f: '#2c323b', op: 0.75 });
        forma(`M${x - rx} ${YH0 + 12 + dy}A${rx} ${rx * 0.2} 0 0 1 ${x + rx} ${YH0 + 12 + dy}`, { s: '#d4d9de', sw: 1.2, op: 0.6 });
    });
    [[150, 18], [310, 26], [470, 16], [690, 24]].forEach(([x, dy]) => forma(`M${x} ${YH0 + 10 + dy}q4 -8 10 -5q6 -1 6 5z`, { f: '#737b85', s: '#1a1f28', sw: 1 }));
}
function fondoMarte() {
    rect_(0, 0, SW, SH, 0, { f: 'g:cieloMarte' });
    estrellas(26, 41, 150, 0.45);
    circ_(372, 426, 130, { f: 'g:solMarte' }); circ_(372, 426, 7, { f: '#f4fbff' });
    circ_(120, 70, 3, { f: '#e8d9c8', op: 0.9 }); circ_(770, 96, 1.8, { f: '#e8d9c8', op: 0.8 });   // Fobos y Deimos
    // mesetas, volcán lejano y dunas
    forma(`M430 ${YH0 + 8}q110 -120 190 -122h30q90 4 230 122z`, { f: '#7c4638', op: 0.5 });
    forma(`M0 448l34 -34h80l22 20h66l28 -36h96l34 38h84l20 -20h70l36 28h92l26 -24h82l46 30h64V${YH0 + 8}H0z`, { f: '#6e3528' });
    forma('M0 448l34 -34h80l22 20h66l28 -36h96l34 38', { s: '#d98a62', sw: 1.2, op: 0.45 });
    forma(`M0 458q110 -22 230 -6q120 -20 250 -2q120 -18 220 0q100 -14 180 2V${YH0 + 8}H0z`, { f: '#8a4330' });
    // base: cúpulas, torre de lanzamiento y cohete de acero (un guiño, sin marcas)
    cupula(566, 34, '#6a4a48'); cupula(622, 22, '#5e4242');
    const tx = 676, yb = YH0 + 8;
    let cel = `M${tx - 7} ${yb}V${yb - 214}M${tx + 7} ${yb}V${yb - 214}`;
    for (let y = yb - 14; y > yb - 210; y -= 14) cel += `M${tx - 7} ${y}L${tx + 7} ${y - 14}M${tx + 7} ${y}L${tx - 7} ${y - 14}`;
    forma(cel, { s: '#3b1f1c', sw: 1.6 });
    forma(`M${tx + 7} ${yb - 150}h26M${tx + 7} ${yb - 138}h26`, { s: '#3b1f1c', sw: 3.4, lc: 'round' });
    forma(`M${tx} ${yb - 214}v-16`, { s: '#3b1f1c', sw: 1.4 }); circ_(tx, yb - 231, 2, { f: '#ff6b5e' });
    const rx = 720;
    rect_(rx - 22, yb - 12, 44, 12, 2, { f: '#3b1f1c' });
    forma(`M${rx - 13} ${yb - 12}V${yb - 150}q0 -34 13 -50q13 16 13 50V${yb - 12}z`, { f: 'g:acero', s: '#2a1614', sw: 1.6, bb: [rx - 13, yb - 200, 26, 190] });
    forma(`M${rx + 3} ${yb - 12}V${yb - 196}q10 16 10 46V${yb - 12}z`, { f: '#1a1f28', op: 0.5 });
    forma(`M${rx - 13} ${yb - 12}l-9 0v-26l9 -16zM${rx + 13} ${yb - 12}l9 0v-26l-9 -16zM${rx - 12} ${yb - 160}l-7 14v-24zM${rx + 12} ${yb - 160}l7 14v-24z`, { f: '#aeb9c4', s: '#2a1614', sw: 1.4, lj: 'round' });
    forma(`M${rx - 13} ${yb - 60}h26M${rx - 13} ${yb - 104}h26M${rx - 13} ${yb - 140}h26`, { s: '#2a1614', sw: 0.9, op: 0.5 });
    circ_(rx - 4, yb - 168, 2, { f: '#17202c' }); circ_(rx + 3, yb - 168, 2, { f: '#17202c' });
    forma(`M${rx - 8} ${yb - 150}V${yb - 20}`, { s: '#fff', sw: 2.2, op: 0.5 });
    // rover
    grupo({ x: 800, y: yb + 2, op: 0.95 }, () => {
        rect_(-14, -15, 28, 8, 2, { f: '#d8dde2', s: '#2a1614', sw: 1.2 });
        forma('M4 -15v-12M4 -27h7', { s: '#d8dde2', sw: 1.8 }); rect_(9, -31, 7, 6, 1, { f: '#2a1614' });
        [-12, 0, 12].forEach(wx => circ_(wx, -3, 4, { f: '#2b2020', s: '#8a6a5a', sw: 1.2 }));
    });
    suelo('g:suMarte', '#e09a6e', null);
    [[60, 14], [200, 24], [350, 14], [540, 22], [640, 12], [830, 20]].forEach(([x, dy], i) => forma(`M${x} ${YH0 + 10 + dy}q${4 + i % 3} -9 12 -6q7 0 7 6z`, { f: '#7a3626', s: '#3b1f1c', sw: 1 }));
    forma(`M0 ${YH0 + 22}q60 -5 120 0q70 5 140 0q80 -5 160 0q70 5 150 0q80 -5 160 0q80 4 150 0`, { s: '#d98a62', sw: 1.2, op: 0.35 });
}
// Las cuatro lunas grandes: Ío (amarilla), Europa (blanca), Ganimedes (parda) y Calisto (oscura), en fase
function lunasJ(xs) {
    const L = [['#f0df8a', '#c9a23a', 15], ['#eef3f6', '#b9c7d2', 10], ['#c9b8a0', '#8a7a66', 19], ['#8d8478', '#5a544c', 13]];
    xs.forEach(([x, y, k = 1], i) => {
        const [c, c2, r0] = L[i], r = r0 * k;
        circ_(x, y, r + 9 * k, { f: c, op: 0.1 });
        recortar(E(x, y, r, r), () => {
            circ_(x, y, r, { f: c });
            [[-0.3, 0.2, 0.25], [0.35, -0.3, 0.18], [0.1, 0.5, 0.14], [-0.45, -0.35, 0.12], [-0.1, -0.1, 0.09]].forEach(([dx, dy, rr]) => circ_(x + r * dx, y + r * dy, r * rr, { f: c2, op: 0.7 }));
            if (i === 1) forma(`M${x - r} ${y - r * 0.2}q${r} ${r * 0.5} ${2 * r} ${-r * 0.1}M${x - r * 0.6} ${y + r * 0.8}q${r * 0.5} ${-r} ${r * 1.4} ${-r * 1.2}`, { s: '#b9856a', sw: 0.9, op: 0.7 });   // grietas de Europa
            circ_(x + r * 0.55, y + r * 0.1, r * 1.05, { f: '#050a18', op: 0.55 });
        });
    });
}
// Banco de nubes: cúmulos con el borde iluminado por el Sol bajo
function nubeJ(x, y, s, c, luz) {
    const d = `M${x - 60 * s} ${y}q${-4 * s} ${-22 * s} ${22 * s} ${-22 * s}q${8 * s} ${-22 * s} ${34 * s} ${-12 * s}q${16 * s} ${-18 * s} ${36 * s} ${2 * s}q${26 * s} ${-4 * s} ${28 * s} ${32 * s}`;
    forma(d + 'z', { f: c });
    if (luz) forma(d, { s: luz, sw: 1.6, op: 0.55, lj: 'round' });
}
// Júpiter no tiene suelo: la «superficie» son las cimas de las nubes, al atardecer, con sus lunas en el cielo
function fondoJupiter() {
    rect_(0, 0, SW, SH, 0, { f: 'g:cieloJup' }); estrellas(110, 31, 250, 0.9);
    circ_(96, 392, 190, { f: 'g:solJup' }); circ_(96, 392, 5, { f: '#fff6e0' });      // el Sol, pequeño y lejano
    lunasJ([[300, 104, 1.45], [506, 214, 1.2], [650, 196, 1.75], [744, 262, 1.15]]);
    // torres de nubes lejanas y tres bancos, del más oscuro al más claro
    forma('M0 372q30 -40 80 -34q20 -44 70 -30q30 -10 44 20q40 -6 50 44zM610 376q16 -50 70 -42q26 -40 74 -18q40 -14 56 26q40 0 70 34z', { f: '#5e3a3c' });
    [[60, 384, 1.5, '#7a4c40'], [300, 376, 1.8, '#855442'], [560, 388, 1.6, '#7a4c40'], [800, 376, 1.7, '#855442']].forEach(a => nubeJ(...a, '#e0a878'));
    rect_(0, 382, SW, 100, 0, { f: '#7a4c40' });
    [[150, 424, 1.7, '#b9805a'], [430, 418, 1.9, '#c08a60'], [700, 428, 1.8, '#b9805a'], [-10, 434, 1.2, '#c08a60'], [900, 430, 1.3, '#c08a60']].forEach(a => nubeJ(...a, '#f3d2a2'));
    rect_(0, 422, SW, 60, 0, { f: '#b9805a' });
    forma('M0 440q110 -10 220 0t220 0t220 0t220 0', { s: '#f3d2a2', sw: 1.2, op: 0.25 });
    [[80, 468, 1.5, '#e9cfa4'], [330, 464, 1.7, '#f0dcb4'], [600, 470, 1.6, '#e9cfa4'], [840, 464, 1.4, '#f0dcb4']].forEach(a => nubeJ(...a, '#fff6e0'));
    rect_(0, 464, SW, 20, 0, { f: '#e9cfa4' });
    // plataforma flotante: cubierta de rejilla con franja de aviso y luces
    const yb = YH0 + 8;
    rect_(0, yb, SW, SH - yb, 0, { f: 'g:plataforma' });
    let rej = ''; for (let x = 0; x < SW; x += 16) rej += `M${x} ${yb + 10}l10 ${SH - yb - 10}`;
    forma(rej, { s: '#0f151c', sw: 1.2, op: 0.5 });
    rect_(0, yb, SW, 8, 0, { f: '#ffd23f' });
    recortar(R(0, yb, SW, 8, 0), () => { let d = ''; for (let x = -10; x < SW; x += 22) d += `M${x} ${yb + 9}l10 -10`; forma(d, { s: INK, sw: 5 }); });
    forma(`M0 ${yb}H${SW}M0 ${yb + 8}H${SW}`, { s: INK, sw: 1.6 });
    let bar = `M0 ${yb - 16}H${SW}`; for (let x = 20; x < SW; x += 60) bar += `M${x} ${yb}v-16`;
    forma(bar, { s: '#c4d3df', sw: 2, op: 0.45 });
    for (let x = 50; x < SW; x += 120) { circ_(x, yb + 18, 7, { f: '#8fe3ff', op: 0.2 }); circ_(x, yb + 18, 2.6, { f: '#8fe3ff' }); }
}
function fondoParque(lugar) {
    ({ tierra: fondoTierra, luna: fondoLuna, marte: fondoMarte, jupiter: fondoJupiter }[lugar] || fondoTierra)();
    if (lugar !== 'jupiter') { bombillas(-10, 30, 300, 22, 30, 9); bombillas(560, 26, 890, 36, 30, 9); }   // en Júpiter, sin guirnaldas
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
// En la Tierra, una vagoneta de feria; fuera, el pasajero lleva traje y casco;
// en Marte, un descapotable rojo con astronauta al volante (un guiño, sin marcas).
function bogies() {
    // ruedas: de rodadura encima del raíl y de sujeción debajo (la vagoneta no puede despegarse)
    [-19, 19].forEach(wx => {
        rect_(wx - 3, -9, 6, 22, 2, { f: '#4b5d6e', s: INK, sw: 1.8 });
        circ_(wx, -6, 6.5, { f: '#2b3540', s: INK, sw: 2 });
        circ_(wx, -6, 2.6, { f: '#c4d3df' });
        circ_(wx, 12, 4, { f: '#2b3540', s: INK, sw: 1.8 });
    });
}
function cascoD(x, y) {
    circ_(x, y, 12.5, { f: '#dff3ff', fo: 0.22, s: '#f2f9ff', sw: 2 });
    forma(`M${x - 8} ${y - 6}q4 -6 10 -6`, { s: '#fff', sw: 2, lc: 'round', op: 0.8 });
    rect_(x - 8, y + 9, 16, 5, 2, { f: '#c4d3df', s: INK, sw: 1.4 });
}
function vagoneta(o = {}) {
    const fuera = LUGAR_DIB !== 'tierra';
    if (LUGAR_DIB === 'marte') return descapotable(o);
    const g = o.azul ? 'g:carroAz' : 'g:carro', piel = o.azul ? '#c98d63' : '#f2c39b', pelo = o.azul ? '#2a1a12' : '#6b3a1a';
    const traje = fuera ? '#f2f5f8' : o.azul ? '#ffcf4a' : '#3ec7a0', manga = fuera ? '#f2f5f8' : piel;
    elip_(2, 4, 34, 5, { f: INK, op: 0.25 });
    bogies();
    // pasajero con los brazos arriba
    const brazos = 'M-4 -40L-12 -62M6 -40L14 -61';
    forma(brazos, { s: INK, sw: 6.5, lc: 'round' }); forma(brazos, { s: manga, sw: 4, lc: 'round' });
    circ_(-12.5, -63, 3.6, { f: manga, s: INK, sw: 1.6 }); circ_(14.5, -62, 3.6, { f: manga, s: INK, sw: 1.6 });
    rect_(-8, -44, 17, 14, 5, { f: traje, s: INK, sw: 2 });
    circ_(1, -50, 8.5, { f: piel, s: INK, sw: 2 });
    forma('M-7.5 -52q2 -9 9 -8.5q7 0 8 7q-4 -4 -9 -3.5q-4 .5 -8 5z', { f: pelo, s: INK, sw: 1.4 });
    circ_(4.5, -50.5, 1.3, { f: INK });
    forma('M2.5 -46.2q2.4 1.8 4.6 0', { s: INK, sw: 1.3, lc: 'round' });
    if (fuera) cascoD(1, -50);
    // carrocería con morro redondeado hacia delante
    forma('M-32 -12V-30q0 -6 6 -6H14q16 0 20 14l1 6q1 4 -3 4H-28q-4 0 -4 0z', { f: g, s: INK, sw: 2.6, lj: 'round', bb: [-32, -36, 68, 24] });
    forma('M-30 -22H31', { s: '#ffd23f', sw: 4 });
    grupo({ y: 2.4 }, () => forma('M-30 -22H31', { s: INK, sw: 0.8, op: 0.4 }));
    forma('M-26 -32H10', { s: '#fff', sw: 2.4, lc: 'round', op: 0.55 });
    circ_(27, -24, 3.2, { f: '#fff6c8', s: INK, sw: 1.4 });
    forma('M-10 -38q11 -9 22 0', { s: '#c4d3df', sw: 3, lc: 'round' });
    forma('M-10 -38q11 -9 22 0', { s: INK, sw: 1, op: 0.5 });
}
function descapotable(o = {}) {
    const g = o.azul ? 'g:carroAz' : 'g:cereza';
    elip_(2, 4, 38, 5, { f: INK, op: 0.25 });
    bogies();
    // astronauta: traje blanco, casco, una mano en el volante y el codo apoyado en la puerta
    rect_(-10, -42, 16, 18, 5, { f: '#f2f5f8', s: INK, sw: 2 });
    circ_(-1, -49, 8, { f: '#27323f', s: INK, sw: 2 });
    forma('M-5 -52q5 -4 10 0', { s: '#8fe3ff', sw: 2, lc: 'round', op: 0.8 });
    cascoD(-1, -49);
    const brazo = 'M2 -37L12 -31';
    forma(brazo, { s: INK, sw: 6.5, lc: 'round' }); forma(brazo, { s: '#f2f5f8', sw: 4, lc: 'round' });
    forma('M12 -36l3 9', { s: INK, sw: 3.4, lc: 'round' });                      // volante
    // parabrisas
    forma('M19 -26L12 -41', { s: INK, sw: 4.6, lc: 'round' }); forma('M19 -26L12 -41', { s: '#bfe3ff', sw: 2.4, lc: 'round' });
    // carrocería baja y alargada
    const d = 'M-37 -12l-1 -9q0 -6 7 -7l14 -1l3 4H13l6 -2q13 1 20 7q4 3 3 8z';
    forma(d, { f: g, s: INK, sw: 2.6, lj: 'round', bb: [-38, -29, 81, 17] });
    forma('M-30 -24q20 -2 36 0M22 -23q8 0 14 4', { s: '#fff', sw: 2, lc: 'round', op: 0.5 });
    forma('M-13 -25V-13M11 -25q2 6 0 12', { s: INK, sw: 1.2, op: 0.55 });         // puerta
    const codo = 'M-8 -36L-4 -26';
    forma(codo, { s: INK, sw: 6.5, lc: 'round' }); forma(codo, { s: '#f2f5f8', sw: 4, lc: 'round' });
    rect_(35, -20, 6, 4, 2, { f: '#fff6c8', s: INK, sw: 1.2 });                   // faro
    rect_(-39, -21, 4, 5, 1.5, { f: '#ff9a8a', s: INK, sw: 1.2 });                // piloto trasero
    // ruedas del coche (va montado sobre el carro de la vía)
    [-23, 25].forEach(wx => {
        forma(`M${wx - 10} -12a10 10 0 0 1 20 0z`, { f: '#0e141b', s: INK, sw: 1.6 });
        circ_(wx, -11, 7, { f: '#1e2731', s: INK, sw: 1.8 }); circ_(wx, -11, 3, { f: '#c4d3df' });
    });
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
// En la Tierra, un laboratorio de instituto al atardecer; fuera, el módulo-laboratorio de una base.
const PX0 = 420, PY0 = 70, LPX = 360;   // punto de suspensión; el hilo mide siempre 360 px
// Lo que se ve por la ventana (recortado por quien llama)
function vistaLugar(lugar, x, y, w, h) {
    const yh = y + h * 0.74;
    if (lugar === 'luna') {
        rect_(x, y, w, h, 0, { f: 'g:cieloLuna' }); estrellas(34, 9, h * 0.7, 0.95, x, w, y);
        const ex = x + w * 0.66, ey = y + h * 0.3, er = 15;
        circ_(ex, ey, er + 9, { f: 'g:haloTierra' });
        recortar(E(ex, ey, er, er), () => { circ_(ex, ey, er, { f: 'g:oceano' }); forma(`M${ex - 11} ${ey - 4}q5 -6 11 -3q2 5 -3 8zM${ex - 2} ${ey + 3}q6 -1 7 5q-2 6 -6 4z`, { f: '#5fbf7a' }); forma(`M${ex - 14} ${ey + 1}q8 -3 15 0`, { s: '#fff', sw: 2, op: 0.7 }); circ_(ex + 10, ey - 2, er * 1.1, { f: '#01040c', op: 0.86 }); });
        forma(`M${x} ${yh - 8}q${w * 0.2} -14 ${w * 0.4} -4q${w * 0.3} -16 ${w * 0.6} 2V${y + h}H${x}z`, { f: '#2b313b' });
        rect_(x, yh, w, y + h - yh, 0, { f: 'g:suLuna' });
        elip_(x + w * 0.3, yh + 12, 20, 4, { f: '#2c323b', op: 0.7 }); elip_(x + w * 0.78, yh + 22, 26, 5, { f: '#2c323b', op: 0.7 });
    } else if (lugar === 'marte') {
        rect_(x, y, w, h, 0, { f: 'g:cieloMarte' });
        circ_(x + w * 0.24, yh - 6, 44, { f: 'g:solMarte' }); circ_(x + w * 0.24, yh - 6, 4, { f: '#f4fbff' });
        forma(`M${x} ${yh - 4}l${w * 0.08} -14h${w * 0.2}l${w * 0.07} 10h${w * 0.2}l${w * 0.08} -16h${w * 0.2}l${w * 0.17} 20V${y + h}H${x}z`, { f: '#6e3528' });
        const rx = x + w * 0.72;       // el cohete de la base, a lo lejos
        forma(`M${rx - 4} ${yh}V${yh - 40}q0 -10 4 -15q4 5 4 15V${yh}z`, { f: 'g:acero', s: '#2a1614', sw: 1, bb: [rx - 4, yh - 55, 8, 55] });
        forma(`M${rx - 4} ${yh}h-3v-8l3 -5zM${rx + 4} ${yh}h3v-8l-3 -5z`, { f: '#aeb9c4', s: '#2a1614', sw: 0.8 });
        forma(`M${rx - 16} ${yh}v-60M${rx - 11} ${yh}v-60M${rx - 11} ${yh - 40}h7`, { s: '#3b1f1c', sw: 1.3 });
        rect_(x, yh, w, y + h - yh, 0, { f: 'g:suMarte' });
    } else if (lugar === 'jupiter') {
        ['#6f4a3a', '#c59a6c', '#e3c79c', '#a8643f', '#d9b88a', '#b97a50', '#8a5238'].forEach((c, i) => rect_(x, y + i * h / 7, w, h / 7 + 1, 0, { f: c }));
        for (let i = 1; i < 7; i++) forma(`M${x} ${y + i * h / 7}q${w / 8} ${i % 2 ? 5 : -5} ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0`, { s: '#fff', sw: 1, op: 0.2 });
        elip_(x + w * 0.6, y + h * 0.55, w * 0.22, h * 0.13, { f: '#a94a34' }); elip_(x + w * 0.6, y + h * 0.55, w * 0.13, h * 0.07, { f: '#d5825a' });
        rect_(x, y, w, h, 0, { f: '#0d1b3a', op: 0.3 });
    } else {
        rect_(x, y, w, h, 0, { f: 'g:cielo' });
        circ_(x + w * 0.7, y + h, h * 0.8, { f: 'g:sol' }); estrellas(14, 3, h * 0.4, 0.8, x, w, y);
        const nx = x + w * 0.7, ny = yh - 26, nr = 24;                 // la noria del parque, a lo lejos
        circ_(nx, ny, nr, { s: '#1a2c55', sw: 2 }); let rd = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; rd += `M${nx} ${ny}L${nx + nr * Math.cos(a)} ${ny + nr * Math.sin(a)}`; }
        forma(rd, { s: '#1a2c55', sw: 1 }); forma(`M${nx - 12} ${yh + 6}L${nx} ${ny}L${nx + 12} ${yh + 6}`, { s: '#1a2c55', sw: 2.4 });
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circ_(nx + nr * Math.cos(a), ny + nr * Math.sin(a), 1.4, { f: '#ffe28a' }); }
        [[0.1, 20], [0.3, 15], [0.46, 22], [0.95, 18]].forEach(([fx, r]) => circ_(x + w * fx, yh + 8 - r * 0.4, r, { f: '#183a3a' }));
        rect_(x, yh + 6, w, y + h - yh, 0, { f: '#1b4430' });
    }
}
// Cartel de viaje «Welcome to Jupiter» (en el módulo de Júpiter no hay ventana)
function cartelJupiter() {
    const x = 540, y = 96, w = 146, h = 196;
    rect_(x + 4, y + 5, w, h, 4, { f: INK, op: 0.45 });
    rect_(x, y, w, h, 4, { f: '#f1e4c6', s: INK, sw: 2.4 });
    recortar(R(x + 8, y + 8, w - 16, h - 16, 2), () => {
        rect_(x + 8, y + 8, w - 16, h - 16, 0, { f: '#14234a' });
        estrellas(26, 12, 90, 0.9, x + 8, w - 16, y + 8);
        // el planeta, con sus bandas, asomando por abajo
        const px = x + w / 2, py = y + 150, pr = 74;
        recortar(E(px, py, pr, pr), () => {
            ['#c59a6c', '#e3c79c', '#b97a50', '#efe0bd', '#c9895c', '#e3c79c', '#a8643f'].forEach((c, i) => rect_(px - pr, py - pr + i * 17, 2 * pr, 18, 0, { f: c }));
            for (let i = 1; i < 7; i++) forma(`M${px - pr} ${py - pr + i * 17}q18 ${i % 2 ? 4 : -4} 37 0t37 0t37 0t37 0`, { s: '#fff', sw: 1, op: 0.3 });
            circ_(px + 40, py - 30, pr * 1.1, { f: '#14234a', op: 0.3 });
        });
        circ_(px, py, pr, { s: '#f1e4c6', sw: 1.4, op: 0.6 });
        circ_(x + 34, y + 62, 4, { f: '#f0e2a0' }); circ_(x + 112, y + 74, 2.6, { f: '#e6edf2' });
        // cohete pequeño con su estela
        forma(`M${x + 30} ${y + 112}q30 -34 76 -42`, { s: '#f1e4c6', sw: 1.4, dash: [2, 4], op: 0.8 });
        grupo({ x: x + 110, y: y + 69, rot: 1.25 }, () => { forma('M0 -9q5 5 5 12h-10q0 -7 5 -12z', { f: '#f1e4c6' }); forma('M-5 3l-4 5h4zM5 3l4 5h-4z', { f: '#e8463b' }); });
    });
    T(x + w / 2, y + 30, 'WELCOME TO', { fs: 12, w: 700, a: 'middle', c: '#f1e4c6', fija: true });
    T(x + w / 2, y + 52, 'JUPITER', { fs: 24, w: 700, a: 'middle', c: '#ffd23f', fija: true });
    [[10, 10], [w - 10, 10], [10, h - 10], [w - 10, h - 10]].forEach(([dx, dy]) => circ_(x + dx, y + dy, 2.4, { f: '#c4d3df', s: INK, sw: 1 }));
}
function ventanaLab(lugar) {
    if (lugar === 'tierra') {
        const x = 524, y = 112, w = 172, h = 148;
        rect_(x - 9, y - 9, w + 18, h + 18, 5, { f: '#dfe8ef', s: INK, sw: 2.4 });
        recortar(R(x, y, w, h, 2), () => { vistaLugar(lugar, x, y, w, h); forma(`M${x + 20} ${y + h}L${x + 76} ${y}h26L${x + 46} ${y + h}zM${x + 104} ${y + h}L${x + 160} ${y}h8L${x + 112} ${y + h}z`, { f: '#fff', op: 0.07 }); });
        forma(R(x, y, w, h, 2), { s: INK, sw: 2 });
        forma(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.42}H${x + w}`, { s: INK, sw: 7 }); forma(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.42}H${x + w}`, { s: '#dfe8ef', sw: 4 });
        rect_(x - 16, y + h + 9, w + 32, 9, 3, { f: '#c9d5df', s: INK, sw: 2.2 });
        circ_(x + w / 2 + 9, y + h * 0.42 + 14, 2.6, { f: '#8ea3b5', s: INK, sw: 1 });
    } else {
        const X = 610, Y = 188, r = 70;
        circ_(X, Y, r + 13, { f: 'g:viga', s: INK, sw: 2.4 });
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.26; circ_(X + (r + 6.5) * Math.cos(a), Y + (r + 6.5) * Math.sin(a), 2.6, { f: '#33465a', s: INK, sw: 1 }); }
        recortar(E(X, Y, r, r), () => { vistaLugar(lugar, X - r, Y - r, 2 * r, 2 * r); forma(`M${X - r} ${Y + 30}L${X - 4} ${Y - r}h30L${X - r + 36} ${Y + r}z`, { f: '#fff', op: 0.07 }); });
        circ_(X, Y, r, { s: INK, sw: 2.6 }); circ_(X, Y, r - 2.5, { s: '#fff', sw: 1.2, op: 0.25 });
    }
}
// Pizarra (o pantalla, fuera de la Tierra) con el esquema del péndulo: arriba Ep, abajo Ec
function pizarraLab(lugar) {
    const x = 198, y = 106, w = 122, h = 92, hab = lugar !== 'tierra', tz = hab ? '#8fe3ff' : '#eef3e6';
    rect_(x + 3, y + 4, w, h, 5, { f: INK, op: 0.4 });
    if (hab) { rect_(x - 4, y - 4, w + 8, h + 8, 8, { f: '#1c2733', s: INK, sw: 2.2 }); rect_(x, y, w, h, 4, { f: '#082033', s: '#3a5d7a', sw: 1.2 }); circ_(x + w / 2, y + h + 0.5, 1.6, { f: '#5ee89a' }); }
    else { rect_(x - 5, y - 5, w + 10, h + 10, 3, { f: 'g:mesa', s: INK, sw: 2.2 }); rect_(x, y, w, h, 1, { f: '#1f4a3c', s: INK, sw: 1.4 }); rect_(x + 8, y + h + 1, 40, 4, 1, { f: '#e9dcc0' }); rect_(x + 60, y + h, 12, 4, 1, { f: '#f7f7f2' }); forma(`M${x + 6} ${y + h - 10}q30 -8 50 2`, { s: '#fff', sw: 7, op: 0.05, lc: 'round' }); }
    const px = x + w / 2, py = y + 12, L = 58, o = { s: tz, sw: 1.7, lc: 'round', op: 0.9 };
    forma(`M${px - 22} ${py}H${px + 22}`, Object.assign({}, o, { sw: 2.4 }));
    const a = 0.72, bx = px - L * Math.sin(a), by = py + L * Math.cos(a);
    forma(`M${px} ${py}L${bx} ${by}`, o); circ_(bx, by, 6, { s: tz, sw: 1.7, op: 0.9 });
    forma(`M${px} ${py}V${py + L}`, Object.assign({}, o, { dash: [3, 4], op: 0.6 })); circ_(px, py + L, 6, { s: tz, sw: 1.4, dash: [3, 3], op: 0.6 });
    forma(`M${bx + 6} ${by + 8}Q${px - 16} ${py + L + 10} ${px - 9} ${py + L + 4}`, Object.assign({}, o, { dash: [2, 4], op: 0.6 }));
    T(bx - 2, by - 12, 'Ep', { fs: 13, w: 700, a: 'middle', c: hab ? '#7cc4ff' : '#bfe0ff', fija: true });
    T(px + 26, py + L + 5, 'Ec', { fs: 13, w: 700, a: 'middle', c: hab ? '#5ee89a' : '#c9f7da', fija: true });
}
function vasoLab(x, yb) {            // vaso de precipitados con agua y graduación
    rect_(x, yb - 40, 34, 40, 4, { f: 'g:plastico', s: '#d8efff', sw: 2 });
    forma(`M${x - 3} ${yb - 40}h8`, { s: '#d8efff', sw: 2, lc: 'round' });
    recortar(R(x + 1.5, yb - 40, 31, 38.5, 3), () => { rect_(x, yb - 24, 34, 24, 0, { f: '#3a9be0', op: 0.72 }); forma(`M${x} ${yb - 24}h34`, { s: '#bfe3ff', sw: 1.6 }); });
    forma(`M${x + 20} ${yb - 34}h8M${x + 23} ${yb - 28}h5M${x + 20} ${yb - 22}h8M${x + 23} ${yb - 16}h5M${x + 20} ${yb - 10}h8`, { s: '#eaf6ff', sw: 1, op: 0.8 });
    forma(`M${x + 6} ${yb - 34}v26`, { s: '#fff', sw: 2.4, lc: 'round', op: 0.3 });
}
function matrazLab(x, yb) {          // erlenmeyer
    const d = `M${x - 6} ${yb - 46}h12v16l15 26q2 4 -3 4H${x - 18}q-5 0 -3 -4l15 -26z`;
    forma(d, { f: 'g:plastico', s: '#d8efff', sw: 2, lj: 'round', bb: [x - 22, yb - 46, 44, 46] });
    recortar(d, () => rect_(x - 24, yb - 17, 48, 18, 0, { f: '#5ee89a', op: 0.6 }));
    forma(`M${x - 8} ${yb - 46}h16`, { s: '#d8efff', sw: 3, lc: 'round' });
    forma(`M${x - 9} ${yb - 14}l5 -9`, { s: '#fff', sw: 2.2, lc: 'round', op: 0.35 });
}
function pesasLab(x, yb) {           // portapesas con pesas de latón
    forma(`M${x} ${yb - 46}v-8q0 -6 6 -6`, { s: '#c4d3df', sw: 2.4, lc: 'round' });
    forma(`M${x} ${yb - 4}V${yb - 46}`, { s: INK, sw: 4 }); forma(`M${x} ${yb - 4}V${yb - 46}`, { s: '#c4d3df', sw: 2 });
    [[0, 14, 8], [9, 14, 8], [18, 12, 7], [26, 12, 6]].forEach(([dy, rw, hh]) => { rect_(x - rw, yb - 5 - dy - hh, 2 * rw, hh, 2, { f: 'g:latonL', s: INK, sw: 1.6 }); });
    rect_(x - 16, yb - 5, 32, 5, 2, { f: 'g:metal', s: INK, sw: 1.6 });
}
function fondoLab(lugar = 'tierra') {
    const hab = lugar !== 'tierra';
    rect_(0, 0, SW, SH, 0, { f: hab ? 'g:paredHab' : 'g:pared' });
    circ_(PX0, 250, 330, { f: 'g:luzLab' });
    if (hab) {
        // paneles del módulo con juntas, remaches y una conducción
        let j = ''; for (let x = 110; x < SW; x += 220) j += `M${x} 52V452`;
        forma(j, { s: '#0a1520', sw: 2.4, op: 0.7 }); grupo({ x: 2 }, () => forma(j, { s: '#fff', sw: 1, op: 0.07 }));
        for (let x = 110; x < SW; x += 220) for (let y = 80; y < 440; y += 60) { circ_(x - 9, y, 2.2, { f: '#3d5368' }); circ_(x + 9, y, 2.2, { f: '#3d5368' }); }
        rect_(0, 426, SW, 26, 0, { f: '#0c1722', op: 0.45 }); forma(`M0 426H${SW}`, { s: '#3d5368', sw: 1.4, op: 0.8 });
        // rejilla de ventilación y piloto
        rect_(726, 352, 44, 30, 4, { f: '#16222e', s: INK, sw: 1.6 }); forma('M732 360h32M732 367h32M732 374h32', { s: '#3d5368', sw: 2 });
        circ_(748, 340, 3, { f: '#5ee89a' }); circ_(748, 340, 7, { f: '#5ee89a', op: 0.2 });
    } else {
        // pared pintada arriba y zócalo de azulejos abajo
        rect_(0, 312, SW, 140, 0, { f: '#123250' });
        let az = ''; for (let x = 20; x < SW; x += 40) az += `M${x} 318V452`; for (let y = 352; y < 452; y += 40) az += `M0 ${y}H${SW}`;
        forma(az, { s: '#0a2136', sw: 1.4, op: 0.75 }); grupo({ x: 1.5, y: 1.5 }, () => forma(az, { s: '#fff', sw: 0.8, op: 0.06 }));
        rect_(0, 308, SW, 7, 0, { f: '#1d4a70' }); forma(`M0 308.5H${SW}`, { s: '#fff', sw: 1, op: 0.14 });
        // enchufe
        rect_(742, 356, 26, 26, 4, { f: '#dfe8ef', s: INK, sw: 1.6 }); circ_(751, 369, 1.8, { f: INK }); circ_(759, 369, 1.8, { f: INK });
    }
    if (lugar === 'jupiter') cartelJupiter(); else ventanaLab(lugar);
    pizarraLab(lugar);
    // viga de acero en doble T y mordaza con tornillo que sujeta el hilo
    rect_(0, 12, SW, 9, 0, { f: 'g:viga', s: INK, sw: 2 });
    rect_(0, 21, SW, 24, 0, { f: '#52677b', s: INK, sw: 2 });
    rect_(0, 45, SW, 9, 0, { f: 'g:viga', s: INK, sw: 2 });
    forma(`M0 14.5H${SW}M0 47.5H${SW}`, { s: '#fff', sw: 1.4, op: 0.3 });
    forma(`M0 24H${SW}`, { s: '#000', sw: 3, op: 0.18 });
    for (let x = 40; x < SW; x += 130) { if (Math.abs(x - PX0) < 50) continue; rect_(x - 13, 23, 26, 20, 2, { f: '#6d8498', s: INK, sw: 1.4 }); [[-7, -5], [7, -5], [-7, 5], [7, 5]].forEach(([dx, dy]) => circ_(x + dx, 33 + dy, 2, { f: '#33465a', s: INK, sw: 0.8 })); }
    rect_(PX0 - 30, 40, 60, 18, 4, { f: 'g:metal', s: INK, sw: 2.2 });
    rect_(PX0 - 30, 26, 10, 18, 2, { f: 'g:metal', s: INK, sw: 2 }); rect_(PX0 + 20, 26, 10, 18, 2, { f: 'g:metal', s: INK, sw: 2 });
    rect_(PX0 + 30, 44, 12, 7, 1, { f: '#8ea3b5', s: INK, sw: 1.6 }); rect_(PX0 + 42, 40, 9, 15, 3, { f: '#2b3540', s: INK, sw: 1.6 });
    forma(`M${PX0 + 45} 42v11M${PX0 + 48} 42v11`, { s: '#8ea3b5', sw: 0.9 });
    rect_(PX0 - 5, 58, 10, 9, 1, { f: '#8ea3b5', s: INK, sw: 1.8 });
    // mesa del laboratorio (de madera en la Tierra, metálica en la base) con material
    if (hab) {
        rect_(0, 452, SW, 13, 0, { f: 'g:metal', s: INK, sw: 2.5 });
        rect_(0, 465, SW, SH - 465, 0, { f: '#26323f' });
        for (let x = 20; x < SW; x += 210) { rect_(x, 472, 190, 40, 4, { f: '#2e3c4b', s: '#121b25', sw: 1.6 }); rect_(x + 75, 479, 40, 5, 2.5, { f: '#8ea3b5', s: INK, sw: 1 }); }
    } else {
        rect_(0, 452, SW, 14, 0, { f: 'g:mesa', s: INK, sw: 2.5 });
        forma(`M0 455.5H${SW}`, { s: '#fff', sw: 1.4, op: 0.25 });
        rect_(0, 466, SW, SH - 466, 0, { f: '#6b4424' });
        forma(`M0 469H${SW}`, { s: '#000', sw: 4, op: 0.22 });
        for (let x = 20; x < SW; x += 210) { rect_(x, 474, 190, 40, 3, { f: '#7c5230', s: '#3f2712', sw: 1.6 }); rect_(x + 78, 481, 34, 5, 2.5, { f: '#d7c08a', s: '#3f2712', sw: 1 }); }
    }
    vasoLab(26, 452); matrazLab(96, 452); pesasLab(852, 452);
}
function transportador() {
    const r = 92;
    forma(`M${PX0 - r} ${PY0}A${r} ${r} 0 0 0 ${PX0 + r} ${PY0}Z`, { f: 'g:plastico', s: '#d8efff', sw: 1.8, bb: [PX0 - r, PY0, 2 * r, r] });
    forma(`M${PX0 - r + 26} ${PY0}A${r - 26} ${r - 26} 0 0 0 ${PX0 + r - 26} ${PY0}`, { s: '#d8efff', sw: 1, op: 0.5 });
    let m = '';
    for (let a = -90; a <= 90; a += 5) { const t = a * Math.PI / 180, L = a % 30 === 0 ? 13 : a % 10 === 0 ? 8 : 4.5; m += `M${PX0 + r * Math.sin(t)} ${PY0 + r * Math.cos(t)}L${PX0 + (r - L) * Math.sin(t)} ${PY0 + (r - L) * Math.cos(t)}`; }
    forma(m, { s: '#d8efff', sw: 1.2 });
    for (let a = -60; a <= 60; a += 30) { const t = a * Math.PI / 180; T(PX0 + (r - 23) * Math.sin(t), PY0 + (r - 23) * Math.cos(t) + 4, Math.abs(a) + '°', { fs: 11, w: 700, a: 'middle', c: '#e6f4ff', sys: true, fija: true }); }
}
function bola(x, y, r = 22, ang = 0) {
    circ_(x + 3, y + 4, r, { f: INK, op: 0.45 });
    // argolla donde se ata el hilo
    const gx = x - Math.sin(ang) * r, gy = y - Math.cos(ang) * r;
    circ_(gx, gy, 3.6, { f: '#b8862a', s: INK, sw: 1.6 });
    circ_(x, y, r, { f: 'g:laton', s: INK, sw: 2.6 });
    forma(`M${x - r * 0.72} ${y + r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 0 ${x + r * 0.3} ${y + r * 0.72}`, { s: '#ffe9a8', sw: 1.6, lc: 'round', op: 0.35 });
    grupo({ x: x - r * 0.32, y: y - r * 0.36, rot: -30 * Math.PI / 180 }, () => elip_(0, 0, r * 0.27, r * 0.18, { f: '#fff', op: 0.75 }));
}
function clavoD(x, y) {
    // varilla atornillada a la pared con el clavo en la punta
    rect_(x - 9, y - 9, 18, 18, 4, { f: 'g:metal', s: INK, sw: 2 });
    [[-5, -5], [5, -5], [-5, 5], [5, 5]].forEach(([dx, dy]) => circ_(x + dx, y + dy, 1.4, { f: INK }));
    circ_(x, y, 5, { f: 'g:laton', s: INK, sw: 1.6 }); circ_(x - 1.4, y - 1.4, 1.4, { f: '#fff', op: 0.7 });
}
// Regla vertical del péndulo: h = 0 de la regla en la línea de referencia (href, en m);
// yB = y del punto más bajo, KP px por metro, hTope = altura máxima que cubre (sobre el punto más bajo)
function pasoRegla(hTope) { return hTope <= 1.2 ? 0.05 : hTope <= 3 ? 0.1 : 0.25; }
function reglaPend(X, yB, KP, hTope, href = 0) {
    const paso = pasoRegla(hTope), rot = { 0.05: 0.2, 0.1: 0.5, 0.25: 1 }[paso], hb = Math.min(0, href), n0 = Math.round(hb / paso), n1 = Math.round(hTope / paso);
    const yTop = yB - n1 * paso * KP, yBot = yB - n0 * paso * KP;
    rect_(X - 8, 444, 46, 8, 2, { f: 'g:metal', s: INK, sw: 2 }); rect_(X + 11, yBot + 6, 8, Math.max(0, 444 - yBot - 6), 0, { f: '#5b6b7a', s: INK, sw: 1.5 });
    rect_(X, yTop - 4, 30, yBot - yTop + 12, 3, { f: 'g:cinta', s: INK, sw: 2.2 });
    let fino = '', grueso = '';
    const esGrueso = (i) => Math.abs(((i * paso - href) / rot) - Math.round((i * paso - href) / rot)) < 1e-6;
    for (let i = n0; i <= n1; i++) { const y = yB - i * paso * KP; if (esGrueso(i)) grueso += `M${X} ${y}h12`; else fino += `M${X} ${y}h6`; }
    forma(fino, { s: INK, sw: 1 }); forma(grueso, { s: INK, sw: 1.8 });
    const dec = rot < 1 ? 1 : 0;
    for (let i = n0; i <= n1; i++) if (esGrueso(i)) T(X + 27, yB - i * paso * KP + 5, f1(i * paso - href, dec), { fs: 12, w: 700, a: 'end', c: INK, sys: true, fija: true });
    etiqueta(X + 15, yTop - 22, 'h (m)', '#ffd23f', 'middle', 14);
}

