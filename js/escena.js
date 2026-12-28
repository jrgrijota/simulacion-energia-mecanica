// ═══════════════════════════════════════════════════════════════════
//  ESCENA DE «ENERGÍA MECÁNICA» (plantilla v1.1)
//  Común: js/escena-comun.js, js/arranque-comun.js, js/dibujo-comun.js, js/retos-comun.js.
//  Física: js/fisica.js. Dibujos del boceto aprobado: js/dibujo.js. Retos: js/retos.js.
//
//  Retícula «escena grande» (como Caída libre, Fuerzas y Rayos): tarjeta de
//  la escena de 880 × 680 a la izquierda (mundo de 500 arriba y mandos
//  debajo) y columna de 434 a la derecha con el panel de energías y dos
//  gráficas ampliables. Móvil: una columna de 370 (escena → mandos → panel
//  → gráficas).
//
//  Momentos clave: ¡EMPATE! (carrera de masas en el punto más bajo),
//  ¡NO LLEGA! (se da la vuelta antes de una cima) y ¡MISMA ALTURA!
//  (sin pérdidas sube a la altura de salida; en el péndulo, con el clavo).
// ═══════════════════════════════════════════════════════════════════
let CV_W = 1330, CV_H = 680;       // usados por arranque-comun.js
let ESC_MOVIL = null;
let LAY = null;

const LUGARES = { tierra: 'Tierra', luna: 'Luna', marte: 'Marte', jupiter: 'Júpiter' };
const S = {
    modo: 'montana',                // montana | pendulo
    via: 'clasica', lugar: 'tierra',
    h0: 25, v0: 0, m: 500, roz: false, mu: 0.05, vector: false, carrera: false,
    L: 2, ang: 45, mp: 1, aire: false, b: 0.1, vectorP: false, clavo: false,
    href: 0, hrefP: 0,              // línea h = 0, en m sobre el punto más bajo
    s0: null,                       // salida arrastrada (posición sobre la vía) o null
    lado: -1,                       // péndulo: lado desde el que se suelta (−1 izquierda)
    v0Ef: 0, angEf: 45,             // valores que se usan de verdad (limitados)
    zoom: null, tag: '', tagT0: 0,
    sello: null,                    // { tit, sub, t0, hasta, x, y }
    ev: null,                       // último suceso: { k, t, ... }
    hechos: {},                     // momentos ya celebrados desde el último reinicio
    tm: 0,                          // reloj de pantalla (s) que se para en pausa
    hist: [], estela: [], proxH: 0, proxE: 0,
    arrastre: null, refMovida: null,
};
const coaster = new Coaster(), rival = new Coaster(), pend = new Pendulum();
let VIA = null;                     // datos de la vía: punto más bajo y cimas interiores

// Colores de cada tema para lo que rodea a la escena (panel y gráficas)
const TEMA_PROPIO = {
    pizarra:   { emS: '#24323f', epS: '#1f6fc0', ecS: '#178a55', qS: '#d0661c', ecT: '#63e77a', epT: '#6eaeff', qT: '#ff9a5c', mut: '#b5d3ec', linea: '#2d6996', cursor: '#00c8ff', ejePapel: '#6f8aa1', eqT: '#dcebf6' },
    dia:       { emS: '#24323f', epS: '#1f6fc0', ecS: '#178a55', qS: '#d0661c', ecT: '#137a4a', epT: '#1d64ad', qT: '#b04f12', mut: '#3f5f7a', linea: '#a9c6de', cursor: '#0369a1', ejePapel: '#6f8aa1', eqT: '#13304a' },
    marca:     { emS: '#1e293b', epS: '#1d4ed8', ecS: '#047857', qS: '#c2410c', ecT: '#047857', epT: '#1d4ed8', qT: '#c2410c', mut: '#475569', linea: '#cbd5e1', cursor: '#0369a1', ejePapel: '#94a3b8', eqT: '#1e293b' },
    contraste: { emS: '#ffffff', epS: '#33aaff', ecS: '#00ff88', qS: '#ffaa00', ecT: '#00ff88', epT: '#33aaff', qT: '#ffaa00', mut: '#dddddd', linea: '#ffff00', cursor: '#00ffff', ejePapel: '#ffffff', eqT: '#ffffff' },
};

// ═════════ RETÍCULA ═════════
function calcularEscena() {
    const movil = esMovil(), cambia = movil !== ESC_MOVIL;
    ESC_MOVIL = movil;
    const antesH = CV_H;
    LAY = movil ? retMovil() : retEscritorio();
    CV_W = LAY.W; CV_H = LAY.H;
    colocarMandos();
    return cambia || antesH !== CV_H;
}
function retEscritorio() {
    return { W: 1330, H: 680, movil: false, esc: { x: 0, y: 0, w: 880, h: 680 }, mundo: { w: 880, h: 500 },
        mandos: { x: 0, y: 500, w: 880, h: 180 }, panel: { x: 896, y: 0, w: 434, h: 346 }, graf: { x: 896, y: 358, w: 434, h: 322 } };
}
const MOV = { s: 370 / 880, x0: 0, y0: 0 };
function retMovil() {
    const HE = Math.round(SH * MOV.s), hM = S.modo === 'montana' ? 322 : 286, hP = 384, hG = 470;
    const y2 = HE + 16, y3 = y2 + hM + 16, y4 = y3 + hP + 16;
    return { W: 370, H: y4 + hG + 6, movil: true, esc: { x: 0, y: 0, w: 370, h: HE }, mundo: { w: 370, h: HE },
        mandos: { x: 0, y: y2, w: 370, h: hM }, panel: { x: 0, y: y3, w: 370, h: hP }, graf: { x: 0, y: y4, w: 370, h: hG } };
}
function colocarMandos() {
    if (!LAY) return;
    const M = LAY.mandos, m = LAY.movil;
    ['mandos-montana', 'mandos-pendulo'].forEach(id => colocarSobreLienzo($(id), m ? { x: M.x + 16, y: M.y + 14, w: M.w - 32 } : { x: 24, y: M.y + 12, w: M.w - 48 }, CV_W, CV_H));
    colocarZoom();
}

// ═════════ TARJETAS Y PAPEL ═════════
function tarjetaE(x, y, w, h, r = 24, fill) {
    if (THEME.fun) forma(R(x + 4, y + 5, w, h, r), { f: INK, op: 0.55 });
    forma(R(x, y, w, h, r), { f: fill || THEME.cardBg, s: THEME.cardEdge, sw: 1.5 });
}
function papel(x, y, w, h) {
    if (THEME.fun) forma(R(x + 4, y + 5, w, h, 16), { f: INK, op: 0.55 });
    forma(R(x, y, w, h, 16), { f: THEME.paper, s: THEME.fun ? INK : THEME.paperLine, sw: THEME.fun ? 2.5 : 1.5 });
}

// ═════════ FÍSICA: PREPARAR, AVANZAR Y SUCESOS ═════════
const g = () => GRAVEDADES[S.lugar];
const masaRival = () => S.m <= 550 ? 1000 : 100;
function datosVia(key) {
    const tr = new Track(key);
    let iMin = 0;
    for (let i = 0; i <= tr.N; i++) if (tr.h[i] < tr.h[iMin]) iMin = i;
    const cimas = [];
    for (let i = 1; i < tr.N; i++) if (tr.h[i] > tr.h[i - 1] && tr.h[i] >= tr.h[i + 1]) cimas.push({ x: tr.x[i], h: tr.h[i] });
    const mins = [];
    for (let i = 1; i < tr.N; i++) if (tr.h[i] <= tr.h[iMin] + 0.01 && tr.h[i] <= tr.h[i - 1] && tr.h[i] < tr.h[i + 1]) mins.push(tr.x[i]);
    if (!mins.length) mins.push(tr.x[iMin]);
    return { key, xMin: tr.x[iMin], mins, cimas };
}
function reiniciarFisica() {
    if (S.modo === 'montana') {
        if (!VIA || VIA.key !== S.via) { VIA = datosVia(S.via); coaster.setProfile(S.via); rival.setProfile(S.via); }
        coaster.g = rival.g = g();
        let s0 = S.s0 != null ? S.s0 : coaster.track.sForHeight(S.h0);
        // soltada justo en una cima sin velocidad: se queda en equilibrio; un empujoncito hacia delante
        if (S.v0 === 0 && Math.abs(coaster.track.geom(s0).sin) < 0.02 && coaster.track.geom(s0).curv < 0) s0 = Math.min(coaster.track.length, s0 + 0.4);
        const vmax = coaster.vMaxSalida(s0);
        S.v0Ef = Math.min(S.v0, Math.floor(vmax * 10) / 10);
        coaster.m = S.m; rival.m = masaRival();
        coaster.reset(s0, S.v0Ef); rival.reset(s0, S.v0Ef);
        aplicarRozamiento();
    } else {
        pend.g = g(); pend.L = S.L; pend.m = S.mp; pend.clavo = S.clavo;
        S.angEf = S.clavo ? Math.min(S.ang, 60) : S.ang;
        pend.reset(S.lado * S.angEf * Math.PI / 180);
        aplicarRozamiento();
    }
    S.hist = []; S.estela = []; S.proxH = 0; S.proxE = 0;
    S.sello = null; S.ev = null; S.hechos = {}; S.tag = '';
    muestrear(true);
    actualizarAvisos();
}
function aplicarRozamiento() {
    coaster.friction = rival.friction = S.roz; coaster.mu = rival.mu = S.mu;
    if (!S.roz) { coaster.stopped = false; rival.stopped = false; }
    pend.friction = S.aire; pend.b = S.b;
}
const modelo = () => S.modo === 'montana' ? coaster : pend;
const hEnS = () => S.modo === 'montana' ? coaster.height() : pend.height();
// Energías como se muestran: Ep y Em desde la línea h = 0
function energias() {
    const mo = modelo(), mm = S.modo === 'montana' ? S.m : S.mp, hr = S.modo === 'montana' ? S.href : S.hrefP;
    const sh = mm * g() * hr, Ep = mo.ep() - sh, Ec = mo.ec(), Q = mo.Q;
    return { Ec, Ep, Q, Em: Ec + Ep, Tot: mo.E0 - sh, E0: mo.E0, sh, m: mm, hr };
}
// Historia para las gráficas (cada 1/30 s) y estela (cada 0,4 s o 0,1 s)
function muestrear(forzar) {
    const mo = modelo();
    if (forzar || mo.t >= S.proxH - 1e-9) {
        const x = S.modo === 'montana' ? coaster.track.xAt(coaster.s) : pend.pos().x;
        S.hist.push({ t: mo.t, x, Ec: mo.ec(), Ep: mo.ep(), Q: mo.Q });
        S.proxH = mo.t + 1 / 30;
        const W = ventana();
        while (S.hist.length > 2 && S.hist[0].t < mo.t - W - 1) S.hist.shift();
    }
    const cada = S.modo === 'montana' ? 0.4 : 0.1;
    if (forzar || mo.t >= S.proxE - 1e-9) {
        if (!forzar) {
            if (S.modo === 'montana') S.estela.push({ x: coaster.track.xAt(coaster.s), sen: Math.sign(coaster.v) || 1 });
            else { const p = pend.pos(); S.estela.push({ x: p.x, y: p.y }); }
            const n = S.modo === 'montana' ? 7 : 10;
            while (S.estela.length > n) S.estela.shift();
        }
        S.proxE = mo.t + cada;
    }
}
function suceso(k, datos) { S.ev = Object.assign({ k, t: S.tm }, datos); }
function celebrar(k, tit, sub) {
    if (S.hechos[k]) return;
    S.hechos[k] = true;
    S.sello = { tit, sub, t0: millis(), hasta: S.tm + 3.2 };
}
const DT_INT = 1 / 1200;
function avanzarFisica(dt) {
    if (dt <= 0 || S.arrastre) return;
    const n = Math.min(4000, Math.ceil(dt / DT_INT)), h = dt / n;
    for (let i = 0; i < n; i++) {
        if (S.modo === 'montana') {
            const xA = coaster.track.xAt(coaster.s), vA = coaster.v, parA = coaster.stopped;
            coaster.step(h); if (S.carrera) rival.step(h);
            const xN = coaster.track.xAt(coaster.s), vN = coaster.v;
            if (VIA.mins.some(xm => (xA - xm) * (xN - xm) < 0 || (xN === xm && xA !== xN))) alFondo();
            if (!coaster.stopped && ((vA > 1e-6 && vN <= 0) || (vA < -1e-6 && vN >= 0))) alDarLaVuelta(Math.sign(vA));
            if (coaster.stopped && !parA) suceso('parada');
        } else {
            const thA = pend.theta, omA = pend.omega;
            pend.step(h);
            if (thA * pend.theta < 0) suceso('fondo');
            if ((omA > 1e-6 && pend.omega <= 0) || (omA < -1e-6 && pend.omega >= 0)) alVueltaPendulo();
            if (S.aire && pend.em() < 0.5 * pend.E0) RETOS_ESCENA.hecho('aire');
        }
        muestrear(false);
    }
    if (S.refMovida != null && modelo().t - S.refMovida > 2) { RETOS_ESCENA.hecho('cero'); S.refMovida = null; }
}
function hSalida() { return coaster.track.geom(S.s0 != null ? S.s0 : coaster.track.sForHeight(S.h0)).h; }
function alFondo() {
    const v = coaster.speed();
    suceso('fondo', { v });
    if (S.carrera) {
        celebrar('empate', i18n.t('¡EMPATE!'), i18n.t('{a} kg y {b} kg: {v} m/s las dos', { a: S.m, b: masaRival(), v: f1(v) }));
        RETOS_ESCENA.hecho('empate');
    }
    if (hSalida() >= 24.95 && v < 10) RETOS_ESCENA.hecho('lenta');
}
function alDarLaVuelta(dir) {
    const x = coaster.track.xAt(coaster.s), h = coaster.height();
    const cima = VIA.cimas.filter(c => (c.x - x) * dir > 0).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    if (cima && cima.h > h) {
        suceso('nollega', { h, cima });
        celebrar('nollega', i18n.t('¡NO LLEGA!'), i18n.t('se da la vuelta a {h} m; la cima está a {c} m', { h: f1(h - S.href), c: f1(cima.h - S.href) }));
        if (S.roz && hSalida() > cima.h) RETOS_ESCENA.hecho('nollega');
        return;
    }
    suceso('vuelta', { h });
    if (!S.roz && S.v0Ef === 0) celebrar('misma', i18n.t('¡MISMA ALTURA!'), i18n.t('sale a {a} m y sube hasta {b} m', { a: f1(hSalida() - S.href), b: f1(h - S.href) }));
    if (h > hSalida() + 1) RETOS_ESCENA.hecho('masalto');
}
function alVueltaPendulo() {
    const h = pend.height();
    suceso('vuelta', { h, clavo: pend.enClavo() });
    if (pend.enClavo() && !S.aire) {
        celebrar('misma', i18n.t('¡MISMA ALTURA!'), i18n.t('{h} m a un lado y al otro', { h: f1(h - S.hrefP, 2) }));
        RETOS_ESCENA.hecho('clavo');
    }
}

// ═════════ TIEMPO COMÚN ═════════
const dtPaso = () => S.modo === 'montana' ? 0.1 : 0.05;   // un paso del transporte (⏭)
function avanzar() {
    const real = Math.min(deltaTime || 16.7, 50) / 1000;
    const dt = dtDelFotograma(real, dtPaso());
    if (!TIEMPO.pausa) S.tm += real;
    avanzarFisica(dt);
}
function reiniciar() {
    reiniciarFisica();
    S.zoom = null; colocarZoom();
    anunciar({ tag: 'reinicio-' + Date.now(), txt: i18n.t('Vuelta al principio.') });
}

// ═════════ MUNDO: LA MONTAÑA RUSA ═════════
const vivo = (k, dur = 2.6) => S.ev && S.ev.k === k && S.tm - S.ev.t < dur;
function selloActivo() { return S.sello && S.tm < S.sello.hasta ? S.sello : null; }
function rotuloLugar() { return i18n.t(LUGARES[S.lugar]) + ' · g = ' + f1(g(), S.lugar === 'luna' ? 2 : 1) + ' m/s²'; }
function avisoJupiter(y) {
    if (S.lugar !== 'jupiter') return;
    const t = i18n.t(KT > 1 ? 'Júpiter no tiene suelo: es una plataforma entre nubes' : 'Sin suelo: una plataforma entre las nubes');
    const fs = 14 * KT, w = ancho(t, fs, 600, true) + 28 * KT, h = 26 * KT;
    const xc = KT > 1 ? SW / 2 : SW - 12 - w / 2;      // a la derecha: no tapa el rótulo de h = 0
    forma(R(xc - w / 2, y - h / 2, w, h, h / 2), { f: '#06182a', op: 0.82, s: '#d8b48a', sw: 1.6 });
    T(xc, y + letraLegible(fs) * 0.36, t, { fs, w: 600, a: 'middle', c: '#f3dfc4', sys: true });
}
function dibujarMundoMontana() {
    const key = S.via, e = energias(), x = coaster.track.xAt(coaster.s), h = coaster.height();
    LUGAR_DIB = S.lugar;
    capa('parque', 0, 0, SW, SH, [key, S.carrera, S.lugar].join('|'), () => {
        fondoParque(S.lugar);
        if (S.carrera) via(key, { dy: -34, atras: true });
        via(key);
    });
    cintaAlturas(S.href);
    const yRef = cy(S.href);
    nivelCero(yRef, 58, SW - 14, i18n.t('h = 0 · nivel de referencia'), 96);
    // altura que puede alcanzar (toda la Em como Ep) y, tenue, la de salida
    const hT = h + coaster.ec() / (S.m * g()), hS = hSalida();
    const lejos = Math.abs(hT - hS) > 1.6, Xc = cx(x), Yc = cy(h);
    // el rótulo de cada línea, lejos de la vagoneta si está a su altura
    const xLab = (yy) => KT === 1 && Xc > 470 && Math.abs(yy - 18 - (Yc - 30)) < 60 ? Math.max(320, Xc - 56) : null;
    if ((S.roz || S.v0Ef > 0) && lejos) techo(cy(hS), i18n.t('al salir · {h} m', { h: f1(hS - S.href) }), 60, SW - 12, true, xLab(cy(hS)));
    techo(cy(hT), i18n.t(S.carrera ? 'altura que pueden alcanzar · {h} m' : 'altura que puede alcanzar · {h} m', { h: f1(hT - S.href) }), 60, SW - 12, false, xLab(cy(hT)));
    const nl = vivo('nollega', 3.2) ? S.ev : null;
    if (nl) etiqueta(cx(nl.cima.x) + 78 * KT, cy(nl.cima.h) + 26 * KT, i18n.t('cima · {h} m', { h: f1(nl.cima.h - S.href) }), '#ffffff');
    // estela: la vagoneta cada 0,4 s
    S.estela.forEach(q => vagonetaEn(key, q.x, { op: 0.13, sentido: q.sen }));
    const sen = Math.sign(coaster.v) || (S.ev && S.ev.k === 'nollega' ? -1 : 1);
    // altura de la vagoneta: puntero en la cinta y línea hasta h = 0
    const X = cx(x), Y = cy(h);
    forma(`M58 ${Y}l-10 -7v14z`, { f: CO.Ep, s: INK, sw: 1.8 });
    if (!S.carrera) {
        forma(`M${X} ${Y + 14}V${yRef}`, { s: CO.Ep, sw: 2.2, dash: [5, 4] });
        if (Math.abs(Y - yRef) > 60) etiqueta(X + (X > 600 ? -62 : 62) * KT, (Y + yRef) / 2 + 24, 'h = ' + f1(h - S.href) + ' m', CO.Ep);
    }
    if (S.carrera) vagonetaEn(key, rival.track.xAt(rival.s), { dy: -34, azul: true, sentido: Math.sign(rival.v) || sen });
    vagonetaEn(key, x, { sentido: sen });
    if (S.vector && coaster.speed() > 0.05) {
        const geo = coaster.track.geom(coaster.s), d = Math.sign(coaster.v), L = coaster.speed() * 4.2;
        const ux = geo.cos * d, uy = -geo.sin * d, ox = X - geo.sin * 22, oy = Y - geo.cos * 22 - 3;
        vectorV(ox, oy, ux * L, uy * L, coaster.speed() * ux, -coaster.speed() * uy, 1);
    }
    if (S.carrera) {
        etiqueta(X + 122 * KT, cy(0) - 62, i18n.t('{m} kg · vía de atrás', { m: masaRival() }), '#a9cbff');
        etiqueta(X + 80 * KT, cy(0) - 26, S.m + ' kg', '#ff9a8a');
    }
    if (vivo('fondo', 1.4)) etiqueta(X - 4, Y - 128, 'v = ' + f1(coaster.speed()) + ' m/s', CO.Ec);
    else if ((vivo('nollega', 1.4) || vivo('vuelta', 1.4)) && coaster.speed() < 1.5) etiqueta(X - 40, Y - 84, i18n.t('v = 0 · se da la vuelta'), CO.Ec);
    else if (coaster.stopped) etiqueta(X - 40, Y - 84, i18n.t('v = 0 · parada'), CO.Ec);
    // rótulo y lecturas
    const roz = S.roz ? i18n.t('con rozamiento μ = {mu}', { mu: f1(S.mu, 2) }) : i18n.t('sin rozamiento');
    rotuloEsc(84, 10, KT > 1 ? rotuloLugar() : rotuloLugar() + ' · ' + roz + ' · ' + i18n.t('estela cada 0,4 s'));
    if (KT === 1) { cronometro(470, 58, f1(coaster.t, 2) + ' s'); velocimetro(638, 58, f1(coaster.speed()) + ' m/s'); }
    avisoJupiter(SH - 14 * KT);
    const se = selloActivo();
    if (se) selloPapel(X < 430 ? 470 : 140, Y < 260 ? 300 : 150, se.tit, se.sub, se.t0);
    vineta();
}

// ═════════ MUNDO: EL PÉNDULO ═════════
const KPend = () => LPX / S.L;
function dibujarMundoPendulo() {
    const KP = KPend(), YB0 = PY0 + LPX, YB = (hh) => YB0 - hh * KP, XB = (xx) => PX0 + xx * KP;
    capa('lab', 0, 0, SW, SH, 'lab|' + S.lugar, () => { fondoLab(S.lugar); transportador(); });
    // los instrumentos cuelgan de la pared: la bola pasa por delante
    if (KT === 1) { cronometro(18, 132, f1(pend.t, 2) + ' s', true); velocimetro(18, 216, f1(pend.speed(), pend.speed() < 10 ? 2 : 1) + ' m/s', true); }
    const th0 = S.lado * S.angEf * Math.PI / 180, h0 = S.L * (1 - Math.cos(th0)), x0 = S.L * Math.sin(th0);
    const hTope = Math.min(S.L, Math.max(0.55 * S.L, h0 * 1.15));
    reglaPend(790, YB0, KP, hTope, S.hrefP);
    const yRef = YB(S.hrefP);
    nivelCero(yRef, 150, SW - 150, i18n.t(S.hrefP === 0 ? 'h = 0 · punto más bajo' : 'h = 0 · nivel de referencia'), PX0, 'middle');
    // altura de salida (y, con aire, la que todavía puede alcanzar)
    const hT = pend.height() + pend.ec() / (S.mp * g());
    forma(`M120 ${YB(h0)}H730`, { s: '#fff3c4', sw: S.aire ? 1.6 : 2.6, dash: S.aire ? [3, 6] : [10, 6], op: S.aire ? 0.45 : 0.95 });
    if (S.aire && Math.abs(hT - h0) * KP > 6) techo(YB(hT), i18n.t('altura que puede alcanzar · {h} m', { h: f1(hT - S.hrefP, 2) }), 120, 730, false, pend.pos().x > 0 ? PX0 - 40 : 730);
    // camino: arco grande en el lado de salida; en el otro, el del clavo (y, tenue, el que haría sin clavo)
    const r = S.L / 2, sg = S.lado, arc = (cxm, cym, R_, a1, a2, o) => {
        let d = ''; for (let i = 0; i <= 40; i++) { const a = a1 + (a2 - a1) * i / 40; d += (i ? 'L' : 'M') + (PX0 + (cxm + R_ * Math.sin(a)) * KP).toFixed(1) + ' ' + (PY0 + (cym + R_ * Math.cos(a)) * KP).toFixed(1); }
        forma(d, o);
    };
    arc(0, 0, S.L, th0, 0, { s: '#dcebf6', sw: 1.8, dash: [3, 6], op: 0.7 });
    if (S.clavo) {
        const thC = -sg * Math.acos(Math.max(-1, 1 - h0 / r));
        arc(0, r, r, 0, thC, { s: '#dcebf6', sw: 1.8, dash: [3, 6], op: 0.7 });
        arc(0, 0, S.L, 0, -th0, { s: '#dcebf6', sw: 1.4, dash: [2, 7], op: 0.35 });
        const tx = i18n.t('sin clavo llegaría aquí'), wx = ancho(tx, 14 * KT) + 20 * KT;
        etiqueta(Math.max(20 + wx / 2, Math.min(770 - wx / 2, XB(-x0))), YB(h0) - 56, tx, '#cdd9e4', 'middle', 14);
    } else arc(0, 0, S.L, 0, -th0, { s: '#dcebf6', sw: 1.8, dash: [3, 6], op: 0.7 });
    // estela cada 0,1 s
    const rB = 15 + 5 * Math.cbrt(S.mp);
    S.estela.forEach(q => circ_(PX0 + q.x * KP, PY0 + q.y * KP, rB - 2, { f: '#f0c75a', op: 0.14, s: '#f0c75a', so: 2 }));
    // hilo: del punto de suspensión (al clavo) a la bola
    const p = pend.pos(), bx = PX0 + p.x * KP, by = PY0 + p.y * KP, yc = PY0 + r * KP;
    forma(pend.enClavo() ? `M${PX0} ${PY0}L${PX0} ${yc}L${bx} ${by}` : `M${PX0} ${PY0}L${bx} ${by}`, { s: '#f4efe2', sw: 2, lj: 'round' });
    circ_(PX0, PY0, 5, { f: '#c4d3df', s: INK, sw: 2 });
    if (S.clavo) { clavoD(PX0, yc); etiqueta(PX0 + sg * 96, yc, i18n.t('clavo a {d} m', { d: f1(r) }), '#ffd23f', 'middle', 15); }
    // bola soltada (tenue) y bola actual
    grupo({ op: 0.35 }, () => bola(XB(x0), PY0 + S.L * Math.cos(th0) * KP, rB, th0));
    etiqueta(XB(x0), PY0 + S.L * Math.cos(th0) * KP + (S.L * Math.cos(th0) * KP < 80 ? rB + 24 : -rB - 22), i18n.t('soltada a {a}°', { a: Math.round(S.angEf) }), '#dcebf6', 'middle', 15);
    // altura de la bola hasta la línea h = 0 (y, en el momento clave, también la de salida)
    const marcas = [[bx, by, pend.height()]];
    if (vivo('vuelta', 3.2) && S.ev.clavo) marcas.push([XB(x0), PY0 + S.L * Math.cos(th0) * KP, h0]);
    marcas.forEach(([mx, my, hh]) => {
        if (Math.abs(my - yRef) < 30) return;
        forma(`M${mx} ${my + rB + 2}V${yRef}`, { s: CO.Ep, sw: 2.2, dash: [5, 4] });
        etiqueta(mx, (my + yRef) / 2 + 12, 'h = ' + f1(hh - S.hrefP, 2) + ' m', CO.Ep);
    });
    bola(bx, by, rB, pend.enClavo() ? Math.atan2(bx - PX0, by - yc) : pend.theta);
    if (S.vectorP && pend.speed() > 0.02) {
        const Le = pend.Lef(), d = Math.sign(pend.omega), ux = Math.cos(pend.theta) * d, uy = -Math.sin(pend.theta) * d;
        const Lv = Math.min(150, pend.speed() * KP * 0.35 + 12);
        vectorV(bx + ux * (rB + 2), by + uy * (rB + 2), ux * Lv, uy * Lv, pend.speed() * ux, -pend.speed() * uy, 2);
        void Le;
    }
    // rótulo y lecturas
    const extra = [rotuloLugar(), S.aire ? i18n.t('con aire b = {b} kg/s', { b: f1(S.b, 2) }) : i18n.t('sin aire')];
    rotuloEsc(16, 60, KT > 1 ? rotuloLugar() : extra.join(' · '));
    avisoJupiter(SH - 14 * KT);
    const se = selloActivo();
    if (se) selloPapel(470, 130, se.tit, se.sub, se.t0);
    vineta();
}
// Lecturas del móvil: fuera del mundo reducido, en una fila
function hudMovil() {
    const mo = modelo(), y = LAY.mundo.h - 8;
    void y;
    const txt = 't = ' + f1(mo.t, 2) + ' s   v = ' + f1(mo.speed(), S.modo === 'montana' ? 1 : 2) + ' m/s';
    const fs = 14, w = ancho(txt, fs, 700, true) + 24;
    forma(R(LAY.mundo.w - w - 10, 10, w, 28, 14), { f: '#06182a', op: 0.8 });
    T(LAY.mundo.w - w / 2 - 10, 29, txt, { fs, w: 700, a: 'middle', c: '#ffffff', sys: true });
}

// ═════════ PANEL DE ENERGÍAS ═════════
const uE = (e) => S.modo === 'montana' ? f1(e / 1000, 1) + ' kJ' : f1(e, 2) + ' J';
function estadoPanel() {
    const e = energias(), mon = S.modo === 'montana', mo = modelo();
    const balance = i18n.t('Em {em} + térmica {q} = {t}', { em: uE(e.Em), q: uE(e.Q), t: uE(e.Tot) });
    const sumaEm = e.Ep < 0 ? i18n.t('Em = Ec + Ep = {a} − {b} = {c}', { a: uE(e.Ec), b: uE(-e.Ep), c: uE(e.Em) }) : i18n.t('Em = Ec + Ep = {a} + {b} = {c}', { a: uE(e.Ec), b: uE(e.Ep), c: uE(e.Em) });
    const pierde = mon ? S.roz : S.aire;
    const tag2Roz = mon ? (S.roz ? i18n.t('rozamiento μ = {mu}', { mu: f1(S.mu, 2) }) : i18n.t('sin rozamiento')) : (S.aire ? i18n.t('con aire') : i18n.t('sin aire'));
    if (mon) {
        const hS = hSalida(), hh = coaster.height();
        if (coaster.stopped) return { k: 'parada', tag: i18n.t('SE HA PARADO'), col: CO.cam, tag2: tag2Roz,
            msg: i18n.t('El rozamiento ha pasado {q} de energía mecánica a térmica. Aquí la pendiente es tan suave que el rozamiento la sujeta.', { q: uE(e.Q) }), eq: [balance] };
        if (vivo('nollega', 3.2)) {
            const c = S.ev.cima;
            return { k: 'nollega', tag: i18n.t('¡NO LLEGA!'), col: CO.cam, tag2: tag2Roz,
                msg: S.roz ? i18n.t('Por el camino, el rozamiento ha pasado {q} de energía mecánica a energía térmica (vía, ruedas y aire). Ya no le queda energía para subir {c} m.', { q: uE(e.Q), c: f1(c.h - S.href) })
                           : i18n.t('Sin rozamiento, su energía mecánica solo le alcanza para subir hasta {h} m: no puede llegar a la cima de {c} m.', { h: f1(hh + coaster.ec() / (S.m * g()) - S.href), c: f1(c.h - S.href) }),
                eq: [S.roz ? balance : sumaEm] };
        }
        if (vivo('vuelta', 3.2)) {
            const ep = i18n.t('Arriba v = 0: Ec = 0 y Ep = m·g·h = {e}', { e: uE(e.Ep) });
            if (S.roz) return { k: 'vueltaroz', tag: i18n.t('SE DA LA VUELTA'), col: CO.cam, tag2: tag2Roz,
                msg: i18n.t('Con rozamiento ya no vuelve a la altura de salida: se da la vuelta a {h} m. Lo que falta está en la barra naranja, la energía térmica.', { h: f1(hh - S.href) }), eq: [balance] };
            if (S.v0Ef > 0) return { k: 'vueltav0', tag: i18n.t('MÁS ALTO QUE LA SALIDA'), col: CO.cam, tag2: tag2Roz,
                msg: i18n.t('Salió con velocidad: además de la potencial, llevaba energía cinética. Al pararse, toda es potencial, por eso sube más alto que el punto de salida.'), eq: [ep] };
            return { k: 'misma', tag: i18n.t('¡MISMA ALTURA!'), col: CO.cam, tag2: tag2Roz,
                msg: i18n.t('Sin rozamiento, toda la energía cinética vuelve a ser potencial: sube hasta la misma altura de la que salió y se da la vuelta.'), eq: [ep] };
        }
        const x = coaster.track.xAt(coaster.s), cerca = VIA.mins.some(xm => Math.abs(x - xm) < 1.6);
        const vEq = i18n.t('v = √(v₀² + 2·g·Δh) = {v} m/s', { v: f1(Math.sqrt(S.v0Ef * S.v0Ef + 2 * g() * Math.max(0, hS - hh))) });
        if (cerca) {
            let msg;
            if (S.carrera) { const m2 = masaRival(), r_ = m2 / S.m;
                const cuanta = r_ === 2 ? i18n.t('el doble de energía') : r_ > 1 ? i18n.t('{n} veces más energía', { n: f1(r_, Number.isInteger(r_) ? 0 : 1) }) : i18n.t('menos energía');
                msg = i18n.t('La energía potencial perdida al bajar se ha convertido en cinética. La de {m2} kg tiene {k} ({e}), pero va igual de rápido: la masa se anula.', { m2, k: cuanta, e: uE(rival.ec()) })
                if (S.roz) msg = i18n.t('Van igual de rápido.') + ' ' + fraseRozCarrera(); }
            else msg = S.roz ? i18n.t('En el punto más bajo va más rápido que en ningún otro sitio: la energía potencial perdida es ahora cinética, menos la que el rozamiento ha pasado a térmica.')
                             : i18n.t('En el punto más bajo va más rápido que en ningún otro sitio: toda la energía potencial perdida al bajar es ahora cinética.');
            return { k: 'fondo', tag: i18n.t('MÁXIMA VELOCIDAD'), col: CO.Ec, tag2: i18n.t('punto más bajo · h = {h} m', { h: f1(hh - S.href, hh - S.href === 0 ? 0 : 1) }), msg, eq: [S.roz ? balance : vEq] };
        }
        const baja = coaster.v * coaster.track.geom(coaster.s).sin < 0;
        const cola = S.carrera ? ' ' + (S.roz ? fraseRozCarrera() : i18n.t('Las dos van juntas: la de {m} kg tiene más energía, pero también más masa que mover.', { m: Math.max(S.m, masaRival()) })) : pierde ? ' ' + i18n.t('El rozamiento va pasando energía a térmica.') : '';
        if (baja) return { k: 'baja', tag: i18n.t('BAJANDO'), col: CO.Ec, tag2: 'Ep → Ec', msg: S.carrera && S.roz ? fraseRozCarrera() : i18n.t('Pierde altura y gana velocidad: la energía potencial se convierte en cinética.') + cola, eq: [S.roz ? balance : sumaEm] };
        return { k: 'sube', tag: i18n.t('SUBIENDO'), col: CO.Ep, tag2: 'Ec → Ep', msg: S.carrera && S.roz ? fraseRozCarrera() : i18n.t('Gana altura y pierde velocidad: la energía cinética se convierte en potencial.') + cola, eq: [S.roz ? balance : sumaEm] };
    }
    // Péndulo
    const hh = pend.height(), epEq = i18n.t('Ep = m·g·h = {m} · {g} · {h} = {e}', { m: f1(S.mp), g: f1(g(), S.lugar === 'luna' ? 2 : 1), h: f1(hh - S.hrefP, 2), e: uE(e.Ep) });
    if (vivo('vuelta', 3.2)) {
        if (S.ev.clavo && !S.aire) return { k: 'mismap', tag: i18n.t('¡MISMA ALTURA!'), col: CO.cam, tag2: tag2Roz,
            msg: i18n.t('El hilo se ha enganchado en el clavo y la bola describe un arco más pequeño, pero sube hasta la misma altura: la que marca su energía, no el camino.'), eq: [epEq] };
        if (S.aire) return { k: 'menos', tag: i18n.t('SUBE MENOS'), col: CO.cam, tag2: tag2Roz,
            msg: i18n.t('Cada vez sube un poco menos: la resistencia del aire ya ha pasado {q} de energía mecánica a térmica.', { q: uE(e.Q) }), eq: [balance] };
        return { k: 'extremo', tag: i18n.t('SE DA LA VUELTA'), col: CO.cam, tag2: tag2Roz,
            msg: i18n.t('En los extremos la bola se para un instante: no tiene energía cinética y toda su energía mecánica es potencial.'), eq: [epEq] };
    }
    if (Math.abs(pend.theta) < 0.06) {
        const vEq = i18n.t('v = √(2·g·Δh) = {v} m/s', { v: f1(Math.sqrt(2 * g() * Math.max(0, S.L * (1 - Math.cos(S.angEf * Math.PI / 180)) - hh)), 2) });
        return { k: 'fondop', tag: i18n.t('MÁXIMA VELOCIDAD'), col: CO.Ec, tag2: i18n.t('punto más bajo'),
            msg: i18n.t('En el punto más bajo la energía potencial es mínima y la cinética, máxima: la bola va más rápido que en ningún otro sitio.'), eq: [S.aire ? balance : vEq] };
    }
    const baja = pend.omega * pend.theta < 0;
    const cola = S.aire ? ' ' + i18n.t('El aire va pasando energía a térmica.') : '';
    if (baja) return { k: 'bajap', tag: i18n.t('BAJANDO'), col: CO.Ec, tag2: 'Ep → Ec', msg: i18n.t('La bola pierde altura y gana velocidad: la energía potencial se convierte en cinética.') + cola, eq: [S.aire ? balance : sumaEm] };
    return { k: 'subep', tag: i18n.t('SUBIENDO'), col: CO.Ep, tag2: 'Ec → Ep', msg: i18n.t('La bola gana altura y pierde velocidad: la energía cinética se convierte en potencial.') + cola, eq: [S.aire ? balance : sumaEm] };
}
function partir(txt, w, o) {
    const pal = txt.split(' '), out = []; let l = '';
    for (const p of pal) { const prueba = l ? l + ' ' + p : p; if (l && anchoT(prueba, o) > w) { out.push(l); l = p; } else l = prueba; }
    if (l) out.push(l);
    return out;
}
// Escala de las barras: de A (Ep negativa más baja posible) a B (lo más largo que puede ser una barra)
function escalaBarras(e) {
    const neg = Math.max(0, e.sh);       // Ep más negativa: en el punto más bajo, −m·g·href
    return { A: -neg, B: Math.max(e.Tot, e.Tot + neg, 1e-9) };
}
function dibujarPanel() {
    const P = LAY.panel, m = LAY.movil, st = estadoPanel(), e = energias();
    if (st.k !== S.tag) { S.tag = st.k; S.tagT0 = millis(); anunciar({ tag: st.k, txt: st.tag + '. ' + st.msg }); }
    tarjetaE(P.x, P.y, P.w, P.h, m ? 22 : 24, THEME.panelBg);
    const px = P.x + (m ? 18 : 24), Rr = P.x + P.w - (m ? 18 : 24), an = Rr - px;
    const fsT = m ? 16 : 17, tw = anchoT(st.tag, { fs: fsT, w: 700 }) + 34, sal = salto(S.tagT0);
    grupo({ x: px + tw / 2, y: P.y + 37, s: sal }, () => {
        if (THEME.fun) forma(R(-tw / 2 + 3, -15, tw, 36, 18), { f: INK });
        forma(R(-tw / 2, -18, tw, 36, 18), { f: st.col, s: INK, sw: 2.5 });
        T(0, 6, st.tag, { fs: fsT, w: 700, a: 'middle', c: INK });
    });
    if (st.tag2 && anchoT(st.tag2, { fs: 15, w: 600, sys: true }) < an - tw - 12) T(Rr, P.y + 43, st.tag2, { fs: 15, w: 600, c: THEME.mut, a: 'end', sys: true });
    const fs = m ? 17 : 18, lead = m ? 24 : 25;
    const lin = partir(st.msg, an, { fs, w: 500 });
    lin.forEach((l, i) => T(px, P.y + 86 + i * lead, l, { fs, w: 500, c: THEME.text }));
    // Las barras van ancladas abajo: no se mueven aunque el texto de arriba tenga más o menos líneas
    const eqLin = []; st.eq.forEach(q => partir(q, an, { fs: 16.5, w: 600 }).forEach(l => eqLin.push(l)));
    const ey0 = P.y + P.h - 22 - (eqLin.length - 1) * 24, ty = ey0 - (m ? 58 : 56);
    let by = ty - 3 * 28 - 4 - 10;
    forma(`M${px} ${by}H${Rr}`, { s: THEME.linea, sw: 1.4 }); by += 10;
    // barras: cinética, potencial, térmica y total apilada
    const bx = px + (m ? 96 : 104), bw = Rr - bx - (m ? 84 : 96), { A, B } = escalaBarras(e), esc = bw / (B - A), x0 = bx - A * esc;
    const filas = [['Cinética', e.Ec, CO.Ec, THEME.ecT], ['Potencial', e.Ep, CO.Ep, THEME.epT], ['Térmica', e.Q, CO.Q, THEME.qT]];
    filas.forEach(([n, v, c, ct], i) => {
        const yy = by + i * 28;
        T(px, yy + 18, i18n.t(n), { fs: 16, w: 600, c: ct });
        forma(R(bx, yy + 4, bw, 18, 9), { f: THEME.hundido, s: THEME.linea, sw: 1.2 });
        const w = Math.abs(v) * esc;
        if (w > 0.5) {
            const xa = v >= 0 ? x0 : x0 - w, ww = Math.max(12, w);
            forma(R(v >= 0 ? xa : x0 - ww, yy + 4, ww, 18, 9), { f: c, s: INK, sw: 1.8 });
            forma(R((v >= 0 ? xa : x0 - ww) + 6, yy + 7, Math.max(4, ww - 14), 3.5, 2), { f: '#fff', op: 0.35 });
        }
        T(Rr, yy + 19, uE(v), { fs: 16, w: 700, a: 'end', c: THEME.text });
    });
    T(px, ty + 21, i18n.t('Total'), { fs: 16, w: 700, c: THEME.text });
    forma(R(bx - 2, ty + 1, bw + 4, 28, 8), { f: INK });
    recortar(R(bx, ty + 3, bw, 24, 6), () => {
        forma(R(bx, ty + 3, bw, 24, 0), { f: THEME.hundido });
        let xd = x0;
        if (e.Ep < 0) forma(R(x0 + e.Ep * esc, ty + 3, -e.Ep * esc, 24, 0), { f: CO.Ep, op: 0.55 });
        [[Math.max(0, e.Ep), CO.Ep], [e.Ec, CO.Ec], [e.Q, CO.Q]].forEach(([v, c]) => { const w = v * esc; if (w > 0.5) forma(R(xd, ty + 3, w, 24, 0), { f: c }); xd += w; });
        if (e.Ep < 0) forma(`M${x0} ${ty + 3}v24`, { s: INK, sw: 2.4 });
    });
    const xEm = x0 + (Math.max(0, e.Ep) + e.Ec) * esc;
    if (e.Q > (B - A) * 0.004) forma(`M${xEm} ${ty + 1}v28`, { s: INK, sw: 2.4 });
    // raya entre la potencial y la cinética, para ver cómo se reparte la energía mecánica
    const xPc = x0 + Math.max(0, e.Ep) * esc;
    if (e.Ep > (B - A) * 0.004 && e.Ec > (B - A) * 0.004) forma(`M${xPc} ${ty + 3}v24`, { s: INK, sw: 2.2 });
    forma(R(bx, ty + 3, bw, 24, 6), { s: INK, sw: 2 });
    const xL = Math.max(bx + 40, Math.min(bx + bw - 40, (Math.min(x0, x0 + e.Ep * esc) + xEm) / 2));
    // dentro de cada tramo, su nombre (si cabe): así se ve cómo se reparte la energía mecánica
    void xL;
    const wP = Math.max(0, e.Ep) * esc, wC = e.Ec * esc;
    if (wP > 34) T(x0 + wP / 2, ty + 20.5, 'Ep', { fs: 15, w: 700, a: 'middle', c: INK });
    if (wC > 34) T(x0 + wP + wC / 2, ty + 20.5, 'Ec', { fs: 15, w: 700, a: 'middle', c: INK });
    T(Rr, ty + 21, uE(e.Tot), { fs: 16, w: 700, a: 'end', c: THEME.text });
    eqLin.forEach((l, i) => T(px, ey0 + i * 24, l, { fs: 16.5, w: 600, c: THEME.eqT }));
}

// ═════════ GRÁFICAS (siempre visibles, en papel) ═════════
function rango(lo, hi, n = 4) {
    if (hi - lo < 1e-6) hi = lo + 1;
    const bruto = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(bruto)));
    const paso = [1, 2, 2.5, 5, 10].map(k => k * p).find(s => s >= bruto - 1e-9);
    return { y0: Math.floor(lo / paso + 1e-9) * paso, y1: Math.ceil(hi / paso - 1e-9) * paso, dy: paso };
}
const CAPAS_GRAF = new Map();
function capaGrafica(x, y, w, h, clave0, pinta) {
    const pd = pixelDensity(), M = 8, clave = [clave0, w, h, temaActual(), pd, ESC_MOVIL].join('|');
    let c = CAPAS_GRAF.get(x + '|' + y);
    if (!c || c.clave !== clave) {
        const cv = c ? c.cv : document.createElement('canvas');
        cv.width = Math.ceil((w + 2 * M) * pd); cv.height = Math.ceil((h + 2 * M) * pd);
        const ctx = cv.getContext('2d');
        ctx.setTransform(pd, 0, 0, pd, (M - x) * pd, (M - y) * pd);
        CTX_FUERA = ctx;
        try { pinta(); } finally { CTX_FUERA = null; }
        c = { clave, cv }; CAPAS_GRAF.set(x + '|' + y, c);
        if (CAPAS_GRAF.size > 12) CAPAS_GRAF.delete(CAPAS_GRAF.keys().next().value);
    }
    drawingContext.drawImage(c.cv, x - M, y - M, w + 2 * M, h + 2 * M);
}
const numEje = (v, paso) => f1(+v.toFixed(4), paso >= 1 - 1e-9 ? 0 : paso >= 0.1 - 1e-9 ? 1 : 2);
// o = { tit, ud, ux, t0, t1, dt, y0, y1, dy, series: [{ pts, c, lab, w, disc, fino }], cursor }
function grafica(x, y, w, h, o, G) {
    const mv = LAY.movil && !G, L = x + (G ? 64 : 52), Rr = x + w - (G ? 24 : 18), Tp = y + (G ? 62 : mv ? 80 : 50), B = y + h - (G ? 34 : 26);
    const t0 = o.t0, X = (t) => L + (t - t0) / (o.t1 - t0) * (Rr - L), Y = (v) => B - (v - o.y0) / (o.y1 - o.y0) * (B - Tp);
    const fsE = G ? 15 : 13, fsL = G ? 16 : 14.5;
    const clave = [o.tit, o.ud, o.ux, t0, o.t1, o.dt, o.y0, o.y1, o.dy, G, o.series.map(s => s.lab + s.c + (s.disc ? 'd' : '')).join(',')].join('|');
    capaGrafica(x, y, w, h, clave, () => {
        papel(x, y, w, h);
        T(x + (G ? 22 : 16), y + (G ? 30 : 24), o.tit, { fs: G ? 19 : 15, w: 700, c: THEME.paperInk });
        let rej = '';
        const ti = Math.ceil(t0 / o.dt - 1e-9) * o.dt;
        for (let t = ti; t <= o.t1 + 1e-9; t += o.dt) rej += `M${X(t)} ${Tp}V${B}`;
        for (let v = o.y0; v <= o.y1 + 1e-9; v += o.dy) if (Math.abs(v) > 1e-9) rej += `M${L} ${Y(v)}H${Rr}`;
        forma(rej, { s: THEME.paperGrid, sw: 1 });
        if (o.y0 <= 1e-9 && o.y1 >= -1e-9) forma(`M${L} ${Y(0)}H${Rr}`, { s: THEME.ejePapel, sw: 1.8 });
        const saltoX = (Rr - L) / ((o.t1 - t0) / o.dt) < (G ? 40 : 34) ? 2 : 1;
        for (let t = ti, i = 0; t <= o.t1 + 1e-9; t += o.dt, i++) if (t < o.t1 - o.dt * 0.5 && i % saltoX === 0) T(X(t), B + (G ? 21 : 17), numEje(t, o.dt), { fs: fsE, a: 'middle', c: THEME.paperInk, sys: true });
        const saltoY = (B - Tp) / Math.round((o.y1 - o.y0) / o.dy) < (G ? 26 : 20) ? 2 : 1;
        for (let v = o.y0; v <= o.y1 + 1e-9; v += o.dy) if (Math.round((v - o.y0) / o.dy) % saltoY === 0) T(L - 7, Y(v) + (G ? 5 : 4), numEje(v, o.dy), { fs: fsE, a: 'end', c: THEME.paperInk, sys: true });
        T(Rr + 4, B + (G ? 21 : 17), o.ux, { fs: fsE, w: 700, a: 'end', c: THEME.paperInk, sys: true });
        T(L + 2, Tp - (G ? 10 : 8), o.ud, { fs: fsE, w: 600, c: THEME.paperInk, sys: true });
        let lx = Rr - (G ? 50 : mv ? 0 : 34); const yl = Tp - (G ? 14 : mv ? 32 : 12);
        o.series.slice().reverse().forEach(se => {
            if (!se.lab) return;
            const ww = anchoT(se.lab, { fs: fsL, w: 700, sys: true }) + 28; lx -= ww;
            forma(`M${lx} ${yl}h18`, { s: se.c, sw: se.disc ? 2.4 : 4, dash: se.disc ? [5, 4] : null });
            T(lx + 22, yl + letraLegible(fsL) * 0.36, se.lab, { fs: fsL, w: 700, c: se.c, sys: true });
        });
    });
    recortar(R(L - 6, Tp - 8, Rr - L + 12, B - Tp + 16, 0), () => {
        o.series.forEach(se => {
            const p = se.pts; if (!p.length) return;
            const paso = Math.max(1, Math.floor(p.length / 500));
            let d = '';
            for (let i = 0; i < p.length; i += paso) d += (d ? 'L' : 'M') + X(p[i][0]).toFixed(1) + ' ' + Y(p[i][1]).toFixed(1);
            const u = p[p.length - 1]; d += 'L' + X(u[0]).toFixed(1) + ' ' + Y(u[1]).toFixed(1);
            if (se.fino) { forma(d, { s: se.c, sw: 1.6, dash: [3, 4], op: 0.55 }); return; }
            if (!se.disc) forma(d, { s: INK, sw: 7, lj: 'round', op: 0.18 });
            forma(d, { s: se.c, sw: se.w || 3.4, lj: 'round', lc: 'round', dash: se.disc ? [7, 5] : null });
            if (!se.disc) circ_(X(u[0]), Y(u[1]), G ? 7 : 5, { f: se.c, s: INK, sw: 2 });
        });
    });
    if (o.cursor != null && o.cursor >= t0 && o.cursor <= o.t1) forma(`M${X(o.cursor)} ${Tp - 4}V${B}`, { s: THEME.cursor, sw: 2.6 });
}
const ventana = () => S.modo === 'montana' ? 8 : Math.max(2, Math.min(16, Math.round(2.4 * 2 * Math.PI * Math.sqrt(S.L / g()))));
function seriesGraficas() {
    const mon = S.modo === 'montana', mo = modelo(), e = energias(), k = mon ? 1000 : 1, W = ventana();
    const ud = mon ? 'E (kJ)' : 'E (J)', pierde = mon ? S.roz : S.aire;
    const t1 = Math.max(W, mo.t), t0 = t1 - W, dtT = rango(0, W, 5).dy;
    const H = S.hist.filter(q => q.t >= t0 - 0.05);
    const ser = (fx, conT) => {
        const s = [];
        if (pierde && conT) s.push({ pts: H.map(q => [fx(q), (q.Ec + q.Ep - e.sh + q.Q) / k]), c: THEME.paperInk, lab: '', disc: true, w: 2.4 });
        s.push({ pts: H.map(q => [fx(q), (q.Ec + q.Ep - e.sh) / k]), c: THEME.emS, lab: 'Em', w: 4 });
        s.push({ pts: H.map(q => [fx(q), (q.Ep - e.sh) / k]), c: THEME.epS, lab: 'Ep' });
        s.push({ pts: H.map(q => [fx(q), q.Ec / k]), c: THEME.ecS, lab: 'Ec' });
        if (pierde && conT) s.push({ pts: H.map(q => [fx(q), q.Q / k]), c: THEME.qS, lab: i18n.t('térmica') });
        return s;
    };
    const { A, B } = escalaBarras(e), ry = rango(A / k, B / k, 4);
    // fondo de E–x: la Ep que tendría en cada punto del camino
    let fondo;
    if (mon) { fondo = []; for (let i = 0; i <= 120; i++) { const xx = i / 2; fondo.push([xx, Math.min(ry.y1, (S.m * g() * (profileHeight(S.via, xx) - S.href)) / k)]); } }
    else {
        fondo = []; const Lr = S.L, r = Lr / 2, sg = S.lado, xm = Lr * Math.sin(S.angEf * Math.PI / 180);
        for (let i = 0; i <= 60; i++) {
            const xx = -xm + 2 * xm * i / 60, otro = Math.sign(xx) !== sg && S.clavo;
            if (otro && Math.abs(xx) > r) continue;
            const R_ = otro ? r : Lr, hh = R_ - Math.sqrt(Math.max(0, R_ * R_ - xx * xx));
            fondo.push([xx, Math.min(ry.y1, S.mp * g() * (hh - S.hrefP))]);
        }
    }
    const xr = mon ? { t0: 0, t1: 60, dt: 10 } : (() => { const q = rango(-S.L, S.L, 4); return { t0: q.y0, t1: q.y1, dt: q.dy }; })();
    const xAct = mon ? coaster.track.xAt(coaster.s) : pend.pos().x;
    return {
        g1: { tit: i18n.t('Energía frente al tiempo'), ud, ux: 't (s)', t0, t1, dt: dtT, ...ry, cursor: mo.t, series: ser(q => q.t, true) },
        g2: { tit: i18n.t('Energía frente a la posición'), ud, ux: 'x (m)', ...xr, ...ry, cursor: xAct,
            series: [{ pts: fondo, c: THEME.epS, lab: '', fino: true }].concat(ser(q => q.x, false)) },
    };
}
function zonasGraficas() {
    const Gz = LAY.graf, gap = 12, h = (Gz.h - gap) / 2;
    return { g1: { x: Gz.x, y: Gz.y, w: Gz.w, h }, g2: { x: Gz.x, y: Gz.y + h + gap, w: Gz.w, h } };
}
function dibujarGraficas() {
    const gs = seriesGraficas(), Z = zonasGraficas(), m = LAY.movil;
    if (m && S.zoom) { grafica(LAY.graf.x, LAY.graf.y, LAY.graf.w, LAY.graf.h, gs[S.zoom], true); return; }
    grafica(Z.g1.x, Z.g1.y, Z.g1.w, Z.g1.h, gs.g1); grafica(Z.g2.x, Z.g2.y, Z.g2.w, Z.g2.h, gs.g2);
    if (S.zoom && !m) {
        forma(`M0 ${SH}V24Q0 0 24 0H${SW - 24}Q${SW} 0 ${SW} 24V${SH}Z`, { f: THEME.panelBg });
        grafica(18, 18, SW - 36, SH - 36, gs[S.zoom], true);
    }
}
function colocarZoom() {
    if (!LAY) return;
    const Z = zonasGraficas(), m = LAY.movil;
    ['g1', 'g2'].forEach(k => {
        const b = $('zoom-' + k); if (!b) return;
        const z = m && S.zoom === k ? Z.g1 : Z[k];
        colocarSobreLienzo(b, { x: z.x + z.w - 40, y: z.y + 8, w: 28 }, CV_W, CV_H);
        b.hidden = !!(m && S.zoom && S.zoom !== k);
        b.setAttribute('aria-pressed', String(S.zoom === k));
        b.textContent = S.zoom === k && m ? '✕' : '⤢';
    });
    const c = $('zoom-cerrar');
    colocarSobreLienzo(c, { x: SW - 18 - 40, y: 26, w: 32 }, CV_W, CV_H);
    c.hidden = m || !S.zoom;
}
function ampliar(k) {
    S.zoom = S.zoom === k ? null : k;
    colocarZoom();
    const gs = seriesGraficas();
    anunciar({ tag: 'zoom-' + S.zoom + '-' + Date.now(), txt: S.zoom ? i18n.t('{g}, ampliada. Esc para volver.', { g: gs[k].tit }) : i18n.t('Gráfica de nuevo en su sitio.') });
}

// ═════════ BUCLE ═════════
// Pausa, paso, ritmo y Reiniciar van en la cabecera cuando caben (no gastan franja);
// en pantallas medianas y en el móvil vuelven a la fila de contexto.
function fraseRozCarrera() {
    return i18n.t('La pesada tiene más rozamiento, pero también más masa que frenar: las dos pierden la misma fracción de su energía.');
}

function colocarAcciones() {
    const acc = document.querySelector('.acciones-sim'), sup = document.querySelector('.barra-sup'), sus = document.querySelector('.barra-sus');
    const vias = document.querySelector('.carril.vias'), lug = document.querySelector('.carril.lugares');
    const desp = document.querySelector('.desplegables');
    if (window.matchMedia('(min-width: 1241px)').matches) {
        sup.insertBefore(desp, sup.querySelector('.modos').nextSibling);
        sup.insertBefore(acc, sup.querySelector('.botones-sup'));
        $('menu-via').appendChild(vias); $('menu-lugar').appendChild(lug);
    } else if (window.matchMedia('(min-width: 761px)').matches) {
        sus.prepend(desp); sus.appendChild(acc);
        $('menu-via').appendChild(vias); $('menu-lugar').appendChild(lug);
    } else {
        $('lab-via').after(vias); $('lab-lugar').after(lug);
        sus.appendChild(acc);
    }
    if (typeof windowResized === 'function') windowResized();
}
// Vía y Lugar como desplegables en la cabecera (≥1241 px): el carril de siempre hace de menú
function iniciarDesplegables() {
    [['btn-via', 'menu-via'], ['btn-lugar', 'menu-lugar']].forEach(([b, m]) => {
        const pop = iniciarPopover(b, m);
        $(m).addEventListener('click', (e) => { if (e.target.closest('.carril-btn')) { pop.cerrar(); $(b).focus(); } });
        $(m).addEventListener('keydown', (e) => {
            const bs = [...$(m).querySelectorAll('.carril-btn')], i = bs.indexOf(document.activeElement);
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); bs[(i + (e.key === 'ArrowDown' ? 1 : bs.length - 1)) % bs.length].focus(); }
        });
        $(b).addEventListener('click', () => { if (!$(m).hidden) ($(m).querySelector('[aria-checked="true"]') || $(m).querySelector('.carril-btn')).focus(); });
    });
}
function actualizarDesplegables() {
    const v = document.querySelector('[data-via][aria-checked="true"]'), l = document.querySelector('[data-lugar][aria-checked="true"]');
    if (v && $('actual-via').dataset.k !== S.via) { $('actual-via').innerHTML = v.innerHTML; $('actual-via').dataset.k = S.via; }
    if (l && $('actual-lugar').dataset.k !== S.lugar) { $('actual-lugar').innerHTML = l.innerHTML; $('actual-lugar').dataset.k = S.lugar; }
}

function setup() {
    if (document.fonts) { document.fonts.load('600 16px Fredoka'); document.fonts.load('700 16px Fredoka'); }
    calcularEscena();
    pixelDensity(1);
    const cv = createCanvas(CV_W, CV_H);
    cv.parent('canvas-container');
    cv.elt.setAttribute('role', 'img');
    cv.elt.setAttribute('aria-label', i18n.t('Escena: una montaña rusa en un parque al atardecer, con una vagoneta que baja y sube por la vía, una cinta métrica de alturas y la línea h = 0. En el otro modo, un péndulo de laboratorio con una bola de latón y un clavo opcional. A la derecha, las barras de energía cinética, potencial y térmica y dos gráficas. Los cambios importantes se leen en voz alta.'));
    frameRate(60);
    iniciarSelectorTema();
    iniciarEventos();
    cambiarModo('montana', true);
    fitCanvas();
    aplicarUrl();
    document.addEventListener('visibilitychange', () => { if (document.hidden) noLoop(); else loop(); });
    if (window.ResizeObserver) new ResizeObserver(colocarSello).observe($('escena'));
    window.addEventListener('resize', colocarSello);
    setTimeout(colocarSello, 50);
}
function draw() {
    actualizarTema(TEMA_PROPIO);
    vigilarRendimiento();
    clear();
    avanzar();
    const m = LAY.movil, E1 = LAY.esc;
    tarjetaE(E1.x, E1.y, E1.w, E1.h, m ? 22 : 24);
    const mundo = () => { if (S.modo === 'montana') dibujarMundoMontana(); else dibujarMundoPendulo(); };
    if (!m) {
        if (!S.zoom) recortar(`M0 24A24 24 0 0 1 24 0H${SW - 24}A24 24 0 0 1 ${SW} 24V${SH}H0Z`, () => { KT = 1; mundo(); });
        forma(`M0 ${SH}H${SW}`, { s: THEME.cardEdge, sw: 1.5 });
    } else {
        recortar(R(0, 0, LAY.mundo.w, LAY.mundo.h, 22), () => {
            grupo({ s: MOV.s }, () => grupo({ x: -MOV.x0, y: -MOV.y0 }, () => { KT = 1 / MOV.s * 0.62; mundo(); KT = 1; }));
            hudMovil();
        });
        tarjetaE(LAY.mandos.x, LAY.mandos.y, LAY.mandos.w, LAY.mandos.h, 22);
    }
    dibujarPanel();
    dibujarGraficas();
}

// ═════════ INTERFAZ ═════════
function marcar(sel, activo, attr = 'aria-checked') { document.querySelectorAll(sel).forEach(b => b.setAttribute(attr, String(activo(b)))); }
const unidad = (v, d, u) => f1(v, d) + ' ' + u;
function actualizarUI() {
    const b = document.body.classList;
    ['montana', 'pendulo'].forEach(k => b.toggle('modo-' + k, k === S.modo));
    marcar('[data-modo]', x => x.dataset.modo === S.modo, 'aria-selected');
    marcar('[data-via]', x => x.dataset.via === S.via);
    marcar('[data-lugar]', x => x.dataset.lugar === S.lugar);
    actualizarDesplegables();
    const sw = { 'sw-roz': S.roz, 'sw-vector': S.vector, 'sw-carrera': S.carrera, 'sw-aire': S.aire, 'sw-vector-p': S.vectorP, 'sw-clavo': S.clavo };
    Object.entries(sw).forEach(([id, v]) => $(id).setAttribute('aria-checked', String(v)));
    const sl = { 'sl-h0': S.h0, 'sl-v0': S.v0, 'sl-m': S.m, 'sl-mu': S.mu, 'sl-L': S.L, 'sl-ang': S.ang, 'sl-mp': S.mp, 'sl-b': S.b };
    Object.entries(sl).forEach(([id, v]) => { const el = $(id); if (+el.value !== v) el.value = v; pintarRelleno(el); });
    $('sl-mu').disabled = !S.roz; $('sl-b').disabled = !S.aire;
    $('sl-mu').closest('.sw-con-sl').classList.toggle('apagado', !S.roz);
    $('sl-b').closest('.sw-con-sl').classList.toggle('apagado', !S.aire);
    $('val-h0').textContent = S.s0 != null && coaster.track.key === S.via ? unidad(hSalida(), 1, 'm') : unidad(S.h0, 1, 'm');
    $('val-v0').textContent = unidad(S.v0Ef, 1, 'm/s');
    $('val-m').textContent = S.m + ' kg';
    $('val-mu').textContent = f1(S.mu, 2);
    $('val-L').textContent = unidad(S.L, 1, 'm');
    $('val-ang').textContent = Math.round(S.angEf) + '°';
    $('val-mp').textContent = unidad(S.mp, 1, 'kg');
    $('val-b').textContent = unidad(S.b, 2, 'kg/s');
    $('txt-carrera').textContent = i18n.t('Carrera: otra de {m} kg', { m: masaRival() });
}
function actualizarAvisos() {
    const av = $('aviso-v0'), lim = S.modo === 'montana' && S.v0Ef < S.v0 - 1e-9;
    av.hidden = !lim; $('topes-v0').hidden = lim;
    if (lim) av.textContent = i18n.t('Limitada a {v} m/s: con más saldría por el final de la vía.', { v: f1(S.v0Ef) });
    const aa = $('aviso-ang'), limA = S.clavo && S.ang > 60;
    aa.hidden = !limA; $('topes-ang').hidden = limA;
    if (limA) aa.textContent = i18n.t('Con el clavo, hasta 60°: más arriba el hilo se aflojaría.');
    actualizarUI();
}
function cambiarModo(md, forzar) {
    if (md === S.modo && !forzar) return;
    S.modo = md; S.zoom = null;
    reiniciarFisica();
    actualizarUI();
    rehacerComposicion();
    colocarSello();
}
function rehacerComposicion() {
    calcularEscena();
    if (typeof resizeCanvas === 'function' && document.querySelector('#canvas-container canvas')) resizeCanvas(CV_W, CV_H);
    fitCanvas();
}
function interruptor(id, fn) { $(id).addEventListener('click', () => { fn(); actualizarUI(); }); }
function deslizador(id, fn) { $(id).addEventListener('input', (e) => { fn(+e.target.value); actualizarUI(); }); }
function moverReferencia(d) {
    if (S.modo === 'montana') S.href = Math.max(-2, Math.min(20, S.href + d));
    else { const p = pasoRegla(Math.min(S.L, Math.max(0.55 * S.L, 1.15 * S.L * (1 - Math.cos(S.angEf * Math.PI / 180))))); S.hrefP = Math.round(Math.max(-0.15 * S.L, Math.min(0.75 * S.L, S.hrefP + d * p)) / p) * p; S.hrefP = +S.hrefP.toFixed(4); }
    S.refMovida = (S.modo === 'montana' ? S.href : S.hrefP) !== 0 ? modelo().t : null;
    S.tag = '';
    anunciar({ tag: 'ref-' + Date.now(), txt: i18n.t('Línea h = 0 movida: la energía potencial se mide desde ahí.') });
}
// Coordenadas del mundo a partir de un toque o del ratón
function aMundo(e) {
    const cv = document.querySelector('#canvas-container canvas'), r = cv.getBoundingClientRect();
    const ux = (e.clientX - r.left) / r.width * CV_W, uy = (e.clientY - r.top) / r.height * CV_H;
    if (!LAY.movil) return uy <= SH ? { x: ux, y: uy } : null;
    return uy <= LAY.mundo.h ? { x: ux / MOV.s + MOV.x0, y: uy / MOV.s + MOV.y0 } : null;
}
function queHay(p) {
    if (!p || S.zoom) return null;
    if (S.modo === 'montana') {
        const X = cx(coaster.track.xAt(coaster.s)), Y = cy(coaster.height());
        if (Math.hypot(p.x - X, p.y - (Y - 22)) < 42) return 'vagoneta';
        if (Math.abs(p.y - cy(S.href)) < 14 && p.x > 50) return 'cero';
    } else {
        const KP = KPend(), q = pend.pos();
        if (Math.hypot(p.x - (PX0 + q.x * KP), p.y - (PY0 + q.y * KP)) < 36) return 'bola';
        if (Math.abs(p.y - (PY0 + LPX - S.hrefP * KP)) < 14 && p.x > 140 && p.x < SW - 120) return 'cero';
    }
    return null;
}
function iniciarArrastre() {
    const cv = document.querySelector('#canvas-container canvas');
    cv.addEventListener('pointerdown', (e) => {
        const p = aMundo(e), k = queHay(p);
        if (!k) return;
        S.arrastre = k; cv.setPointerCapture(e.pointerId); cv.style.cursor = k === 'cero' ? 'ns-resize' : 'pointer'; e.preventDefault();
        moverArrastre(p);
    });
    cv.addEventListener('pointermove', (e) => {
        const p = aMundo(e);
        if (S.arrastre) { if (p) moverArrastre(p); return; }
        const k = queHay(p);
        cv.style.cursor = k === 'cero' ? 'ns-resize' : k ? 'pointer' : '';
    });
    const fin = () => {
        if (!S.arrastre) return;
        const k = S.arrastre; S.arrastre = null; cv.style.cursor = '';
        if (k === 'vagoneta' || k === 'bola') { reiniciarFisica(); anunciar({ tag: 'arr-' + Date.now(), txt: k === 'bola' ? i18n.t('Bola soltada a {a}°.', { a: Math.round(S.angEf) }) : i18n.t('Vagoneta soltada a {h} m.', { h: f1(hSalida() - S.href) }) }); }
        if (k === 'cero') moverReferencia(0);
    };
    cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
    cv.style.touchAction = 'pan-y';
}
function moverArrastre(p) {
    if (S.arrastre === 'vagoneta') {
        const x = Math.max(0, Math.min(60, (p.x - X0) / K)), h = (YH0 - p.y) / K;
        S.s0 = coaster.track.nearestS(x, h);
        S.h0 = Math.max(5, Math.min(30, Math.round(coaster.track.geom(S.s0).h * 2) / 2));
        coaster.reset(S.s0, 0); rival.reset(S.s0, 0);
        S.hist = []; S.estela = []; muestrear(true);
    } else if (S.arrastre === 'bola') {
        let th = Math.atan2(p.x - PX0, p.y - PY0);
        const tope = S.clavo ? 60 : 90;
        const deg = Math.max(5, Math.min(tope, Math.round(Math.abs(th) * 180 / Math.PI)));
        S.lado = th < 0 ? -1 : 1; S.ang = deg; S.angEf = deg;
        pend.reset(S.lado * deg * Math.PI / 180);
        S.hist = []; S.estela = []; muestrear(true);
    } else if (S.arrastre === 'cero') {
        if (S.modo === 'montana') S.href = Math.max(-2, Math.min(20, Math.round((YH0 - p.y) / K)));
        else {
            const KP = KPend(), pr = pasoRegla(Math.min(S.L, Math.max(0.55 * S.L, 1.15 * S.L * (1 - Math.cos(S.angEf * Math.PI / 180)))));
            S.hrefP = +(Math.round(Math.max(-0.15 * S.L, Math.min(0.75 * S.L, (PY0 + LPX - p.y) / KP)) / pr) * pr).toFixed(4);
        }
    }
    actualizarUI();
}
function iniciarEventos() {
    document.querySelectorAll('[data-modo]').forEach(b => b.addEventListener('click', () => cambiarModo(b.dataset.modo)));
    document.querySelectorAll('[data-via]').forEach(b => b.addEventListener('click', () => { S.via = b.dataset.via; S.s0 = null; reiniciarFisica(); }));
    document.querySelectorAll('[data-lugar]').forEach(b => b.addEventListener('click', () => { S.lugar = b.dataset.lugar; reiniciarFisica(); anunciar({ tag: 'lugar-' + S.lugar, txt: rotuloLugar() }); }));
    deslizador('sl-h0', v => { S.h0 = v; S.s0 = null; reiniciarFisica(); });
    deslizador('sl-v0', v => { S.v0 = v; reiniciarFisica(); });
    deslizador('sl-m', v => { S.m = v; reiniciarFisica(); });
    deslizador('sl-mu', v => { S.mu = v; aplicarRozamiento(); });
    deslizador('sl-L', v => { S.L = v; S.hrefP = 0; reiniciarFisica(); });
    deslizador('sl-ang', v => { S.ang = v; reiniciarFisica(); });
    deslizador('sl-mp', v => { S.mp = v; reiniciarFisica(); });
    deslizador('sl-b', v => { S.b = v; aplicarRozamiento(); });
    // El rozamiento se puede cambiar sin reiniciar: así se ve el efecto en marcha
    interruptor('sw-roz', () => { S.roz = !S.roz; aplicarRozamiento(); });
    interruptor('sw-aire', () => { S.aire = !S.aire; aplicarRozamiento(); });
    interruptor('sw-vector', () => { S.vector = !S.vector; });
    interruptor('sw-vector-p', () => { S.vectorP = !S.vectorP; });
    interruptor('sw-carrera', () => { S.carrera = !S.carrera; reiniciarFisica(); });
    interruptor('sw-clavo', () => { S.clavo = !S.clavo; reiniciarFisica(); });
    $('btn-reiniciar').addEventListener('click', reiniciar);
    $('check-pantalla').addEventListener('change', (e) => {
        try {
            if (e.target.checked && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
            else if (!e.target.checked && document.fullscreenElement) document.exitFullscreen();
        } catch (err) { /* nada */ }
    });
    ['g1', 'g2'].forEach(k => $('zoom-' + k).addEventListener('click', () => ampliar(k)));
    $('zoom-cerrar').addEventListener('click', () => { if (S.zoom) ampliar(S.zoom); });
    iniciarPopover('btn-ayuda', 'panel-ayuda');
    document.querySelectorAll('[data-reenvia]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); $(b.dataset.reenvia).click(); }));
    iniciarTransporte({ hueco: '#transporte', ritmos: [2, 1, 0.5, 0.25] });
    iniciarDesplegables();
    colocarAcciones(); window.matchMedia('(min-width: 1241px)').addEventListener('change', colocarAcciones); window.matchMedia('(min-width: 761px)').addEventListener('change', colocarAcciones);
    iniciarEnlaceClase({ ruta: 'energia-mecanica', parametros: parametrosClase, nota: notaClase });
    ayudaTeclado('panel-ayuda', [i18n.t('↑ ↓: subir o bajar la línea h = 0')]);
    iniciarArrastre();
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || focoEscribe(e)) return;
        if (e.key === 'Escape' && S.zoom && !document.querySelector('.panel-flotante:not([hidden]), .panel-retos:not([hidden])')) { ampliar(S.zoom); return; }
        if (e.target.closest('input, select, textarea, [role="radiogroup"], [role="tablist"]')) return;
        const fl = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0;
        if (fl && !e.target.closest('button')) { e.preventDefault(); moverReferencia(fl); }
        else if (e.key.toLowerCase() === 'r') reiniciar();
    });
    document.querySelectorAll('.carril[role="radiogroup"], .carril[role="tablist"]').forEach(grupo_ => {
        grupo_.addEventListener('keydown', (e) => {
            const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
            if (!paso) return;
            const bs = [...grupo_.querySelectorAll('.carril-btn')].filter(x => x.offsetParent), i = bs.indexOf(document.activeElement);
            if (i < 0) return;
            e.preventDefault(); const b = bs[(i + paso + bs.length) % bs.length]; b.focus(); b.click();
        });
    });
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => { fitCanvas(); colocarSello(); }); document.querySelectorAll('.barra-sup, .barra-sus').forEach(n => ro.observe(n)); }
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) $('check-pantalla').checked = false; setTimeout(() => { fitCanvas(); colocarSello(); }, 100); });
    document.querySelectorAll('.theme-opt').forEach(b => b.addEventListener('click', () => { try { localStorage.setItem('sim-energia-mecanica-tema', b.dataset.theme); } catch (e) { /* nada */ } }));
    const t = temaActual(), clave = { pizarra: 'dark', dia: 'light', marca: 'marca', contraste: 'contrast' }[t];
    document.querySelectorAll('.theme-opt').forEach(b => b.classList.toggle('active', b.dataset.theme === clave));
}

// ═════════ ENLACE PARA CLASE Y DIRECCIÓN CON AJUSTES ═════════
const num = (v) => String(v).replace('.', ',');
function parametrosClase(p) {
    if (S.lugar !== 'tierra') p.set('gravedad', S.lugar);
    if (S.modo === 'pendulo') {
        p.set('modo', 'pendulo');
        if (S.L !== 2) p.set('longitud', num(S.L));
        if (S.ang !== 45) p.set('angulo', num(S.ang));
        if (S.lado === 1) p.set('lado', 'derecha');
        if (S.mp !== 1) p.set('masa', num(S.mp));
        if (S.aire) { p.set('rozamiento', 'si'); if (S.b !== 0.1) p.set('b', num(S.b)); }
        if (S.vectorP) p.set('vector', 'si');
        if (S.clavo) p.set('clavo', 'si');
        if (S.hrefP) p.set('cero', num(S.hrefP));
    } else {
        if (S.via !== 'clasica') p.set('perfil', S.via);
        if (S.s0 != null) p.set('posicion', num(+coaster.track.xAt(S.s0).toFixed(1)));
        else if (S.h0 !== 25) p.set('altura', num(S.h0));
        if (S.v0) p.set('velocidad', num(S.v0));
        if (S.m !== 500) p.set('masa', String(S.m));
        if (S.roz) { p.set('rozamiento', 'si'); if (S.mu !== 0.05) p.set('mu', num(S.mu)); }
        if (S.vector) p.set('vector', 'si');
        if (S.carrera) p.set('carrera', 'si');
        if (S.href) p.set('cero', String(S.href));
    }
}
function notaClase(partes) {
    if (S.modo === 'pendulo') partes.push(i18n.t('el péndulo de {L} m soltado a {a}°', { L: f1(S.L), a: Math.round(S.angEf) }) + (S.clavo ? ', ' + i18n.t('con el clavo') : ''));
    else partes.push(i18n.t('la montaña rusa con salida a {h} m', { h: f1(S.s0 != null ? hSalida() : S.h0) }) + (S.carrera ? ', ' + i18n.t('con la carrera de masas') : ''));
    if (S.lugar !== 'tierra') partes.push(i18n.t('en {l}', { l: i18n.t(LUGARES[S.lugar]) }));
}
function aplicarUrl() {
    const si = (v) => ['1', 'si', 'sí', 'true'].includes(v);
    const n = (v) => parseFloat(String(v).replace(',', '.'));
    const sw = (id, campo) => (v) => { if (si(v) !== S[campo]) $(id).click(); };
    const fija = (id) => (v) => { const x = n(v), el = $(id); if (!isFinite(x)) return; el.value = String(x); el.dispatchEvent(new Event('input', { bubbles: true })); };
    aplicarParametrosUrl({
        tema:       (v) => { const k = { simulaciencia: 'marca', marca: 'marca', claro: 'light', oscuro: 'dark', contraste: 'contrast' }[v]; const b = k && document.querySelector(`.theme-opt[data-theme="${k}"]`); if (b) b.click(); },
        modo:       (v) => { const k = { montana: 'montana', 'montaña': 'montana', 'montana-rusa': 'montana', 'montaña-rusa': 'montana', pendulo: 'pendulo', 'péndulo': 'pendulo' }[v]; if (k) cambiarModo(k); },
        perfil:     (v) => { const b = document.querySelector(`[data-via="${v}"]`); if (b) b.click(); },
        via:        (v) => { const b = document.querySelector(`[data-via="${v}"]`); if (b) b.click(); },
        gravedad:   (v) => { const b = document.querySelector(`[data-lugar="${v.replace('ú', 'u')}"]`); if (b) b.click(); },
        lugar:      (v) => { const b = document.querySelector(`[data-lugar="${v.replace('ú', 'u')}"]`); if (b) b.click(); },
        altura:     fija('sl-h0'),
        posicion:   (v) => { const x = n(v); if (!isFinite(x) || S.modo !== 'montana') return; const xx = Math.max(0, Math.min(60, x)); S.s0 = coaster.track.nearestS(xx, profileHeight(S.via, xx)); S.h0 = Math.max(5, Math.min(30, Math.round(coaster.track.geom(S.s0).h * 2) / 2)); reiniciarFisica(); },
        velocidad:  fija('sl-v0'),
        masa:       (v) => fija(S.modo === 'pendulo' ? 'sl-mp' : 'sl-m')(v),
        longitud:   fija('sl-L'),
        lado:       (v) => { S.lado = v === 'derecha' ? 1 : -1; reiniciarFisica(); },
        angulo:     fija('sl-ang'),
        rozamiento: (v) => { if (si(v) !== S.roz) $('sw-roz').click(); if (si(v) !== S.aire) $('sw-aire').click(); },
        aire:       sw('sw-aire', 'aire'),
        mu:         fija('sl-mu'),
        b:          fija('sl-b'),
        vector:     (v) => { if (si(v) !== S.vector) $('sw-vector').click(); if (si(v) !== S.vectorP) $('sw-vector-p').click(); },
        carrera:    sw('sw-carrera', 'carrera'),
        clavo:      sw('sw-clavo', 'clavo'),
        cero:       (v) => { const x = n(v); if (!isFinite(x)) return; if (S.modo === 'montana') S.href = Math.max(-2, Math.min(20, Math.round(x))); else S.hrefP = Math.max(-0.15 * S.L, Math.min(0.75 * S.L, x)); },
        ritmo:      TIEMPO.ui.urlParam.ritmo,
        pausa:      TIEMPO.ui.urlParam.pausa,
        retos:      (v) => { if (si(v)) abrirRetos(); },
    });
}

// ═════════ SELLO simulaciencia.es ═════════
function colocarSello() {
    const a = document.querySelector('.sc-sello'), esc = $('escena');
    if (!a || !esc) return;
    const panel = a.offsetParent || esc.parentElement;
    const re = esc.getBoundingClientRect(), rp = panel.getBoundingClientRect();
    const libre = rp.right - re.right, alto = a.offsetHeight || 22, largo = a.offsetWidth || 130;
    if (!esMovil() && libre >= alto + 12) {
        a.classList.add('sc-vertical');
        const cxs = re.right - rp.left + Math.min(libre / 2, 8 + alto / 2);
        const cys = re.top - rp.top + re.height * 0.62;
        Object.assign(a.style, { left: (cxs - largo / 2) + 'px', top: (cys - alto / 2) + 'px', right: 'auto', bottom: 'auto', transform: 'rotate(-90deg)' });
    } else {
        a.classList.remove('sc-vertical');
        ['left', 'top', 'right', 'bottom', 'transform'].forEach(k => { a.style[k] = ''; });
    }
}

// Ajuste propio (como en Arquímedes): deja 14 px abajo en vez de 40 para que la escena
// ocupe el hueco inferior de la ventana. Sustituye al de arranque-comun.js.
function ajustarEscena(cv) {
    if (ESC_MOVIL || esApaisadoBajo()) { encajarEscena(cv, CV_W, CV_H, ESC_MOVIL); return; }   // móvil y móvil girado (vistas): el común
    const esc = document.getElementById('escena'), main = esc.parentElement, cs = getComputedStyle(main);
    const w = main.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const top = esc.getBoundingClientRect().top + window.scrollY;
    const s = Math.max(0.2, Math.min(w / CV_W, (window.innerHeight - top - 14) / CV_H));
    esc.style.width = Math.floor(CV_W * s) + 'px';
    esc.style.setProperty('--u', s + 'px');
    cv.style.width = '100%'; cv.style.height = 'auto';
}

// ── Móvil girado (escena-comun v1.6) ─────────────────────────────
// Lo principal, entero y grande; lo demás, en pestañas (rectángulos en unidades del lienzo de escritorio)
window.LETRA_APAISADO = true;
const MANDOS_LADO = ['mandos-montana', 'mandos-pendulo'];   // en el móvil girado, los mandos de debajo de la escena van a la columna izquierda
window.VISTAS_APAISADO = [
    { nombre: 'Experimento', x: 0, y: 0, w: 884, h: 500, mandos: MANDOS_LADO },
    { nombre: 'Explicación', x: 888, y: 0, w: 442, h: 352, mandos: MANDOS_LADO },
    { nombre: 'Gráficas', x: 888, y: 352, w: 442, h: 328, mandos: MANDOS_LADO },
];
