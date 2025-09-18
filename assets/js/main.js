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
});
