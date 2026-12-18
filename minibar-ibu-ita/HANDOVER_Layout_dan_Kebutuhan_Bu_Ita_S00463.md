# Handover: Layout 3D dan kebutuhan Bu Ita (Minibar Cafe), penawaran S00463

Dibuat 18 Des 2026 untuk Claude lain yang melanjutkan pekerjaan ini. Tidak ada harga atau margin di dokumen ini. Harga tidak boleh masuk layout atau dokumen pelanggan.

## 1. Ringkasan
- Pelanggan: **Ibu Ita** (partner Odoo 588). Penawaran **S00463** = `sale.order` id 461, status draft. Dibuat 25 Nov 2026, **terakhir diubah di Odoo 18 Des 2026 04:12**.
- Usaha: minibar cafe di lantai atas (level +3,50), menjual makanan berbahan mie dan topping (ada rice cooker, deep fryer, kompor 4 tungku, freezer topping beku).
- Pekerjaan: layout 3D (satu file HTML, Three.js) yang dibuka klien, mengikuti penawaran dan gambar denah dari pelanggan.
- Perusahaan: PT Asamerta Harapan Abadi (PureTray). PT non-PKP, harga tanpa PPN.

## 2. Sumber data
| Sumber | Isi |
|---|---|
| `denah/dapur_cafe_1.pdf` (A3, 1 halaman) | Denah dari pelanggan: minibar cafe level +3,50 (lebar 2,70 m, panjang 4,85 m), balkon cafe level +3,10 di sisi utara (6,85 × 5,15 m, 6 meja kursi), pintu minibar ke landing dan tangga turun di sisi timur. Angka +3,50 dan +3,10 adalah level lantai, **bukan tinggi plafon**. |
| Odoo S00463 | Sumber kebenaran barang, kode, qty, ukuran (baca saja, jangan menulis). |
| Foto produk | Dari Odoo (`product.template.image_512`), disimpan di `sumber_build/ph/` bernama id produk; dipakai di kartu info tiap alat. |

## 3. Aturan kerja dari pemilik
- Balas Bahasa Indonesia, ringkas. Terapkan instruksi harfiah. Jangan menebak atau menambah barang yang tidak ada di penawaran. Pemilik pernah marah ("sotoy") saat layout memuat meja kayu L, stand kompor, dan counter kasir yang tidak ada di SO. Semuanya sudah dihapus.
- **Odoo hanya dibaca.** Jangan menulis ke Odoo, jangan mengirim apa pun keluar tanpa perintah. Perubahan SO dilakukan sesi admin atas perintah pemilik.
- **"Ikutin penawaran"** = SO sumber kebenaran untuk produk, kode, ukuran, qty, item yang digambar. Barang yang tidak ada di SO tidak digambar. Laporkan singkat, jangan berdebat.
- Produk CUSTOM jangan dipetakan ke SKU lain. Beri spesifikasi (ukuran, bahan, konfigurasi) ke sesi admin.
- Tanpa harga di layout atau materi pelanggan.
- Kirim file lewat `SendUserFile`; HTML selalu bersama zip Netlify (zip berisi `index.html`).

## 4. Barang di penawaran S00463 (tanpa harga)
Per baca Odoo 18 Des 2026. Ukuran yang bertanda *asumsi* tidak ada di SO dan harus diverifikasi.

| No di layout | Kode | Barang | Qty | Ukuran | Posisi di layout |
|---|---|---|---|---|---|
| 6 | CRW-1031 | Kompor gas 4 tungku Crown STV-4 (counter top, low pressure, 4 × 30.000 BTU, LPG 1,13 m³/jam, 57 kg) | 1 | 61 × 70,2 × 34,9 cm. Stand (opsional) 61,3 × 68,9 × 58,7 tidak ada di SO, tidak digambar | Di atas Meja Kompor (no. 11), dinding barat sisi utara dekat pintu |
| 11 | PTY1205 | Custom Table "Meja Kompor 4 Tungku", SS201 tebal 1 mm, backsplash 10 cm (**CUSTOM**) | 1 | 70 × 70 × 80 cm | Dinding barat, x 1,90–2,60, z 5,75–6,45. Digambar tanpa rak bawah (SO tidak merinci) |
| 4 | GTR2240 | Electric Rice Cooker GETRA SH-8600E (kode R01; 11 L masak, bowl 19 L, 2200 W) | 1 | Ø ± 50 cm | Di atas Meja Dapur (no. 3) |
| 5 | GTR2192 | Electric Deep Fryer 2 tank 2 basket GETRA EF-89 | 1 | ± 57 × 44 × 30 cm (asumsi) | Di atas Meja Dapur (no. 3) |
| 3 | TGR1033 | Meja Dapur Stainless 1,5 m Matsunaga (heavy duty) | 1 | ± 150 × 60 × 85 cm (asumsi) | Dinding barat, z 6,55–8,05, di bawah rice cooker dan fryer |
| 7 | LTG1004 | Chest Freezer 100 L (kode F01, freezer topping beku; model dan semua dimensi asumsi, nameplate belum ada) | 1 | ± 90 × 58 × 88 cm (asumsi) | Dinding timur, x 3,87–4,45, z 6,20–7,10 |
| 8 | TGR1146 | Rak 4 susun lubang kecil 1,5 m Matsunaga (heavy duty) | 1 | ± 150 × 45 × 180 cm (asumsi) | Dinding barat ujung selatan, x 1,92–2,37, z 8,10–9,60 |
| 1 | SVN-076 | Wastafel meja 120 basin kiri (kode W01, sink cuci alat + tiris) | 1 | 120 × 60 × 80 cm | Dinding timur ujung selatan, x 3,85–4,45, z 8,75–9,95. Bak kiri (utara), tiris di selatan |
| 2 | SVN-024 | Wastafel single sink/basin 60 (kode W02, khusus cuci tangan) | 1 | 60 × 60 × 80+11 cm | Dinding timur, **menempel ke sink no. 1** (perintah pemilik), tepat di utaranya |
| 10 | EST-1034 | Grease trap (kapasitas belum dipilih) | 1 | ± 45 × 40 × 30 cm (asumsi) | Di bawah bak sink no. 1 |
| 9 | ACL1012 | Tempat sampah injak plastik 20 L (kode B01) | 1 | ± 30 × 30 × 50 cm (asumsi) | Zona cuci, rapat dinding selatan di sebelah sink, jangan di jalur masuk atau dekat topping |
| – | **ACL1006** | **Cooler Showcase (Chiller)** | 1 | **Tidak ada ukuran di Odoo** (produk tanpa deskripsi) | **BELUM ADA di layout** (lihat bagian 6) |
| P | – | Pintu minibar (dari gambar, bukan barang SO) | – | ± 90 × 205 cm (asumsi) | Dinding timur, z 5,20–6,10, membuka ke luar ke landing |

Koordinat layout: satuan meter. `x` ke timur, `z` ke selatan. Ruang minibar x 1,85–4,55 dan z 5,15–10,00. Balkon di utara (z 0–5,15), tangga turun di timur.

## 5. Kebutuhan tambahan di penawaran (catatan "BELUM DIHARGAI", tidak masuk subtotal)
Ini bagian dari SO sebagai catatan wajib TBC. Layout tidak menggambarkannya (tanpa asap, tanpa routing), kecuali dicantumkan di kartu info.
- **T01** Hood/exhaust + duct + blower + makeup air: harus ditentukan dari lineup kompor, duty panas/lemak, jalur duct, fan/static pressure dan udara pengganti. Bukan dari luas ruangan. Tidak boleh mereka kapasitas atau routing.
- **T02** Instalasi gas dan lokasi LPG aman: perlu survei dan approval teknis (lokasi tabung, regulator, sambungan sistem). Paket regulator/selang di judul H01/H02 bukan bukti sistem gas terpasang.
- **T03** Listrik, titik air, drain, kran. Rice cooker 2200 W diketahui; total listrik belum dihitung karena nameplate chiller/freezer belum ada. Kapasitas grease trap, kran, sambungan belum dipilih.
- **T04** Counter/bar, kabinet, rak gantung, finishing sipil. Jejak counter di gambar hanya konteks arsitektur.
- **T05** Peralatan kecil, sanitasi, proteksi kebakaran (panci rebus, saringan mie, wok/pan, spatula, pisau, talenan terpisah, GN/wadah topping bertutup, mangkok/piring/sendok, drain rack, alat proteksi) belum ditagih.
- **T06** Ongkir, bongkar/angkut ke lantai atas, pemasangan, commissioning. Lokasi/kota, akses tangga, ukuran paket, dan scope teknisi belum dikonfirmasi.

Ketentuan SO (ringkas): harga tidak mengikat; tidak termasuk ongkir, instalasi air/listrik/gas/saluran buang, pekerjaan sipil, survei lokasi; pembayaran tanpa instalasi DP 70% / pelunasan 30% sebelum barang keluar, dengan instalasi DP 50% / 30% + ongkir / 20% setelah serah terima; garansi 1 tahun hanya barang custom.

## 6. Status layout dan selisih dengan SO
- File final: `Layout_3D_Minibar_Cafe_Ibu_Ita_S00463_standar.html` (+ zip Netlify). Gestur dan UI standar sudah terpasang (bagian 8).
- Layout terakhir disesuaikan dengan SO sekitar **30 Nov 2026**. SO sudah berubah lagi **18 Des 2026**. Hasil pembacaan saya hari ini:
  - **Baru di SO: ACL1006 Cooler Showcase (Chiller) qty 1.** Belum digambar di layout. Perlu: ukuran (Odoo kosong, minta ke pemilik atau cari spesifikasi produknya), posisi (tanya pemilik, jangan menebak), foto (ambil `image_512` produk 1186 bila ada).
  - Semua barang lain di SO (kompor, meja kompor, rice cooker, fryer, meja dapur, chest freezer, rak, wastafel 2 unit, grease trap, bin) sudah ada di layout dengan kode yang sama.
  - Bandingkan ulang SO dan layout sebelum mengirim apa pun, karena SO bisa berubah lagi.
- Riwayat perubahan penting: noodle cooker HGN-748 (LTG1002) dihapus saat SO tidak memuatnya lagi; grease trap EST-1034 ditambah; meja kayu L, stand kompor, dan counter kasir dihapus karena tidak ada di SO; pemilik pernah meminta "tukar posisi nomor 2 dan 6" (nomor saat itu; tata letak sekarang adalah hasil akhirnya); sink 2 dibuat menempel ke sink 1; tinggi Meja Kompor 80 cm; landing datar (area merah) di depan pintu timur, bukan langsung tangga.

## 7. Permintaan pemilik tentang tampilan layout
- Dinding **tidak transparan**. Alat harus realistis (pemilik pernah menilai "AI banget"), jangan kotak polos.
- Klik alat → kartu info + **foto asli produk** (foto Odoo). Produk custom pakai render 3D (Meja Kompor PTY1205).
- Tinggi kompor mengikuti spesifikasi. Meja kompor 80 cm.
- Tidak ada teks melayang saat pertama dibuka; label lewat Menu. Tidak ada tombol di kanan bawah.

## 8. Teknis layout
- Satu file HTML, Three.js r147 inline, tanpa CDN. Dibangun dari `sumber_build/app.js` (semua builder alat dan UI; alat didaftarkan dengan `reg(no,name,dim,note,group,pos)`), `photos.js` (`PHOTOS` per nomor alat, base64), `mk.py` (merakit HTML; teks catatan panel ada di sini). Jalankan `python3 mk.py` di folder yang sama.
- Fungsi bantu: `B` kotak, `RB` kotak membulat, `C` silinder, `Lt` lathe, `Tube`. Material `M.*`. Sistem koordinat seperti bagian 4.
- Lapisan standar (gestur + menu) ditempel dengan `tools/standar-layout/terapkan.py` di repo `ozhiythyko17-cmyk/Malika` (branch `claude/odoo-access-iqsfsw`). Standar: sentuh 1 jari putar, 2 jari geser, cubit zoom; mouse kiri putar, Shift atau klik kanan geser, roda zoom. Uji dengan `tools/standar-layout/uji-gestur.js` (6/6 lolos untuk layout ini).
- Layout ini punya panel "≡ Menu" sendiri, jadi lapisan Menu ramping **tidak** dipasang (hanya gestur).
- **Perlu dibereskan sebelum dibagikan ke pelanggan:** daftar samping di layout ini masih menampilkan **harga**. Hapus harganya dulu (aturan: tanpa harga di layout pelanggan).

## 9. Langkah berikutnya yang disarankan
1. Tanya pemilik: ukuran dan posisi **ACL1006 Cooler Showcase**; konfirmasi ukuran asumsi (chest freezer 100 L, meja dapur, rak, fryer, grease trap, bin).
2. Tambah ACL1006 ke layout (builder baru, foto Odoo, kartu info), hapus harga di daftar samping, bangun ulang, uji gestur, kirim HTML + zip.
3. Bila ada perubahan SO lain, baca ulang SO dan sesuaikan layout tanpa menambah barang di luar SO.
4. Dokumen T01–T06 (hood, gas, listrik, dll.) baru bisa diisi setelah lineup final; jangan mengarang ukuran atau kapasitas.

## 10. Isi paket
| Berkas | Isi |
|---|---|
| `HANDOVER_Layout_dan_Kebutuhan_Bu_Ita_S00463.md` | Dokumen ini |
| `denah/dapur_cafe_1.pdf` | Denah dari pelanggan |
| `layout/` | Layout final (HTML + zip Netlify) |
| `sumber_build/` | `app.js`, `mk.py`, `photos.js`, `ph/` (foto produk) |
