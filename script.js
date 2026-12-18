const dataUser = [
    {
        username: "fiqri",
        password: "fiqri123"
    }
];

const form = document.getElementById("formlogin");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const user = dataUser.find(u => u.username === username && u.password === password);

    if (user) {
        document.getElementById("pesan").innerText = "Login berhasil!";
        document.getElementById("pesan").style.color = "green";
        window.location.href = "index.html"; // Redirect to index.html after successful login
    } else {
        document.getElementById("pesan").innerText = "Username atau password salah!";
        document.getElementById("pesan").style.color = "red";
    }
});