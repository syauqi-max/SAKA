// Menentukan kredensial yang valid
const VALID_USERNAME = "SAKA";
const VALID_PASSWORD = "479";

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", function (event) {
  // Mencegah form melakukan submit bawaan (refresh halaman)
  event.preventDefault();

  const enteredUsername = usernameInput.value.trim();
  const enteredPassword = passwordInput.value;

  // Cek kebenaran kredensial
  if (enteredUsername === VALID_USERNAME && enteredPassword === VALID_PASSWORD) {
    errorMessage.style.color = "#4BB543"; // Warna hijau untuk sukses
    errorMessage.textContent = "Login berhasil! Mengalihkan...";

    // Simulasi berpindah ke halaman berikutnya
    setTimeout(() => {
      window.location.href = "menu.html"; // Ganti dengan URL/halaman tujuan Anda
    }, 1000);
  } else {
    // Tampilkan pesan error jika username atau password salah
    errorMessage.style.color = "#ff4d4d"; // Warna merah
    errorMessage.textContent = "Username atau Password salah!";
    
    // Beri efek border merah pada input
    usernameInput.style.borderColor = "#ff4d4d";
    passwordInput.style.borderColor = "#ff4d4d";
  }
});

// Reset border saat pengguna mulai mengetik ulang
[usernameInput, passwordInput].forEach((input) => {
  input.addEventListener("input", () => {
    errorMessage.textContent = "";
    usernameInput.style.borderColor = "rgba(255, 255, 255, 0.1)";
    passwordInput.style.borderColor = "rgba(255, 255, 255, 0.1)";
  });
});