export function initCorazon({
    heartEl,
    overlayEl,
    audioEl,
    mensajeDerechaEl,
    onStartLetra,
    bloquearFrases,
    desbloquearFrases
}) {
    if (!heartEl || !overlayEl || !audioEl || !mensajeDerechaEl) return () => {};

    let yaInicio = false;
    let timeoutLetra = null;

    const restablecerInteraccion = () => {
        yaInicio = false;
        heartEl.classList.remove("activo");
        heartEl.classList.remove("latido");
        mensajeDerechaEl.classList.remove("mostrar");
        overlayEl.style.setProperty("--vignette-start", "55%");
        overlayEl.style.setProperty("--vignette-end-alpha", "0.6");
        if (timeoutLetra) {
            clearTimeout(timeoutLetra);
            timeoutLetra = null;
        }
        if (desbloquearFrases) desbloquearFrases();
    };

    const latidoUnaVez = () => {
        heartEl.classList.remove("latido");
        // fuerza reinicio de la animación
        void heartEl.offsetWidth;
        heartEl.classList.add("latido");
    };

    const tocarCorazon = (e) => {
        e.stopPropagation();

        if (yaInicio) {
            latidoUnaVez();
            return;
        }

        yaInicio = true;
        if (bloquearFrases) bloquearFrases();

        heartEl.classList.add("activo");
        overlayEl.style.opacity = "1";

        audioEl.currentTime = 0;
        audioEl.volume = 0.7;
        audioEl.play().catch(() => {
            // algunos navegadores bloquean la reproducción automática; ignoramos el error
        });

        mensajeDerechaEl.textContent = "♪♪♪";
        mensajeDerechaEl.classList.add("mostrar");

        timeoutLetra = setTimeout(() => {
            mensajeDerechaEl.classList.remove("mostrar");
            if (onStartLetra) onStartLetra();
        }, 32000);
    };

    const handleAnimationEnd = (event) => {
        if (event.animationName === "latido") {
            heartEl.classList.remove("latido");
        }
    };

    heartEl.addEventListener("click", tocarCorazon);
    heartEl.addEventListener("touchstart", tocarCorazon, { passive: true });
    audioEl.addEventListener("ended", restablecerInteraccion);
    heartEl.addEventListener("animationend", handleAnimationEnd);

    return () => {
        heartEl.removeEventListener("click", tocarCorazon);
        heartEl.removeEventListener("touchstart", tocarCorazon, { passive: true });
        audioEl.removeEventListener("ended", restablecerInteraccion);
        heartEl.removeEventListener("animationend", handleAnimationEnd);
        restablecerInteraccion();
    };
}
