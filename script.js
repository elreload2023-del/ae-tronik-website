// Ganti nomor di bawah dengan nomor WhatsApp resmi AE Tronik, format internasional tanpa + atau spasi.
const WHATSAPP_NUMBER = "GANTI_DENGAN_NOMOR_WA";
const WHATSAPP_MESSAGE = "Halo AE Tronik, saya ingin mengetahui informasi dan pendaftaran agen.";

const products = [
  { icon: "▣", name: "Pulsa", desc: "Pulsa berbagai operator seluler." },
  { icon: "◉", name: "Paket Data", desc: "Paket internet dan kuota data." },
  { icon: "☎", name: "Telepon & SMS", desc: "Produk komunikasi sesuai kebutuhan." },
  { icon: "ϟ", name: "Token PLN", desc: "Isi ulang listrik prabayar." },
  { icon: "▤", name: "Tagihan PPOB", desc: "Beragam kebutuhan pembayaran." },
  { icon: "◈", name: "Dompet Digital", desc: "Top up saldo uang elektronik." },
  { icon: "♢", name: "E-Money", desc: "Layanan uang elektronik." },
  { icon: "🎮", name: "Voucher Game", desc: "Produk voucher dan game digital." },
  { icon: "▣", name: "TV Prabayar", desc: "Produk hiburan digital." }
];

const grid = document.getElementById("productGrid");
grid.innerHTML = products.map(p => `
  <article class="product-card">
    <span class="product-icon" aria-hidden="true">${p.icon}</span>
    <div><h3>${p.name}</h3><p>${p.desc}</p></div>
  </article>`).join("");

document.querySelectorAll("[data-wa]").forEach(link => {
  if (/^\\d{9,15}$/.test(WHATSAPP_NUMBER)) {
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#kontak";
    link.addEventListener("click", e => {
      e.preventDefault();
      alert("Nomor WhatsApp AE Tronik belum diatur. Silakan isi WHATSAPP_NUMBER pada file script.js.");
    });
  }
});

const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
