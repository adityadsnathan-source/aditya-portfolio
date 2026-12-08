
const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (finePointer.matches && !reduceMotion.matches) {

    const pointer = document.createElement("div");

    pointer.className = "tech-pointer";
    pointer.setAttribute("aria-hidden", "true");

    pointer.innerHTML = `
        <div class="pointer-ring"></div>
        <div class="pointer-inner"></div>
        <div class="pointer-dot"></div>
        <div class="crosshair-x"></div>
        <div class="crosshair-y"></div>
    `;

    document.body.appendChild(pointer);

    let mouseX = 0;
    let mouseY = 0;
    let x = 0;
    let y = 0;
    let started = false;

    document.addEventListener("pointermove", (e) => {

        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!started) {
            x = mouseX;
            y = mouseY;
            started = true;
        }

        pointer.style.opacity = "1";

        pointer.classList.toggle(
            "pointer-hover",
            Boolean(e.target.closest("a, button"))
        );

    });

    document.addEventListener("pointerleave", () => {
        pointer.style.opacity = "0";
    });

    document.addEventListener("pointerdown", () => {
        pointer.classList.add("pointer-click");
    });

    window.addEventListener("pointerup", () => {
        pointer.classList.remove("pointer-click");
    });

    function followPointer() {

        x += (mouseX - x) * 0.16;
        y += (mouseY - y) * 0.16;

        pointer.style.left = x + "px";
        pointer.style.top = y + "px";

        requestAnimationFrame(followPointer);
    }

    followPointer();
}
