import "./styles/overlay.css";
import "./styles/letras.css";
import "./styles/corazon.css";
import "./styles/particulas.css";

import { createFrasesState } from "./modules/app.js";
import { initFrases } from "./modules/frases.js";
import { initParticulas } from "./modules/particulas.js";
import { initCorazon } from "./modules/corazon.js";
import { reproducirLetra } from "./modules/derecha.js";

const frasesState = createFrasesState(true);

function bootstrap() {
    const overlayEl = document.getElementById("overlay");
    const particulasEl = document.getElementById("particulas");
    const fraseContainer = document.getElementById("frase-container");
    const heartEl = document.getElementById("corazon");
    const mensajeDerechaEl = document.getElementById("mensaje-derecha");
    const mensajeOverlayEl = document.getElementById("mensaje-derecha-overlay");
    const audioEl = document.getElementById("audio-musica");

    initFrases({ container: fraseContainer, state: frasesState });
    initParticulas({ container: particulasEl });

    initCorazon({
        heartEl,
        overlayEl,
        audioEl,
        mensajeDerechaEl,
        bloquearFrases: frasesState.bloquear,
        desbloquearFrases: frasesState.desbloquear,
        onStartLetra: () => reproducirLetra({
            heartEl,
            particulasEl,
            overlayEl,
            mensajeDerechaEl,
            mensajeOverlayEl
        })
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
} else {
    bootstrap();
}
