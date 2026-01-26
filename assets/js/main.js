document.addEventListener("DOMContentLoaded", () => {
    AOS.init({
        duration: 1200,
        once: true,
    });

    const menuBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("closeBtn");
    const sideMenu = document.getElementById("sideMenu");

    menuBtn.addEventListener("click", () => {
        sideMenu.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        sideMenu.classList.remove("active");
    });

    const canvas = document.getElementById("sakuraCanvas");
    const ctx = canvas.getContext("2d");

    let w, h;
    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const petals = Array.from({ length: 35 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 4 + Math.random() * 6,
        speed: 0.3 + Math.random(),
        sway: Math.random() * 2,
        angle: Math.random() * Math.PI,
    }));

    function draw() {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(235,188,189,0.8)";

        petals.forEach((p) => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            p.y += p.speed;
            p.x += Math.sin(p.angle) * p.sway * 0.3;
            p.angle += 0.01;

            if (p.y > h) {
                p.y = -10;
                p.x = Math.random() * w;
            }
        });

        requestAnimationFrame(draw);
    }

    draw();

    document.addEventListener("mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        document.querySelector(".hero-img").style.transform = `translate(${x}px, ${y}px)`;

        document.querySelector(".red-sun").style.transform = `translate(${x * 0.6}px, ${y * 0.6}px) scale(1.05)`;
    });
});
