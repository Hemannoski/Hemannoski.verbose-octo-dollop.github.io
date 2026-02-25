// Sélection des éléments
const cards = document.querySelectorAll(".centre-interet-card");
const modal = document.getElementById("modal");

const modalTitle = modal.querySelector(".modal-title");
const modalImage = modal.querySelector(".modal-image img");
const modalDescription = modal.querySelector(".modal-description");
const modalClose = modal.querySelector(".modal-close");

// Ouvrir le modal
cards.forEach(card => {
card.addEventListener("click", () => {
    const title = card.querySelector("h1").textContent;
    const description = card.querySelector(".passion-details").innerHTML;
    const image = card.querySelector("img");

    modalTitle.textContent = title;
    modalDescription.innerHTML = description;
    modalImage.src = image.src;
    modalImage.alt = image.alt;

    modal.style.display = "flex";
});
});

// Fermer le modal
modalClose.addEventListener("click", () => {
modal.style.display = "none";
});

// Fermer en cliquant hors du modal
modal.addEventListener("click", (e) => {
if (e.target === modal) {
    modal.style.display = "none";
}
});