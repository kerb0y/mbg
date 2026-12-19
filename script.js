/* Authenkixx: konfigurasi dan interaksi.
   Ganti nomor WhatsApp dan katalog di bawah ini. Kosongkan nomor bila belum siap:
   tombol WhatsApp akan menyalin template pesan, bukan membuka tautan mati. */
const CONFIG = {
  whatsappNumber: "6285155176647",
  instagram: "",      // contoh: "authenkixx"
  tiktok: ""
};

/* Katalog sementara dari daftar produk toko (20 Des 2026).
   Harga dan stok sengaja tidak ditampilkan di web: semua diarahkan ke WhatsApp. */
const PRODUCTS = [
  { name: "iPhone 17 Pro Silver 256GB Garansi On", condition: "second", tag: "Second · Garansi masih jalan", desc: "Unit silver 256GB dengan garansi yang masih aktif. Detail kondisi, battery health, dan kelengkapan kami kirim saat kamu tanya.", note: "Detail unit via WhatsApp", image: "assets/produk/iphone-17-pro-silver-256-garansi.jpg" },
  { name: "iPhone 17 Pro Silver Baru", condition: "baru", tag: "Baru", desc: "iPhone 17 Pro warna silver kondisi baru. Storage dan kelengkapan dikonfirmasi saat kamu tanya.", note: "Detail unit via WhatsApp", image: "assets/produk/iphone-17-pro-silver-new.jpg" },
  { name: "iPhone 17 Pro Silver Baru Segel", condition: "baru", tag: "Baru · Segel", desc: "Unit segel warna silver. Garansi mengikuti ketentuan unit dan distributornya, dijelaskan sebelum transaksi.", note: "Detail unit via WhatsApp", image: "assets/produk/iphone-17-pro-silver-segel.jpg" },
  { name: "iPhone 17 Sage 256GB Baru", condition: "baru", tag: "Baru · 256GB", desc: "Warna sage yang tidak pasaran, storage 256GB. Cocok untuk yang mau seri terbaru tanpa warna yang itu-itu saja.", note: "Detail unit via WhatsApp", image: "assets/produk/iphone-17-sage-256.jpg" },
  { name: "Samsung Galaxy S26 Ultra 256GB Silver Shadow", condition: "baru", tag: "Baru · 256GB", desc: "Flagship Samsung warna Silver Shadow untuk yang butuh kamera dan layar kelas atas di ekosistem Android.", note: "Detail unit via WhatsApp", image: "assets/produk/samsung-s26-ultra-256.jpg" },
  { name: "iPhone 17 Pro Max 256GB Baru Segel Cosmic Orange", condition: "baru", tag: "Baru · Segel · 256GB", desc: "Varian Pro Max warna Cosmic Orange, segel. Warna paling mencolok di seri 17, untuk yang memang mau tampil beda.", note: "Detail unit via WhatsApp", image: "assets/produk/iphone-17-pro-max-256-cosmic.jpg" },
  { name: "Huawei Pura 90s Pro Max 512GB Orange Ocean Segel", condition: "baru", tag: "Baru · Segel · 512GB", desc: "Storage lega 512GB warna Orange Ocean, kondisi segel. Tanya detail garansi dan kelengkapannya via WhatsApp.", note: "Detail unit via WhatsApp", image: "assets/produk/huawei-pura-90s-pro-max-512.jpg" },
  { name: "iPhone 16 128GB", condition: "second", tag: "Second · 128GB", desc: "iPhone 16 storage 128GB. Kondisi fisik, battery health, dan kelengkapan dicatat dan dikirim sebelum kamu memutuskan.", note: "Detail unit via WhatsApp", image: "assets/produk/iphone-16-128.jpg" }
];

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 5200);
}

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
    return true;
  } catch {
    showToast("Gagal menyalin otomatis. Pesannya: " + text);
    return false;
  }
}

/* WhatsApp: buka chat bila nomor terisi, salin template bila belum. */
function openWhatsApp(message) {
  const number = CONFIG.whatsappNumber.replace(/\D/g, "");
  if (number) {
    window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  } else {
    copyText(message, "Nomor WhatsApp belum diisi di script.js. Template pesannya sudah disalin, tinggal tempel ke chat Authenkixx.");
  }
}
document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-wa]");
  if (trigger) openWhatsApp(trigger.dataset.wa);
});

document.getElementById("salin-template").addEventListener("click", () => {
  copyText(
    "Halo Authenkixx, saya mau konsultasi iPhone. Budget saya sekitar Rp..., kebutuhan utama saya untuk ..., seri yang saya incar ...",
    "Template pesan tersalin. Tinggal lengkapi budget dan kebutuhanmu."
  );
});

/* Katalog: render, filter, dan pencarian. */
const listEl = document.getElementById("daftar-produk");
const emptyEl = document.getElementById("katalog-kosong");
const searchEl = document.getElementById("cari-seri");
let activeFilter = "semua";

function renderProducts() {
  const query = searchEl.value.trim().toLowerCase();
  const visible = PRODUCTS.filter((p) =>
    (activeFilter === "semua" || p.condition === activeFilter) &&
    p.name.toLowerCase().includes(query)
  );
  listEl.innerHTML = visible.map((p) => `
    <article class="product">
      ${p.image ? `<img class="product-photo" src="${(typeof PRODUCT_IMAGES !== "undefined" && PRODUCT_IMAGES[p.image]) || p.image}" alt="Foto produk ${p.name}" width="160" height="160" loading="lazy">` : ""}
      <div>
        <h3>${p.name}</h3>
        <p class="meta">${p.tag}</p>
      </div>
      <div class="desc-wrap">
        <p class="desc">${p.desc}</p>
        <p class="price">Harga dan ketersediaan: <span>tanya via WhatsApp</span></p>
        <p class="meta">${p.note}</p>
      </div>
      <button type="button" class="button button-dark"
        data-wa="Halo Authenkixx, saya mau tanya ${p.name} (${p.condition}). Stok, harga, dan kondisi unitnya bagaimana?">
        Tanya unit ini
      </button>
    </article>`).join("");
  emptyEl.hidden = visible.length > 0;
}
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => {
      b.classList.toggle("is-active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});
searchEl.addEventListener("input", renderProducts);
renderProducts();

/* Menu mobile */
const menuButton = document.querySelector(".menu-button");
const nav = document.getElementById("nav-utama");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  }
});

/* Opener: putar ulang tanpa memuat ulang halaman */
document.getElementById("putar-opener").addEventListener("click", () => {
  const frame = document.getElementById("opener");
  frame.contentWindow.postMessage({ type: "authenkixx:replay" }, "*");
  showToast("Opener diputar ulang.");
});

/* Reveal halus, hanya bila pengguna tidak meminta gerak dikurangi */
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const targets = document.querySelectorAll(".section-head, .ledger-rows li, .category, .steps li, .proof-list li");
  targets.forEach((el) => el.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((el) => observer.observe(el));
}

document.getElementById("tahun").textContent = new Date().getFullYear();
