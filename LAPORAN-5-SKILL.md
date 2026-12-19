# Tes 5 Skill: Website Authenkixx

Project ini adalah hasil tes lima skill sekaligus. Website-nya bisa langsung dijalankan: buka `index.html` di browser, atau jalankan server lokal sederhana dari folder ini. Kode terpisah rapi: `index.html` untuk struktur, `styles.css` untuk tampilan, `script.js` untuk data katalog dan interaksi, dan `opener.html` untuk motion graphic vertikal yang terpasang di dalam website.

Placeholder yang wajib diisi sebelum dipakai jualan sungguhan ada di bagian atas `script.js`: nomor WhatsApp, handle Instagram, dan handle TikTok. Selama nomor WhatsApp kosong, tombol WhatsApp menyalin template pesan ke clipboard dan memberi tahu pengguna, jadi tidak ada tombol mati. Harga, stok, battery health, dan garansi sengaja tidak dikarang. Semuanya ditandai sebagai data yang dikonfirmasi per unit.

---

## 1. Brand Website & Landing Page

Skill: **antislop** dan **antislop-ui** (mode during, diterapkan sambil membangun).

Arah desain yang ditetapkan sebelum menulis kode: halaman brand untuk pembeli iPhone yang waswas soal kondisi unit, dengan bahasa visual "lembar pemeriksaan", dial ENERGY 2, RHYTHM 3, MOTION 2. Artinya cukup berani untuk diingat, komposisi antar-section bervariasi, dan gerak dipakai untuk memandu perhatian, bukan memenuhi halaman.

Struktur yang terbangun: navbar dengan wordmark dan CTA, hero dengan visual iPhone dan kartu catatan kondisi, katalog dengan filter Baru/Second dan pencarian seri yang benar-benar bekerja, section keunggulan berbentuk baris ledger, kategori iPhone Baru dan iPhone Second sebagai dua panel kontras, section campaign berisi opener 9:16, cara pembelian tiga langkah plus template WhatsApp, section bukti yang jujur soal testimoni, FAQ spesifik produk, penutup, dan footer.

Tiga keputusan desain yang memberi identitas:

1. **Tanda × sebagai stempel pemeriksaan.** Huruf terakhir pada nama Authenkixx dijadikan motif utama: stempel "DICEK × DICATAT" di kartu kondisi, penanda baris keunggulan, pemisah ticker, sampai logo opener. Kalau logo diganti nama toko lain, desain ini langsung kehilangan alasannya. Itu uji identitas yang diminta antislop.
2. **Lembar cek sebagai bahasa visual, bukan kartu produk generik.** Katalog disusun sebagai daftar editorial bergaris seperti ledger, label data memakai IBM Plex Mono karena memang data pemeriksaan, dan kartu kondisi di hero meniru formulir QC dengan kolom yang jujur bertuliskan placeholder. Paletnya graphite, bone, dan satu aksen lime verifikasi yang hanya muncul di momen penting: CTA, status, dan stempel. Tidak ada gradien ungu-biru, tidak ada glow di mana-mana, tidak ada emoji pengganti ikon.
3. **Kejujuran dijadikan fitur desain.** Harga ditulis "tanya stok hari ini", testimoni tidak dikarang melainkan diganti daftar bukti yang bisa diminta pembeli, dan visual hero diberi label ilustrasi. Untuk bisnis yang menjual kepercayaan, pengakuan batas ini justru elemen konversinya.

Tipografi memakai Archivo dengan lebar variabel untuk judul yang tegas dan IBM Plex Mono khusus untuk label data. Keduanya dipilih karena karakternya, bukan karena default.

## 2. UI/UX Audit & Improvement

Skill: **impeccable** (audit teknis plus penilaian desain).

Catatan metode: audit dilakukan dari inspeksi kode dan perhitungan kontras. Screenshot render otomatis tidak berjalan karena tidak ada Chrome/Chromium di mesin ini, jadi penilaian visual di bawah ini tidak mengklaim hasil render yang tidak dilihat.

Skor sebelum perbaikan (skala 1 sampai 10):

| Aspek | Skor | Catatan |
|---|---|---|
| Visual hierarchy | 8 | Satu fokus per layar, judul besar, aksen hemat |
| Typography | 8 | Skala jelas, mono hanya untuk data |
| Spacing dan layout | 8 | Ritme section bervariasi, whitespace terstruktur |
| Color system | 9 | Token konsisten, kontras terhitung 8,69 sampai 15,73 banding 1 |
| User experience | 7 | Alur konsultasi jelas, tetapi CTA hilang saat scroll di mobile |
| Mobile responsiveness | 7 | Layout aman, tetapi aksi utama jauh dari jempol |
| Conversion optimization | 6 | Masalah terburuk, lihat di bawah |
| Brand consistency | 9 | Motif × dan ledger konsisten sampai ke opener |

Tiga masalah paling signifikan:

1. **CTA utama hilang di mobile.** Di layar kecil, setelah pengunjung scroll melewati hero dan membaca katalog, tombol untuk bertanya tidak terlihat lagi. Padahal seluruh model bisnisnya adalah konsultasi WhatsApp. Ini yang paling berpotensi membocorkan pembelian.
2. **Tombol WhatsApp bergantung pada nomor yang belum diisi.** Kalau diarahkan ke tautan kosong, tombol terpenting di halaman justru jadi tombol mati dan merusak kepercayaan yang sedang dibangun.
3. **Testimoni belum ada.** Section bukti sudah jujur, tetapi tetap terasa kosong sampai ada kutipan pelanggan asli seizin orangnya. Ini tidak bisa diperbaiki dengan desain, hanya dengan mengumpulkan testimoni sungguhan.

Perbaikan yang langsung diterapkan untuk masalah terburuk (nomor 1, sekalian nomor 2):

Sebelum: di mobile hanya ada CTA kecil di header. Begitu halaman di-scroll, tidak ada aksi yang terjangkau jempol, dan tombol WhatsApp belum punya perilaku cadangan.

Sesudah: ada bilah aksi cepat yang menempel di bawah layar khusus mobile, berisi "Katalog" dan "Tanya stok", dengan target sentuh 48px dan ruang aman di bawah halaman agar footer tidak tertutup. Tombol WhatsApp juga diberi perilaku cadangan: bila nomor belum diisi di `script.js`, pesan template disalin ke clipboard dan pengguna diberi tahu lewat toast, bukan dibiarkan menekan tombol mati.

```css
/* Sesudah, khusus layar <= 760px */
.mobile-cta{position:fixed;left:12px;right:12px;bottom:12px;z-index:55;
  display:grid;grid-template-columns:1fr 1.4fr;gap:8px;padding:8px;
  border-radius:999px;background:rgba(11,11,9,.94)}
.mobile-cta a,.mobile-cta button{min-height:48px}
```

```js
// Sesudah: tidak ada tombol mati
if (number) {
  window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(message));
} else {
  copyText(message, "Nomor WhatsApp belum diisi. Template pesannya sudah disalin.");
}
```

Alasan versi baru lebih baik: aksi yang menghasilkan penjualan selalu berada dalam jangkauan jempol di perangkat yang paling mungkin dipakai pembeli, dan tidak ada satu pun tombol di halaman yang tidak melakukan apa-apa. Skor conversion dan mobile naik masing-masing satu poin setelah perbaikan ini. Yang tersisa memang pekerjaan manusia: mengisi nomor, handle media sosial, dan testimoni asli.

Pemeriksaan lain yang lolos: semua anchor navbar menuju section yang ada, FAQ memakai elemen details yang bisa dioperasikan keyboard, fokus terlihat jelas, gerak menghormati prefers-reduced-motion, pencarian katalog punya empty state yang menawarkan jalan keluar, dan tidak ada statistik atau testimoni karangan.

## 3. Cinematic Website Motion & Animation

Skill: **bang-motion**.

Style brief opener: tema pemeriksaan unit premium, tiga kata sifatnya tenang, teliti, percaya diri. Palet graphite dan bone dari website, aksen lime verifikasi, font Archivo dan IBM Plex Mono yang sama dengan brand. Tanda tangan geraknya adalah stempel × yang mendarat lalu memberi ruang ke produk. Satu momen istimewanya adalah close-up modul kamera di detik 4,4 sampai 6,4. Format 9:16, durasi 10 detik, autoplay, loop, tanpa panel player. Tekan R untuk mengulang, Space untuk jeda, dan tambahkan `?debug=1` pada URL untuk panel scrub saat review.

Alur dan tekniknya:

- Detik 0,0 sampai 2,6, pembuka. Layar gelap bertekstur grain, sapuan cahaya melintas, stempel × mendarat dengan easing expo, lalu logo AUTHENKIXX terungkap huruf per huruf lewat mask reveal. Ini bukan teks yang sekadar fade in.
- Detik 2,6 sampai 4,4, produk masuk. Kamera mendorong maju sementara ponsel naik dan berputar membuka layarnya. Gerak dunia dan gerak objek berjalan bersamaan sehingga terasa parallax dan kedalaman, bukan slide yang berganti.
- Detik 4,4 sampai 6,4, close-up. Seluruh dunia diperbesar dan digeser menyusuri modul kamera, label data "Close-up × detail unit" muncul. Perubahan ukuran shot dari medium ke close-up adalah bahasa kamera, bukan napas zoom kecil.
- Detik 6,4 sampai 8,2, kamera mundur dan hasil pemeriksaan terisi satu per satu di layar ponsel: Face ID, kamera, baterai, minus fisik. Informasi baru dijawab respons visual baru.
- Detik 8,2 sampai 10, penutup. Ponsel mengecil memberi ruang, tagline "Dicek. Dicatat. Baru dijual." masuk dari blur menjadi tajam, lalu loop.

Seluruh animasi adalah fungsi murni dari timeline GSAP. Tidak ada pembacaan jam sistem dan tidak ada acak, jadi scrub akurat dan render frame demi frame akan menghasilkan gambar yang sama. Opener terpasang di website lewat iframe dan tombol "Putar ulang opener" mengirim pesan ke timeline-nya. Bila GSAP gagal dimuat atau pengguna meminta gerak dikurangi, opener menampilkan frame akhir yang statis dan tetap terbaca.

## 4. 3D Cartoon / Product Commercial Concept

Skill: **cartoon-3d-short**.

Konsepnya mengikuti gaya skill ini: karakter kartun 2D berkepala bean dengan garis tinta, hidup di dunia 3D berwarna yang dicat, kamera meluncur halus, tanpa caption di dalam video. Dua penyesuaian dari brief kamu: narasi memakai bahasa Indonesia, dan ceritanya iklan brand, bukan fakta sejarah. Durasi 60 detik, vertikal 1080x1920 pada 30 fps, ekspor akhir 1440x2560.

Judul: **Perjalanan Sebuah iPhone Menemukan Pemilik Barunya.**

Karakternya Kix, sebuah iPhone second yang bisa bicara lewat ekspresi layar. Ia bukan unit rusak yang dikasihani. Ia unit bagus yang cemas karena pernah dijual tanpa catatan, dan sekarang ingin dipilih karena kondisinya jelas. Pemilik barunya Rani, desainer lepas yang butuh kamera bagus untuk kerja tetapi budgetnya tidak sampai seri terbaru. Tokoh pendukungnya penjaga toko Authenkixx yang tenang dan tidak pernah memaksa.

Storyboard dan naskah per adegan:

**Adegan 1, detik 0 sampai 5, hook.** Visual: kota 3D berwarna pagi hari, kamera meluncur turun ke etalase kecil. Kix menempel di kaca dari dalam, menatap orang lalu-lalang. Narasi: "Namaku Kix. Aku iPhone second, dan aku punya satu ketakutan: dipilih tanpa ada yang tahu kondisiku." Kamera: aerial glide turun menjadi medium close-up. Lighting: pagi cerah, langit jenuh. Suara: musik march ringan masuk, bunyi kota jauh.

**Adegan 2, detik 5 sampai 12, masa lalu.** Visual: kilas balik bergaya panggung, Kix diserahkan dari tangan ke tangan tanpa pernah diperiksa, stiker harga menutupi layarnya. Narasi: "Dulu aku berpindah tangan begitu saja. Tidak ada yang mencatat bateraiku, minusku, apa pun." Kamera: cut cepat antar panggung kecil, roll ringan 4 derajat. Lighting: lebih datar dan abu. Suara: gesekan kardus, musik menipis.

**Adegan 3, detik 12 sampai 20, masuk Authenkixx.** Visual: pintu toko terbuka, cahaya hangat, Kix diletakkan di meja pemeriksaan. Penjaga toko memeriksa kamera, Face ID, dan baterai, lalu menulis catatan besar yang melayang di samping Kix. Narasi: "Sampai aku tiba di Authenkixx. Di sini, aku dicek satu per satu. Dan semuanya dicatat, termasuk minus kecilku." Kamera: dolly masuk mengikuti tangan pemeriksa, close-up catatan. Lighting: hangat, fokus lembut di latar. Suara: bunyi klik pemeriksaan, pensil di kertas, musik kembali.

**Adegan 4, detik 20 sampai 28, menunggu dengan tenang.** Visual: Kix duduk di rak bersama unit lain yang masing-masing punya kartu catatan. Ia tidak lagi menempel di kaca. Ia membaca kartunya sendiri dan tersenyum. Narasi: "Anehnya, setelah dicatat, aku justru tenang. Siapa pun yang memilihku nanti, ia tahu persis apa yang ia dapat." Kamera: pan lambat menyusuri rak, kedalaman bidang dangkal. Lighting: sore keemasan dari jendela. Suara: musik hangat, denting kecil saat kartu catatan berayun.

**Adegan 5, detik 28 sampai 37, Rani datang.** Visual: Rani masuk sambil membawa sketsa dan kamera tuanya yang retak. Ia membandingkan dua unit, membaca catatan Kix sampai selesai, lalu bertanya. Penjaga toko menjawab sambil menunjuk catatan, bukan menunjuk harga. Narasi: "Lalu Rani datang. Ia tidak langsung bertanya harga. Ia membaca catatanku sampai habis." Kamera: over-shoulder Rani, lalu close-up wajah Kix yang berharap. Lighting: sore, rim light keemasan. Suara: lonceng pintu, halaman kertas.

**Adegan 6, detik 37 sampai 46, momen memilih.** Visual: Rani mencoba kamera Kix, memotret toko, hasilnya memenuhi layar dengan warna cerah. Kix dan Rani bertukar pandang. Narasi: "Kameraku masih tajam. Bateraiku jujur angkanya. Dan untuk pertama kalinya, aku dipilih karena keadaanku, bukan karena orang tidak tahu keadaanku." Kamera: push-in pelan ke layar hasil foto, lalu mundur ke dua shot. Lighting: cerah, bloom hanya pada layar. Suara: bunyi rana, musik naik.

**Adegan 7, detik 46 sampai 53, pulang.** Visual: Rani berjalan pulang melewati kota yang sama seperti pembuka, Kix di tangannya memotret langit senja. Dunia terasa lebih luas. Narasi: "Sekarang aku bekerja setiap hari. Memotret, menggambar, menemani. Persis seperti yang kuharapkan." Kamera: tracking mundur, lalu naik menjadi wide. Lighting: senja peach dengan bayangan ungu-biru. Suara: langkah kaki, musik penuh.

**Adegan 8, detik 53 sampai 60, penutup brand.** Visual: kamera kembali ke meja pemeriksaan, catatan kondisi kosong menunggu unit berikutnya, stempel × mendarat, logo Authenkixx muncul. Narasi: "Dicek. Dicatat. Baru dijual. Authenkixx." Kamera: push-in ke stempel, tahan. Lighting: gelap tenang seperti opener website. Suara: bunyi stempel, musik selesai pada nada tonik.

Rencana produksi mengikuti pipeline skill: naskah dan timing kata dikunci dulu, voice over direkam satu nada yang stabil, shot plan ditulis sebagai tabel frame, dunia kota dibangun di three.js dengan tekstur cat dan garis tinta, karakter digambar sebagai kartu 2D yang selalu menghadap kamera, lalu post-processing berurutan ink, depth of field, bloom, dan grade. Musik dan efek suara disintesis dan dicampur dengan patokan skill: musik plus 3 dB, efek minus 6 dB, suara narasi utuh. Pemeriksaan visual memakai still di frame kunci sebelum render penuh. Estimasi render akhir 2K sekitar 4 fps, jadi render penuh hanya dilakukan sekali setelah still disetujui. Yang belum dikerjakan di tes ini adalah render videonya sendiri. Yang selesai adalah konsep, naskah, storyboard, dan rencana produksinya.

## 5. Copywriting & Humanization

Skill: **humanizer-id** (mode bisnis dan konten digital).

Seluruh copy website dan narasi iklan ditulis ulang dengan kaidah skill ini: verba ringan dipangkas, kalke terjemahan dibersihkan, pembuka klise dibuang, klaim yang tidak bisa dibuktikan dihapus, dan ritme kalimat divariasikan. Karakter brand-nya profesional tetapi tidak kaku, meyakinkan tanpa memaksa, dan berani mengakui batas.

Lima perubahan paling signifikan:

1. Sebelum: "Solusi terbaik untuk kebutuhan smartphone premium Anda dengan kualitas terjamin dan harga bersaing."
   Sesudah: "Beli iPhone tanpa nebak-nebak kondisinya."
   Alasan: versi lama bisa dipakai toko apa pun dan tidak mengatakan apa-apa. Versi baru menyebut kecemasan nyata pembeli iPhone second dan menjanjikan hal spesifik yang memang dilakukan Authenkixx.

2. Sebelum: "Kami menyediakan berbagai pilihan iPhone berkualitas tinggi dengan garansi resmi dan pelayanan terbaik."
   Sesudah: "Yang belum pasti, kami bilang belum pasti."
   Alasan: klaim "terbaik" tidak bisa dibuktikan dan garansi tidak selalu resmi untuk unit second. Kalimat baru pendek, jujur, dan justru membangun kepercayaan yang gagal dibangun klaim besar.

3. Sebelum: "Dapatkan penawaran menarik dan promo spesial untuk setiap pembelian produk kami."
   Sesudah: "Harga: tanya stok hari ini."
   Alasan: tidak ada promo yang sedang berjalan, jadi mengarangnya adalah kebohongan kecil yang merusak brand. Label baru menjelaskan kenapa harga tidak dikunci dan memberi langkah berikutnya yang jelas.

4. Sebelum: "Kepuasan pelanggan adalah prioritas utama kami dalam memberikan layanan yang optimal."
   Sesudah: "Boleh tanya, boleh bandingkan, boleh pulang dulu untuk mikir."
   Alasan: versi lama adalah kalimat perusahaan generik. Versi baru berbicara seperti manusia, memberi izin untuk tidak membeli, dan karena itu terasa lebih meyakinkan.

5. Sebelum: "iPhone ini sangat menantikan untuk menemukan pemilik baru yang tepat melalui perjalanan yang luar biasa."
   Sesudah: "Untuk pertama kalinya, aku dipilih karena keadaanku, bukan karena orang tidak tahu keadaanku."
   Alasan: versi lama adalah kalke bahasa Inggris dengan verba ringan dan kata sifat kosong. Versi baru punya sebab, emosi, dan langsung terhubung ke janji brand soal catatan kondisi.

GATE: PASS [angka=utuh, fabrikasi=0, modalitas=utuh, sitasi=utuh]

---

## Output akhir dan cara menjalankan

Seluruh hasil terintegrasi dalam satu website. Opener terpasang di section campaign, copy hasil humanisasi adalah copy yang benar-benar tampil di halaman dan naskah iklan, dan perbaikan audit sudah masuk ke kode final, bukan hanya ditulis di laporan.

Cara menjalankan: buka `index.html` langsung di browser. Untuk pengalaman paling mirip produksi, jalankan server lokal dari folder ini, misalnya `python3 -m http.server 8000`, lalu buka `http://localhost:8000`. Opener bisa dibuka sendiri lewat `opener.html`, dan panel scrub review lewat `opener.html?debug=1`.

Yang perlu kamu isi sebelum dipakai sungguhan: nomor WhatsApp, handle Instagram dan TikTok, area layanan, katalog asli beserta harga dan stok, foto unit asli menggantikan ilustrasi hero, dan testimoni asli seizin pelanggannya. Semua tempatnya sudah ditandai jelas di kode dan halaman.

Verifikasi yang sudah dilakukan: sintaks JavaScript lolos pemeriksaan Node, semua anchor navbar menuju section yang ada, tidak ada karakter em dash di seluruh project, kontras teks utama terhitung di atas standar WCAG AA, dan setiap tombol punya perilaku nyata. Yang belum terverifikasi adalah tampilan render di browser sungguhan dan di perangkat fisik, karena mesin ini tidak punya Chrome atau Chromium untuk screenshot otomatis.
