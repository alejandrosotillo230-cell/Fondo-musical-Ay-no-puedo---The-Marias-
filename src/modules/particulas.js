export function initParticulas({ container, intervaloMs = 450 }) {
    if (!container) return () => {};

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotionQuery.matches) return () => {};

    const crearBurbuja = () => {
        const burbuja = document.createElement("div");
        burbuja.className = "burbuja";

        const size = 40 + Math.random() * 60;
        const left = Math.random() * 100;
        const startY = 100 + Math.random() * 20;
        const dur = 8 + Math.random() * 10;
        const rise = window.innerHeight + size * 2;

        burbuja.style.setProperty("--size", `${size}px`);
        burbuja.style.setProperty("--dur", `${dur}s`);
        burbuja.style.setProperty("--rise", `${rise}px`);
        burbuja.style.left = `${left}vw`;
        burbuja.style.top = `${startY}vh`;

        container.appendChild(burbuja);

        burbuja.addEventListener("pointerdown", (event) => {
            event.stopPropagation();
            burbuja.classList.add("explotar");
            burbuja.addEventListener("animationend", () => {
                burbuja.remove();
            }, { once: true });
        }, { once: true });

        burbuja.addEventListener("animationend", () => {
            burbuja.remove();
        });
    };

    const tick = () => {
        if (document.hidden) return;
        crearBurbuja();
    };

    const intervalId = setInterval(tick, intervaloMs);

    return () => clearInterval(intervalId);
}
