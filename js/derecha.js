const mensajeOverlay = document.getElementById("mensaje-derecha-overlay");
const mensajeDerecha = document.getElementById("mensaje-derecha");

export function reproducirLetra() {
    const corazon = document.getElementById("corazon");
    const particulas = document.getElementById("particulas");
    const overlay = document.getElementById("overlay");

    if (!document.getElementById("fx-simbolos-style")) {
        const style = document.createElement("style");
        style.id = "fx-simbolos-style";
        style.textContent = `
            @keyframes flotar-simbolo {
                0% { transform: translateY(0) scale(0.8); opacity: 0; }
                15% { opacity: 0.9; transform: translateY(-8vh) scale(1); }
                100% { transform: translateY(-38vh) scale(1.1); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    let intervaloSimbolos = null;

    const detenerSimbolos = () => {
        if (intervaloSimbolos) {
            clearInterval(intervaloSimbolos);
            intervaloSimbolos = null;
        }
        if (particulas) {
            particulas.style.opacity = "";
        }
    };

    const crearSimbolo = (simbolos) => {
        const simbolo = document.createElement("span");
        simbolo.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        simbolo.style.position = "fixed";
        simbolo.style.left = `${Math.random() * 100}vw`;
        simbolo.style.top = `${82 + Math.random() * 16}vh`;
        simbolo.style.fontSize = `${22 + Math.random() * 20}px`;
        simbolo.style.pointerEvents = "none";
        simbolo.style.zIndex = "1";
        simbolo.style.opacity = "0";
        simbolo.style.filter = "drop-shadow(0 0 6px rgba(255,255,255,0.5))";
        simbolo.style.animation = `flotar-simbolo ${2.8 + Math.random() * 2.2}s linear forwards`;
        document.body.appendChild(simbolo);
        simbolo.addEventListener("animationend", () => simbolo.remove(), { once: true });
    };

    const iniciarSimbolos = (simbolos) => {
        detenerSimbolos();
        if (particulas) {
            particulas.style.opacity = "0";
        }
        for (let i = 0; i < 8; i += 1) crearSimbolo(simbolos);
        intervaloSimbolos = setInterval(() => {
            crearSimbolo(simbolos);
            crearSimbolo(simbolos);
        }, 320);
    };

    const latidoAutomatico = () => {
        if (!corazon) return;
        corazon.classList.remove("latido");
        void corazon.offsetWidth;
        corazon.classList.add("latido");
    };

    let nivelVigneta = 0;

    const aplicarVigneta = () => {
        if (!overlay) return;
        const start = Math.max(25, 55 - (nivelVigneta * 8));
        const alpha = Math.min(0.92, 0.6 + (nivelVigneta * 0.12));
        overlay.style.setProperty("--vignette-start", `${start}%`);
        overlay.style.setProperty("--vignette-end-alpha", String(alpha));
    };

    const aumentarVigneta = () => {
        nivelVigneta += 1;
        aplicarVigneta();
    };

    const restaurarVigneta = () => {
        nivelVigneta = 0;
        if (!overlay) return;
        overlay.style.setProperty("--vignette-start", "55%");
        overlay.style.setProperty("--vignette-end-alpha", "0.6");
    };

    const secuencia = [
        { texto: "Ay, amor", duracion: 4500, overlay: true, overlayDuracion: 2250, latido: true }, 
        { texto: "Te fuiste sin decir adiós", duracion: 2500, latido: true },
        { texto: "Por favor", duracion: 4000, overlay: true, overlayDuracion: 2000, latido: true },
        { texto: "Vuelve con mi corazón", duracion: 3500, latido: true },
        { texto: "Tu boca está pintada en las estrellas", duracion: 3000, color: "#ffd86b", fxSimbolos: ["⭐", "✨", "💋"], latido: true },
        { texto: "Un color hermoso cantando 'Doncellas'", duracion: 3000, fxSimbolos: ["💋", "🎶", "🎵", "🎨"] },
        { texto: "Así es, amor", duracion: 3500, overlay: true, overlayDuracion: 1750 },
        { texto: "Es tan bonito y hecho pedazos", duracion: 3500, latido: true, vignetaIntensa: true },
        { texto: "♪♪♪", duracion: 15000 },
        { texto: "Ay, amor", duracion: 4500, fondo: true, overlay: true, overlayDuracion: 2250, latido: true },
        { texto: "No quiero verte en frente de otra Ibiza", duracion: 3500 },
        { texto: "Por favor", duracion: 4000, overlay: true, overlayDuracion: 2000, latido: true },
        { texto: "Bailando pasos en tus brazos, qué dolor", duracion: 3500, latido: true },
        { texto: "¿Que pasas más nunca me dejas en paz?", duracion: 3500, color: "#9b111e", vignetaIntensa: true, latido: true },
        { texto: "Llevo mil años amandote ya", duracion: 3500, color: "#9b111e", latido: true, vignetaIntensa: true },
        { texto: "No me puedo controlar, yo te tengo que borrar", duracion: 3500, color: "#9b111e", vignetaIntensa: true },
        { texto: "Fue tan bonito y hecho pedazos", duracion: 3500, vignetaIntensa: true }, 
        { texto: "♪♪♪", duracion: 30000 },
        { texto: "Lo siento", duracion: 8000, overlay: true, overlayDuracion: 5000, latido: true, vignetaIntensa: true },
        { texto: "♪♪♪", duracion: 25000 },
        { texto: "Pero el amor me tiene qué decir: ay no puedo.", duracion: 3500 }
    ];

    let tiempo = 0;
    secuencia.forEach(item => {
        // TEXTO PRINCIPAL (igual que siempre)
        setTimeout(() => {
            if (item.latido) latidoAutomatico();
            if (item.fxSimbolos) iniciarSimbolos(item.fxSimbolos);
            if (item.vignetaIntensa) aumentarVigneta();
            const colorActual = item.color || "white";
            const usarContorno = Boolean(item.color);
            mensajeDerecha.style.color = colorActual;
            mensajeOverlay.style.color = colorActual;
            mensajeDerecha.style.webkitTextStroke = usarContorno ? "1.2px rgba(255, 255, 255, 0.9)" : "";
            mensajeOverlay.style.webkitTextStroke = usarContorno ? "1px rgba(255, 255, 255, 0.85)" : "";
            mensajeDerecha.style.textShadow = usarContorno
                ? "0 0 3px rgba(255,255,255,0.9), 0 0 10px currentColor, 0 0 24px currentColor"
                : "";
            mensajeOverlay.style.textShadow = usarContorno
                ? "0 0 3px rgba(255,255,255,0.85), 0 0 8px currentColor, 0 0 20px currentColor"
                : "";
            mensajeDerecha.textContent = item.texto;
            mensajeDerecha.classList.add("mostrar");
        }, tiempo);
        setTimeout(() => {
            mensajeDerecha.classList.remove("mostrar");
            mensajeDerecha.style.color = "";
            mensajeOverlay.style.color = "";
            mensajeDerecha.style.webkitTextStroke = "";
            mensajeOverlay.style.webkitTextStroke = "";
            mensajeDerecha.style.textShadow = "";
            mensajeOverlay.style.textShadow = "";
            if (item.fxSimbolos) detenerSimbolos();
        }, tiempo + item.duracion);
        // OVERLAY (solo si se indica)
        if (item.overlay) {
            const inicioEco = tiempo + (item.duracion - item.overlayDuracion);
            setTimeout(() => {
                const colorActual = item.color || "white";
                mensajeOverlay.style.color = colorActual;
                mensajeOverlay.textContent = item.texto;
                mensajeOverlay.classList.add("mostrar");
            }, inicioEco);
            setTimeout(() => {
                mensajeOverlay.classList.remove("mostrar");
            }, tiempo + item.duracion);
        }
        tiempo += item.duracion + 500;
    });

    setTimeout(() => {
        detenerSimbolos();
        mensajeDerecha.style.color = "";
        mensajeOverlay.style.color = "";
        mensajeDerecha.style.webkitTextStroke = "";
        mensajeOverlay.style.webkitTextStroke = "";
        mensajeDerecha.style.textShadow = "";
        mensajeOverlay.style.textShadow = "";
        restaurarVigneta();
    }, tiempo + 100);
}
