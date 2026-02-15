/* =========================
   Menú hamburguesa
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

function toggleMenu() {
  navMenu.classList.toggle("open");
}

menuToggle.addEventListener("click", toggleMenu);

/* =========================
   Scroll suave
========================= */

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    document.querySelector(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

/* =========================
   Filtro de proyectos
========================= */

function filterProjects(category) {
  const projects = document.querySelectorAll("#projects article");

  projects.forEach(project => {
    if (category === "all" || project.dataset.category === category) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });
}

/* =========================
   Lightbox para imágenes
========================= */

const images = document.querySelectorAll("#projects img");

const modal = document.createElement("div");
modal.classList.add("lightbox");
document.body.appendChild(modal);

images.forEach(image => {
  image.addEventListener("click", () => {
    modal.innerHTML = `<img src="${image.src}" alt="${image.alt}">`;
    modal.classList.add("active");
  });
});

modal.addEventListener("click", () => {
  modal.classList.remove("active");
});

/* =========================
   Validación de formulario
========================= */

const form = document.querySelector("form");

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (!name || !email || !message) {
    alert("Por favor, complete todos los campos.");
    return;
  }

  alert("Formulario enviado correctamente.");
  form.reset();
});