/* Authenkixx: konfigurasi dan interaksi.
   Ganti nomor WhatsApp dan katalog di bawah ini. Kosongkan nomor bila belum siap:
   tombol WhatsApp akan menyalin template pesan, bukan membuka tautan mati. */
const CONFIG = {
  whatsappNumber: "6285155176647",
  instagram: "",      // contoh: "authenkixx"
  tiktok: ""
};

/* Placeholder katalog. Harga, stok, dan garansi sengaja tidak dikarang:
   status selalu "konfirmasi saat tanya" sampai data asli dimasukkan. */
const PRODUCTS = [
  { name: "iPhone 16 Pro", condition: "baru", tag: "Baru · Segel", desc: "Untuk yang mau kamera dan performa kelas atas, dan berencana pakai lama.", note: "Storage dan warna: konfirmasi stok" },
  { name: "iPhone 16", condition: "baru", tag: "Baru · Segel", desc: "Pilihan aman untuk pemakaian harian bertahun-tahun tanpa fitur yang mubazir.", note: "Storage dan warna: konfirmasi stok" },
  { name: "iPhone 15", condition: "baru", tag: "Baru · Segel", desc: "Seri yang masih sangat layak, biasanya lebih bersahabat di budget.", note: "Storage dan warna: konfirmasi stok" },
  { name: "iPhone 15 Pro", condition: "second", tag: "Second · Dicek per unit", desc: "Bodi titanium dan kamera pro dengan harga second. Kondisi tiap unit dicatat.", note: "Battery health dan minus: lihat catatan unit" },
  { name: "iPhone 14", condition: "second", tag: "Second · Dicek per unit", desc: "Value bagus untuk harian, foto, dan media sosial. Kelengkapan disebutkan apa adanya.", note: "Battery health dan minus: lihat catatan unit" },
  { name: "iPhone 13", condition: "second", tag: "Second · Dicek per unit", desc: "Pintu masuk ke iPhone yang masih kencang, asal kondisinya jelas sejak awal.", note: "Battery health dan minus: lihat catatan unit" }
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
      ${p.image ? `<img class="product-photo" src="${p.image}" alt="Foto produk ${p.name}" width="160" height="160" loading="lazy">` : ""}
      <div>
        <h3>${p.name}</h3>
        <p class="meta">${p.tag}</p>
      </div>
      <div class="desc-wrap">
        <p class="desc">${p.desc}</p>
        <p class="price">${p.price ? p.price : "Harga: <span>tanya stok hari ini</span>"}</p>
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
