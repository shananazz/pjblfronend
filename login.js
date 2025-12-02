function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "12345") {
        localStorage.setItem("isLogin", "true");
        window.location.href = "index.html";
        return false;
    } else {
        alert("Username atau password salah!");
        return false;
    }
}
