# Energía Mecánica — Simulación Interactiva

Simulación para **Física y Química de ESO y Bachillerato** sobre la conservación y la degradación de
la energía mecánica: una vagoneta en una montaña rusa o un péndulo simple, con la energía cinética,
la potencial, la mecánica y el calor disipado en cada instante.

## Escena (rediseño de diciembre de 2026)

Escena dibujada con el módulo común de SimulaCiencia (plantilla v1.1): una montaña rusa en un parque
al atardecer y un péndulo de laboratorio, con un panel de energías (cinética, potencial, térmica y
total apilada) y dos gráficas ampliables (energía frente al tiempo y frente a la posición).

- **Montaña rusa:** tres vías (clásica, colina alta, valle en U), altura de salida (5–30 m),
  velocidad inicial (0–15 m/s, limitada con aviso para que la vagoneta no salga por el final de la
  vía), masa (100–1000 kg), rozamiento μ, vector velocidad y **carrera de masas** (otra vagoneta en
  una vía gemela). Se puede arrastrar la vagoneta.
- **Péndulo:** longitud (0,5–5 m), ángulo (5–90°; hasta 60° con el clavo, para que el hilo no se
  afloje), masa, resistencia del aire b, vector velocidad y **clavo** a media longitud (apagado al
  abrir). Se puede arrastrar la bola.
- En los dos: lugar (Tierra, Luna, Marte, Júpiter), **línea h = 0 arrastrable** (↑ ↓), pausa, paso a
  paso y ritmo 2, 1, ½, ¼, enlace para clase, retos y teclado.
- Momentos clave: ¡EMPATE!, ¡NO LLEGA! y ¡MISMA ALTURA!

Dirección con ajustes (fichas y enlace para clase): `modo`, `perfil`, `altura`, `posicion`,
`velocidad`, `masa`, `longitud`, `angulo`, `lado`, `gravedad`, `rozamiento`, `mu`, `b`, `aire`,
`vector`, `carrera`, `clavo`, `cero`, `ritmo`, `pausa`, `retos`, `tema`.

## Uso

Abre `index.html` en un navegador. No necesita instalación ni conexión: incluye
[p5.js](https://p5js.org/) en `js/vendor/`. Temas Pizarra, Día, SimulaCiencia y alto contraste (⚙).
Por ahora, solo en español (las traducciones llegan antes de publicar).

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Cabecera, fila de contexto, mandos sobre el lienzo, ayuda y retos |
| `css/escena-comun.css`, `js/escena-comun.js`, `js/arranque-comun.js`, `js/dibujo-comun.js`, `js/retos-comun.js` | Módulo común de las escenas (no se editan aquí) |
| `css/escena.css` | Lo propio de esta escena |
| `js/fisica.js` | Montaña rusa y péndulo (con clavo): integración, rozamiento y balance de energía |
| `js/dibujo.js` | Dibujos del boceto aprobado: parque, vía, vagoneta, laboratorio, péndulo |
| `js/escena.js` | Retícula, sucesos y momentos clave, panel de energías, gráficas, mandos y dirección |
| `js/retos.js` | Retos |
| `js/i18n.js` | Idioma de la interfaz |
| `js/estadisticas.js` | Recuento anónimo de visitas (GoatCounter, sin cookies) |

## Licencia

Código bajo licencia MIT (`LICENSE`); contenidos didácticos bajo CC BY-SA 4.0
(`LICENSE-CONTENT.md`). Forma parte de [SimulaCiencia](https://simulaciencia.es).
