const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const image = document.createElement("img");
image.className = "poem-image";
image.src = getField("image");
image.alt = getField("title");
image.loading = "lazy";
image.onerror = () => {
  image.style.display = "none";
};
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}
