import { bloquearFrases, desbloquearFrases } from "./app.js";
import { reproducirLetra } from "./derecha.js";
const corazon = document.getElementById("corazon");
const overlay = document.getElementById("overlay");
const audioMusica = document.getElementById("audio-musica");
const mensajeDerecha = document.getElementById("mensaje-derecha");
let yaInicio = false;

function restablecerInteraccion() {
    yaInicio = false;
    corazon.classList.remove("activo");
    corazon.classList.remove("latido");
    mensajeDerecha.classList.remove("mostrar");
    overlay.style.setProperty("--vignette-start", "55%");
    overlay.style.setProperty("--vignette-end-alpha", "0.6");
    desbloquearFrases();
}

function latidoUnaVez() {
    corazon.classList.remove("latido");
    // fuerza reinicio de la animación
    void corazon.offsetWidth;
    corazon.classList.add("latido");
}

function tocarCorazon(e) {
    e.stopPropagation();
    if (yaInicio) {
        latidoUnaVez();
        return;
    }
    yaInicio = true;

    bloquearFrases();
    corazon.classList.add("activo");
    overlay.style.opacity = "1";

    // musica
    audioMusica.currentTime = 0;
    audioMusica.volume = 0.7;
    audioMusica.play();

    // intro
    mensajeDerecha.textContent = "♪♪♪";
    mensajeDerecha.classList.add("mostrar");

    // 30 segundos
    setTimeout(() => {
        mensajeDerecha.classList.remove("mostar");
        reproducirLetra();      
    }, 32000);
}

corazon.addEventListener("click", tocarCorazon);
corazon.addEventListener("touchstart", tocarCorazon);
audioMusica.addEventListener("ended", restablecerInteraccion);
corazon.addEventListener("animationend", (e) => {
    if (e.animationName === "latido") {
        corazon.classList.remove("latido");
    }
});
