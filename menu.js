const menuButton = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

menuButton.addEventListener("click", function () {
    siteNav.classList.toggle("is-open");
    menuButton.classList.toggle("active");

    const isOpen = siteNav.classList.contains("is-open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Menü schließen" : "Menü öffnen"
    );
});

siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        menuButton.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Menü öffnen");
    });
});