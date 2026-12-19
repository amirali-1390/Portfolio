// Dark and light theme
const themeButton = document.getElementById("dark");
const sunIcon = document.querySelector(".sun");
const THEME_KEY = "theme";

function applyTheme(isLight) {
    document.body.classList.toggle("light", isLight);

    sunIcon?.classList.toggle("ri-moon-fill", isLight);
    sunIcon?.classList.toggle("ri-sun-fill", !isLight);

    document.querySelectorAll(".dark-logo").forEach((logo) => {
        logo.classList.toggle("hidden", !isLight);
    });
    document.querySelectorAll(".light-logo").forEach((logo) => {
        logo.classList.toggle("hidden", isLight);
    });
    [
        [".left-qoute", ".left-qoute-light"],
        [".right-qoute", ".right-qoute-light"],
        [".second-shape", ".second-shape-light"],
        [".contact-shape", ".contact-shape-light"],
        [".project-shape", ".project-shape-light"],
    ].forEach(([darkSelector, lightSelector]) => {
        document.querySelectorAll(darkSelector).forEach((el) => el.classList.toggle("hidden", isLight));
        document.querySelectorAll(lightSelector).forEach((el) => el.classList.toggle("hidden", !isLight));
    });
}
const savedTheme = localStorage.getItem(THEME_KEY);
applyTheme(savedTheme === "light");

themeButton?.addEventListener("click", () => {
    const isLight = !document.body.classList.contains("light");
    applyTheme(isLight);
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
});