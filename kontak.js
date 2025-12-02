document.getElementById("contact-form").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("popup").style.display = "block";
    document.getElementById("contact-form").reset();
});

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

window.onclick = function(event) {
    const popup = document.getElementById("popup");
    if (event.target === popup) {
        popup.style.display = "none";
    }
};
