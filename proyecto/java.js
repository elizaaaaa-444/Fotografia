// Animación de bienvenida
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// Mensaje formulario
const form = document.getElementById("contactForm");

if(form){
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Mensaje enviado correctamente 📸");
  });
}

// Efecto parallax simple
window.addEventListener("scroll", () => {
  const scroll = window.scrollY;
  const hero = document.querySelector(".hero");

  if(hero){
    hero.style.backgroundPositionY = scroll * 0.5 + "px";
  }
});
const cards = document.querySelectorAll(".card");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const closeBtn = document.querySelector(".close");

cards.forEach(card => {

  card.addEventListener("click", () => {

    const img = card.querySelector("img");

    modal.style.display = "block";
    modalImg.src = img.src;

    modalTitle.textContent = card.dataset.title;
    modalDescription.textContent = card.dataset.description;
  });

});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if(e.target == modal){
    modal.style.display = "none";
  }
});