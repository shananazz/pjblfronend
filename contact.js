function kirimForm(event) {
    event.preventDefault();

    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let pesan = document.getElementById("pesan").value.trim();

    if (nama === "" || email === "" || pesan === "") {
        alert("Harap isi semua field!");
        return false;
    }

    // Tampilkan popup sukses
    document.getElementById("popup").style.display = "flex";

    // Bersihkan form
    document.getElementById("nama").value = "";
    document.getElementById("email").value = "";
    document.getElementById("pesan").value = "";
}

function tutupPopup() {
    document.getElementById("popup").style.display = "none";
}
