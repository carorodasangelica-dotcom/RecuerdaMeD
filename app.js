// app.js
// --- Validación básica del formulario y registro del Service Worker ---

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const username = document.getElementById("username");
  const password = document.getElementById("password");
  const message = document.getElementById("loginMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    if (!username.value.trim()) {
      username.classList.add("is-invalid");
      isValid = false;
    } else {
      username.classList.remove("is-invalid");
      username.classList.add("is-valid");
    }

    if (!password.value.trim()) {
      password.classList.add("is-invalid");
      isValid = false;
    } else {
      password.classList.remove("is-invalid");
      password.classList.add("is-valid");
    }

    if (isValid) {
      message.innerHTML = `<div class="alert alert-success">Inicio de sesión exitoso (simulado).</div>`;
      form.reset();
      username.classList.remove("is-valid");
      password.classList.remove("is-valid");
    } else {
      message.innerHTML = `<div class="alert alert-danger">Por favor completa todos los campos.</div>`;
    }
  });

  // Registrar service worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("sw.js")
      .then(() => console.log("Service Worker registrado."))
      .catch((err) => console.error("Error SW:", err));
  }
});
