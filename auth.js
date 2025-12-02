function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function register() {
    const username = document.getElementById("newUsername").value;
    const password = document.getElementById("newPassword").value;

    const users = getUsers();
    const exists = users.find(u => u.username === username);

    if (exists) {
        alert("Username sudah dipakai");
        return false;
    }

    users.push({ username, password });
    saveUsers(users);
    alert("Registrasi berhasil");
    window.location.href = "login.html";
    return false;
}

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const users = getUsers();
    const valid = users.find(u => u.username === username && u.password === password);

    if (valid) {
        localStorage.setItem("isLogin", "true");
        localStorage.setItem("currentUser", username);
        window.location.href = "index.html";
        return false;
    }

    alert("Username atau password salah");
    return false;
}

function logout() {
    localStorage.removeItem("isLogin");
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}
