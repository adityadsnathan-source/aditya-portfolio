
// =========================================
// 1. CURSOR SPOTLIGHT
// =========================================

const glow = document.getElementById("cursor-glow");

document.addEventListener("pointermove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// =========================================
// 2. ANIMATED PROFESSIONAL TITLES
// =========================================

const heading = document.querySelector(".hero h2");

const roles = [
    "Developer & AI Enthusiast",
    "Full Stack Developer",
    "Creative Problem Solver",
    "Deep Learning Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeText() {

    const current = roles[roleIndex];

    charIndex += deleting ? -1 : 1;

    heading.textContent =
        current.substring(0, charIndex) + "|";

    let speed = deleting ? 35 : 75;

    if (!deleting && charIndex === current.length) {
        deleting = true;
        speed = 1800;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeText, speed);
}

if (!reducedMotion) {
    typeText();
}


// =========================================
// 3. CREATE NEURAL PARTICLE SPHERE
// =========================================

const container = document.getElementById("orb-container");

const canvas = document.createElement("canvas");

container.appendChild(canvas);

const ctx = canvas.getContext("2d");

let width, height, radius;

function resize() {

    width = container.clientWidth;
    height = container.clientHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    radius = Math.min(width, height) * 0.32;
}

resize();

new ResizeObserver(resize).observe(container);


// Generate particles distributed over a sphere

const particles = [];
const count = 1000;

for (let i = 0; i < count; i++) {

    const phi = Math.acos(
        1 - 2 * (i + 0.5) / count
    );

    const theta = Math.PI * (3 - Math.sqrt(5)) * i;

    particles.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta)
    });
}


// =========================================
// 4. MOUSE INTERACTION
// =========================================

let mouseX = 0;
let mouseY = 0;

let rotationX = 0;
let rotationY = 0;

container.addEventListener("pointermove", (e) => {

    const rect = container.getBoundingClientRect();

    mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;

    mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

});

container.addEventListener("pointerleave", () => {
    mouseX = 0;
    mouseY = 0;
});


// =========================================
// 5. RENDER THE ANIMATED SPHERE
// =========================================

function animate(time) {

    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    rotationY += (mouseX - rotationY) * 0.035;
    rotationX += (mouseY - rotationX) * 0.035;

    const angle = reducedMotion
        ? 0
        : time * 0.00035 + rotationY;

    const tilt = 0.3 + rotationX * 0.5;

    // Central glow

    const gradient = ctx.createRadialGradient(
        cx, cy, 0,
        cx, cy, Math.max(radius * 1.5, 1)
    );

    gradient.addColorStop(0, "rgba(139,92,246,0.20)");
    gradient.addColorStop(1, "rgba(139,92,246,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Project the 3D particles into 2D

    particles.forEach((p) => {

        let x = p.x * Math.cos(angle)
            - p.z * Math.sin(angle);

        let z = p.x * Math.sin(angle)
            + p.z * Math.cos(angle);

        let y = p.y * Math.cos(tilt)
            - z * Math.sin(tilt);

        z = p.y * Math.sin(tilt)
            + z * Math.cos(tilt);

        const scale = 3 / (3.5 - z);

        const px = cx + x * radius * scale;
        const py = cy + y * radius * scale;

        const opacity = 0.15 + (z + 1) * 0.4;

        ctx.beginPath();

        ctx.arc(
            px, py,
            0.8 + scale * 0.65,
            0, Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(190,160,255,${opacity})`;

        ctx.fill();

    });

    // Orbital rings

    for (let i = 0; i < 2; i++) {

        ctx.save();

        ctx.translate(cx, cy);

        ctx.rotate(
            -0.55 + i * 1.1 +
            (reducedMotion ? 0 : time * 0.0001)
        );

        ctx.beginPath();

        ctx.ellipse(
            0, 0,
            Math.max(radius * 1.55, 1),
            Math.max(radius * 0.45, 1),
            0, 0, Math.PI * 2
        );

        ctx.strokeStyle = "rgba(167,139,250,0.45)";
        ctx.lineWidth = 1;

        ctx.stroke();

        ctx.restore();
    }

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
