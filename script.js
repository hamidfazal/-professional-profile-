// =====================================================
// Dr. Hamid Fazal Professional Profile
// Version 2
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.style.transition = "all 0.3s ease";
        });

    });

});
