// Fungsi Validasi Login (Menggunakan Struktur Percabangan If)
function validateLogin(event) {
  event.preventDefault();
  const emailInput = document.getElementById("loginEmail").value.trim();
  const passwordInput = document.getElementById("loginPassword").value.trim();
  const alertBox = document.getElementById("loginAlert");

  const registeredUsers = JSON.parse(
    localStorage.getItem("recruiten_users") || "[]",
  );
  const foundUser = registeredUsers.find(
    (u) => u.email === emailInput && u.password === passwordInput,
  );

  // Struktur Percabangan If untuk Validasi Login sesuai ketentuan UTS
  if (emailInput === "" || passwordInput === "") {
    showAlert(alertBox, "Email dan Password wajib diisi!", "danger");
  } else if (
    emailInput === "admin@recruiten.id" &&
    passwordInput === "admin123"
  ) {
    localStorage.setItem(
      "recruiten_logged_in",
      JSON.stringify({
        name: "Admin Recruiter",
        email: "admin@recruiten.id",
        role: "HR Administrator",
      }),
    );
    showAlert(
      alertBox,
      "Login berhasil! Mengalihkan ke Halaman Menu Utama...",
      "success",
    );
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 800);
  } else if (foundUser) {
    localStorage.setItem(
      "recruiten_logged_in",
      JSON.stringify({
        name: foundUser.name,
        email: foundUser.email,
        role: "Recruiter Member",
      }),
    );
    showAlert(
      alertBox,
      `Selamat datang kembali, ${foundUser.name}! Mengalihkan...`,
      "success",
    );
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 800);
  } else {
    showAlert(
      alertBox,
      "Email atau Password salah! Gunakan akun demo: admin@recruiten.id / admin123 atau daftar akun baru.",
      "danger",
    );
  }
}

function registerUser(event) {
  event.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const confirmPassword = document
    .getElementById("regConfirmPassword")
    .value.trim();
  const alertBox = document.getElementById("regAlert");

  if (name === "" || email === "" || password === "") {
    showAlert(alertBox, "Semua kolom wajib diisi!", "danger");
    return;
  }

  if (password.length < 6) {
    showAlert(alertBox, "Password minimal harus 6 karakter!", "danger");
    return;
  }

  if (password !== confirmPassword) {
    showAlert(alertBox, "Konfirmasi password tidak sesuai!", "danger");
    return;
  }

  const registeredUsers = JSON.parse(
    localStorage.getItem("recruiten_users") || "[]",
  );
  if (
    registeredUsers.some((u) => u.email === email) ||
    email === "admin@recruiten.id"
  ) {
    showAlert(
      alertBox,
      "Email sudah terdaftar! Silakan langsung login.",
      "warning",
    );
    return;
  }

  registeredUsers.push({ name, email, password });
  localStorage.setItem("recruiten_users", JSON.stringify(registeredUsers));

  showAlert(
    alertBox,
    "Registrasi berhasil! Mengalihkan ke Halaman Login...",
    "success",
  );
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1100);
}

function showAlert(el, msg, type) {
  if (!el) return;
  el.className = `alert alert-${type} rounded-3 py-2 px-3 small mt-3`;
  el.textContent = msg;
  el.classList.remove("d-none");
}

function checkAuth() {
  const user = JSON.parse(localStorage.getItem("recruiten_logged_in"));
  if (!user) {
    window.location.href = "login.html";
    return null;
  }
  return user;
}

function logout() {
  localStorage.removeItem("recruiten_logged_in");
  window.location.href = "login.html";
}
