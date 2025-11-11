// ====== 1️⃣ Défilement doux vers la section Projets ======
document.addEventListener("DOMContentLoaded", function () {
  const btnProjets = document.querySelector("#hero button");
  const sectionProjets = document.querySelector("#projects");

  if (btnProjets && sectionProjets) {
    btnProjets.addEventListener("click", () => {
      sectionProjets.scrollIntoView({ behavior: "smooth" });
    });
  }
});

// ====== 2️⃣ Validation du formulaire de contact ======
const form = document.querySelector("#contact form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Empêche l'envoi automatique

    const inputs = form.querySelectorAll("input[required]");
    let valid = true;

    inputs.forEach(input => {
      if (input.value.trim() === "") {
        input.style.borderColor = "red";
        valid = false;
      } else {
        input.style.borderColor = "green";
      }
    });

    if (valid) {
      alert("Merci pour votre message ! Je vous répondrai bientôt.");
      form.reset();
    } else {
      alert("Veuillez remplir tous les champs obligatoires.");
    }
  });
}

// ====== 3️⃣ Effet d’apparition (fade-in) sur les sections ======
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll("section").forEach(section => {
  observer.observe(section);
});
