const frasesDefault = [
    "❤️",
    "TQM!"
];

export function initFrases({ container, state, frases = frasesDefault }) {
    if (!container || !state) return () => {};

    const crearFrase = (x, y) => {
        const frase = document.createElement("div");
        frase.className = "frase";
        frase.textContent = frases[Math.floor(Math.random() * frases.length)];

        frase.style.left = `${x}px`;
        frase.style.top = `${y}px`;
        frase.style.transform = "translate(-50%, -50%)";

        container.appendChild(frase);
        setTimeout(() => frase.remove(), 4500);
    };

    const manejarClick = (event) => {
        if (!state.puedeMostrarFrases()) return;

        const target = event.target;
        if (target && target.id === "corazon") return;

        crearFrase(event.clientX, event.clientY);
    };

    document.body.addEventListener("click", manejarClick);

    return () => document.body.removeEventListener("click", manejarClick);
}
