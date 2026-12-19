#!/usr/bin/env node
/* Impor katalog dari ekspor Shopee Seller Centre / extension scraper.
   Pakai: node tools/catalog-import.mjs katalog.csv > products.json
   Kolom yang dikenali (Indonesia/Inggris): nama produk, harga, deskripsi,
   foto/gambar, stok, varian, kondisi. Kolom lain diabaikan. */
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) { console.error("Pakai: node tools/catalog-import.mjs <file.csv>"); process.exit(1); }

function parseCsv(text) {
  const rows = []; let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === "," || c === ";") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((v) => v.trim() !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((v) => v.trim() !== "")) rows.push(row);
  return rows;
}

const ALIASES = {
  name: ["nama produk", "product name", "title", "judul", "name", "produk"],
  price: ["harga", "price", "harga jual", "current price", "sale price"],
  desc: ["deskripsi", "description", "deskripsi produk", "product description"],
  image: ["foto", "gambar", "image", "image url", "photo", "thumbnail", "cover"],
  stock: ["stok", "stock", "jumlah stok", "inventory"],
  variant: ["varian", "variant", "variasi", "variation"],
  condition: ["kondisi", "condition"],
};

const rows = parseCsv(readFileSync(file, "utf8").replace(/^﻿/, ""));
if (rows.length < 2) { console.error("CSV kosong atau hanya header."); process.exit(1); }
const headers = rows[0].map((h) => h.trim().toLowerCase());
const col = {};
for (const [field, names] of Object.entries(ALIASES)) {
  col[field] = headers.findIndex((h) => names.some((n) => h === n || h.includes(n)));
}
if (col.name < 0) { console.error("Kolom nama produk tidak ditemukan. Header:", headers.join(" | ")); process.exit(1); }

const rupiah = (raw) => {
  const n = Number(String(raw).replace(/[^\d]/g, ""));
  return n > 0 ? "Rp" + n.toLocaleString("id-ID") : "";
};
const firstUrl = (raw) => (String(raw).match(/https?:\/\/\S+/) || [""])[0].replace(/["',]+$/, "");

const products = rows.slice(1).map((r) => {
  const get = (f) => (col[f] >= 0 ? (r[col[f]] || "").trim() : "");
  const name = get("name");
  const haystack = (name + " " + get("condition")).toLowerCase();
  const condition = /second|bekas|preloved|used/.test(haystack) ? "second" : "baru";
  const stock = get("stock");
  return {
    name,
    condition,
    tag: [condition === "baru" ? "Baru" : "Second", get("variant")].filter(Boolean).join(" · "),
    desc: get("desc").replace(/\s+/g, " ").slice(0, 280),
    price: rupiah(get("price")),
    image: firstUrl(get("image")),
    note: stock ? `Stok tercatat ${stock}, dikonfirmasi ulang saat kamu tanya.` : "Stok dan kondisi unit dikonfirmasi saat kamu tanya.",
  };
}).filter((p) => p.name);

console.log(JSON.stringify(products, null, 2));
console.error(`Berhasil: ${products.length} produk.`);
