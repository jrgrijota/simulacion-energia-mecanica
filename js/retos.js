// RETOS de la escena «Energía mecánica». Lo común está en js/retos-comun.js (crearRetos).
// Aquí solo van los retos; las condiciones que los cumplen están en js/escena.js. Sin álbum.
const RETOS_ESCENA = crearRetos({
    clave: 'simulaciencia-energia-mecanica-retos',
    retos: [
        { id: 'empate', txt: 'Echa una carrera entre dos vagonetas de distinta masa: ¿cuál llega antes al valle?', pista: 'Activa «Carrera».' },
        { id: 'nollega', txt: 'Haz que la vagoneta salga desde más arriba que la cima de 18 m y, aun así, no llegue a ella.', pista: 'Con rozamiento, parte de la energía mecánica pasa a térmica.' },
        { id: 'lenta', txt: 'Saliendo desde 25 m o más, haz que pase por el punto más bajo a menos de 10 m/s.', pista: 'Prueba en otro lugar.' },
        { id: 'masalto', txt: 'Consigue que la vagoneta suba más alto que el punto del que sale.', pista: 'Dale velocidad inicial.' },
        { id: 'cero', txt: 'Mueve la línea h = 0 y comprueba que la energía mecánica cambia de valor, pero sigue sin cambiar durante el viaje.', pista: 'Arrástrala o usa ↑ ↓.' },
        { id: 'clavo', txt: 'Pon el clavo en el péndulo y averigua a qué altura sube la bola por el otro lado.' },
        { id: 'aire', txt: 'Con resistencia del aire, espera a que el péndulo haya perdido la mitad de su energía mecánica.', pista: 'Prueba con b grande.' },
    ],
});
