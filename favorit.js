function tampilkanFavorit() {
    let fav = JSON.parse(localStorage.getItem("favoritWisata")) || [];
    let container = document.getElementById("favoritList");

    if (fav.length === 0) {
        container.innerHTML = "<p style='text-align:center;'>Belum ada favorit 😔</p>";
        return;
    }

    container.innerHTML = "";

    fav.forEach((item, index) => {
        container.innerHTML += `
            <div class="card">
                <img src="${item.img}">
                <h3>${item.nama}</h3>
                <button onclick="window.location.href='${item.link}'">Detail</button>
                <button class="btn-hapus" onclick="hapusFavorit(${index})">Hapus</button>
            </div>
        `;
    });
}

function hapusFavorit(i) {
    let fav = JSON.parse(localStorage.getItem("favoritWisata")) || [];
    fav.splice(i, 1);
    localStorage.setItem("favoritWisata", JSON.stringify(fav));
    tampilkanFavorit();
}

tampilkanFavorit();
