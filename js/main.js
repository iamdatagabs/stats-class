/* A Meta é o Método — Morgenstern Passos
   Links dos formulários de inscrição. */
const FORM_LINKS = {
  estatistica: "https://script.google.com/macros/s/AKfycbyLQFQSVKYdMJxpqBrjvXqlZsTRn0RAL15m4tEqmdT6YJyColAgYOotRAp8urY1LKAU/exec",
  probabilidade: "",
  prato: ""
};

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  }));
}

const formNote = document.getElementById("form-note");
document.querySelectorAll("[data-form]").forEach(link => {
  const key = link.dataset.form;
  const destination = FORM_LINKS[key];
  if (destination) {
    link.href = destination;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      if (formNote) {
        formNote.textContent = "O formulário deste curso ainda não foi conectado. Em breve, o link de inscrição estará disponível.";
        formNote.focus?.();
      }
      document.getElementById("lista-de-espera")?.scrollIntoView({ behavior: "smooth" });
    });
  }
});

const revealTargets = document.querySelectorAll(".course-card, .person, .principles > div");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach(element => element.classList.add("reveal"));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(element => observer.observe(element));
}