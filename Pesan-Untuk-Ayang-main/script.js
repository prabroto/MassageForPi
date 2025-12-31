// Kalau sudah pernah memilih, otomatis kunci akses
if (
  localStorage.getItem("pilihan") === "yes" ||
  localStorage.getItem("pilihan") === "no"
) {
  window.location.href = "terkunci.html"; // halaman pesan kunci (opsional)
}

// ❌ Jika tidak lanjut
function tidakLanjut() {
  localStorage.setItem("pilihan", "no");
  window.location.href = "terimakasih.html";
}

function lanjut() {
  localStorage.setItem("pilihan", "yes");
  window.location.href = "galeri.html"; // buka galeri slideshow dulu
}
