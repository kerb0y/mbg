# Authenkixx Website

Website brand Authenkixx, bisnis jual beli iPhone baru dan second. Hasil tes lima skill: antislop, antislop-ui, impeccable, bang-motion, cartoon-3d-short, dan humanizer-id. Laporan lengkapnya ada di `LAPORAN-5-SKILL.md`.

## Menjalankan

Buka `index.html` di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

Opener vertikal 9:16 ada di `opener.html` dan sudah terpasang di section campaign pada website. Tambahkan `?debug=1` untuk panel scrub saat review. Tekan R untuk mengulang dan Space untuk jeda.

## Struktur

- `index.html` struktur halaman
- `styles.css` sistem desain dan layout responsif
- `script.js` konfigurasi kontak, data katalog, filter, pencarian, dan interaksi
- `opener.html` motion graphic 10 detik format 9:16 dengan GSAP
- `LAPORAN-5-SKILL.md` laporan audit, storyboard iklan 3D, dan catatan copywriting

## Sebelum dipakai jualan

Isi placeholder berikut:

1. Nomor WhatsApp, handle Instagram, dan handle TikTok di bagian `CONFIG` pada `script.js`.
2. Katalog asli di `PRODUCTS` pada `script.js`, termasuk keputusan menampilkan harga atau tetap konfirmasi saat tanya.
3. Foto unit asli menggantikan ilustrasi hero di `index.html`.
4. Testimoni asli seizin pelanggan pada section bukti.
5. Area layanan pada footer.

Selama nomor WhatsApp kosong, tombol WhatsApp menyalin template pesan dan memberi tahu pengguna, jadi tidak ada tombol mati.
