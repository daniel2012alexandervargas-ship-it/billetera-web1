function login() {
  document.getElementById("login").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");

  new QRious({
    element: document.getElementById('qr'),
    value: 'EMP-123456',
    size: 150
  });
}

function usar() {
  alert("Beneficio activado ✔️");
}
