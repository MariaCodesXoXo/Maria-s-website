const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let pos = window.scrollY + 150;
    links.forEach(link => {
        const sec = document.querySelector(link.getAttribute("href"));
        link.style.opacity =
            sec.offsetTop <= pos && sec.offsetTop + sec.offsetHeight > pos
                ? "1"
                : "0.6";
    });
});
