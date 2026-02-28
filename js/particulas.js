const contenedor = document.getElementById("particulas");

function crearBurbuja() {
    if (!contenedor) return;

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

    contenedor.appendChild(burbuja);

    burbuja.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        burbuja.classList.add("explotar");
        burbuja.addEventListener("animationend", () => {
            burbuja.remove();
        }, { once: true });
    }, { once: true });

    burbuja.addEventListener("animationend", () => {
        burbuja.remove();
    });
}

const intervalo = 450;
setInterval(crearBurbuja, intervalo);
