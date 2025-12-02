function showDetail(place) {
    let title = "";
    let text = "";

    switch(place) {
        case "jp1":
            title = "Jatim Park 1";
            text = "Fasilitas: Wahana edukasi, waterboom, roller coaster";
            break;

        case "jp2":
            title = "Jatim Park 2";
            text = "Fasilitas: Museum Satwa, Batu Secret Zoo, Eco Green Park";
            break;

        case "jp3":
            title = "Jatim Park 3";
            text = "Fasilitas: Dino Park, Ice Age, Funtech Plaza";
            break;

        case "flora":
            title = "Flora Wisata San Terra";
            text = "Spot foto, taman bunga, cafe dan kuliner.";
            break;

        case "onsen":
            title = "The Onsen Hot Spring Resort";
            text = "Pemandian air panas, kuliner Jepang, pemandangan pegunungan.";
            break;

        case "stroberi":
            title = "Lumbung Stroberi";
            text = "Petik stroberi, kuliner olahan stroberi, area foto.";
            break;
    }

    document.getElementById("popup-title").innerText = title;
    document.getElementById("popup-text").innerText = text;
    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
function beliTiket(place) {
    switch(place) {
        case "jp1":
            window.open("https://www.traveloka.com/id-id/activities/indonesia/product/jawa-timur-park-1-tickets-2001975267658", "_blank");
            break;
        case "jp2":
            window.open("https://www.traveloka.com/id-id/activities/indonesia/product/jawa-timur-park-2-tickets-2001975267659", "_blank");
            break;
        case "jp3":
            window.open("https://www.traveloka.com/id-id/activities/indonesia/product/jawa-timur-park-3-tickets-2001975267660", "_blank");
            break;
        case "flora":
            window.open("https://www.traveloka.com/id-id/activities/indonesia/product/flora-wisata-san-terra-tickets-2001674367300", "_blank");
            break;
        case "onsen":
            window.open("https://www.traveloka.com/id-id/hotel/indonesia/the-onsen-resort-1080000", "_blank");
            break;
        case "stroberi":
            window.open("https://maps.app.goo.gl/YNJ2q4AsKRTFGzuW9", "_blank");
            break;
    }
}
