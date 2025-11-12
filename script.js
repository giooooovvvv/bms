// Validasi sederhana
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  form.addEventListener("submit", (e) => {
    alert("Permintaan barang berhasil dikirim!");
    e.preventDefault(); // Hapus ini jika ingin submit ke server
  });
});
