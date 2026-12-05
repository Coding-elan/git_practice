
const button = document.querySelector("#hello");
const heading = document.querySelector("h1");

if (button && heading) {
    button.addEventListener("click", () => {
        heading.textContent = "Hello, Developer!";
    });
}

// Theme toggle
const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        themeToggle.textContent = isLight
            ? "Dark mode"
            : "Light mode";
    });
}
