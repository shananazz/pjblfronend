function applyJob(jobName) {
    document.getElementById("popup").style.display = "block";
    document.getElementById("job-title").textContent = "Lamaran untuk: " + jobName;
    document.getElementById("job-form").style.display = "block";
    document.getElementById("success-msg").style.display = "none";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

window.onclick = function(event) {
    const popup = document.getElementById("popup");
    if (event.target === popup) {
        popup.style.display = "none";
    }
}

document.getElementById("job-form").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("job-form").style.display = "none";
    document.getElementById("success-msg").style.display = "block";
});
