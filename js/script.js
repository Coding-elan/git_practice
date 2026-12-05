const button = document.querySelector("#hello");
const heading = document.querySelector("h1");

button.addEventListener("click", () => {
    heading.textContent = "Hello Developer!";
});