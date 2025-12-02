// Search console display
const searchInput = document.querySelector(".search input");

searchInput.addEventListener("keyup", function () {
    console.log("Searching:", searchInput.value);
});

// Alert contoh klik promo di navbar
function goPromo() {
    alert("Menu Promo diklik!");
}
document.getElementById("searchInput").addEventListener("keyup", function() {
    let input = this.value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(input)) {
            card.style.display = "block";   // tampil
        } else {
            card.style.display = "none";    // sembunyi
        }
    });
});
