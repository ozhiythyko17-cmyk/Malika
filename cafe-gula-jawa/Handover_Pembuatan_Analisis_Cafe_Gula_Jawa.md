# Handover: pembuatan analisis dapur Cafe Gula Jawa

Untuk sesi yang akan membuat ulang analisis. Analisis buatan sesi sebelumnya dinilai pemilik proyek **jelek**. Dokumen ini berisi konteks, data yang sudah pasti, bagian analisis lama yang lemah, dan cara kerja yang disarankan. Mulai dengan menanyakan ke pemilik proyek bagian mana yang menurutnya jelek, karena beliau belum menyebut rincian.

## 1. Tujuan dan pembaca
- Klien: Ibu Hasta, Cafe Gula Jawa (di penawaran tertulis "Cafe Gulo Jowo"), Sidoarjo. Pelaksana: PT Asamerta Harapan Abadi / PureTray.
- Masalah dari PIC restoran: saat **20 pesanan bersamaan**, dapur terhambat dan tidak efektif.
- Analisis dipakai pemilik proyek untuk meeting dengan klien. Anggap pembacanya klien dan pengambil keputusan, bukan teknisi. Pemilik proyek minta hasilnya **profesional, simpel, bukan "AI slop"**.
- Bahasa Indonesia, ringkas.

## 2. Aturan yang berlaku (wajib)
- **Odoo hanya dibaca.** Jangan menulis ke Odoo dan jangan mengirim apa pun ke luar tanpa perintah.
- **Tanpa harga dan margin** di analisis, layout, atau slide untuk klien.
- Produk custom (kode HKA) tidak dipetakan ke SKU produk lain. Spesifikasinya ada di `untuk-admin/Handoff_Penawaran_Cafe_Gulo_Jowo.md`.
- Isi layout rekomendasi **mengikuti penawaran S00482** (sale.order id 480). Barang yang tidak ada di SO tidak digambar, kecuali barang klien yang tidak diganti (kulkas 2 pintu, freezer box 300 L, jendela lipat).
- Terapkan instruksi pemilik secara harfiah. Jangan menukar posisi alat atas inisiatif sendiri. Jangan berdebat.
- Kirim file dengan `SendUserFile`, HTML selalu bersama zip. Aturan tetap lain ada di `/home/user/Malika/CLAUDE.md`.
- Catatan internal (misalnya "angka 50 kW dari pemilik proyek tidak cocok") tidak boleh ada di dokumen yang dilihat klien. Pisahkan versi klien dan catatan internal.

## 3. Bahan yang ada
| Bahan | Lokasi |
|---|---|
| Analisis lama (yang dinilai jelek) | `cafe-gula-jawa/Analisis_Dapur_Cafe_Gula_Jawa.md` |
| Layout 3D dapur lama | `Layout_3D_Dapur_Cafe_Gula_Jawa_EXISTING_FINAL_v26.html` |
| Layout 3D rekomendasi (final) | `Layout_3D_Dapur_Cafe_Gula_Jawa_REKOMENDASI_v39.html` |
| Handoff produk custom untuk admin | `cafe-gula-jawa/untuk-admin/` |
| Penawaran | Odoo, S00482 (sale.order id 480), baca saja |
| Foto survey dan screenshot menu dari PIC | **tidak ada di repo**; ada di percakapan sesi awal. Minta ulang ke pemilik proyek |
| Deck presentasi (13 slide, sederhana) | Artifact: https://claude.ai/artifact/1uonorZk21hS1F6c9GMR8q. Dibuat dari analisis lama, jadi harus diperbarui bila analisis berubah |

## 4. Fakta ruang yang sudah pasti
- Ruang dalam 4.766 × 2.645 × 2.741 mm, luas 12,6 m². List plafon 30 × 30 cm di tengah, tegak lurus dinding depan, bawah 2.441 mm.
- Lubang counter di dinding depan sisi kanan: 2.000 mm, bawah 1.000 mm dari lantai. Jendela lipat 4 daun membuka ke dalam.
- Pintu kanan 808 mm. Pintu depan 775 mm (x −1,692 sampai −0,917 m).
- Dapur lama: meja belakang 3,9 m dengan sink dan kompor tanam 2 tungku di bawah hood kecil. Kompor Rinnai 2 tungku di pojok kanan belakang tanpa hood. Freezer box 300 L menutupi pintu kanan. Meja counter kayu 2 × 0,7 m.
- Layout baru (v39), dari kiri ke kanan di dinding belakang: meja cuci dan sink, kabinet sink, meja khusus (noodle cooker 4 basket, deep fryer GF-73), 2 wok KT-01, STV-2 di dinding kanan, satu hood 2,9 m. Kabinet counter stainless di depan kanan. Jarak area masak: fryer ke KT-01 10 cm, antar KT-01 20 cm, KT-01 ke STV-2 20 cm. Rincian lengkap ada di bagian 6 dan 7 analisis lama; daftar produk di bagian 7 sudah cocok dengan SO.
- Rekomendasi ke Ibu Hasta: pintu kanan ditutup permanen.

## 5. Kelemahan analisis lama (dugaan saya, belum dikonfirmasi pemilik)
1. **Tidak menjawab "kenapa macet saat 20 pesanan" dengan angka.** Temuan di bagian 4 berupa pengamatan dari model 3D dan foto, bukan perhitungan alur. Tidak ada waktu masak per menu, tidak ada urutan kerja per pesanan, tidak ada hitungan stasiun mana yang antre.
2. **Klaim kapasitas "2–2,5×" lemah.** Dasarnya jumlah tungku dan daya, bukan throughput. Daya KT-01 (±8 kW) dipinjam dari KS-01, daya fryer dan noodle cooker tidak ada. Jangan dipakai di depan klien tanpa dasar yang lebih kuat.
3. **Terlalu banyak angka [perkiraan].** Ukuran kulkas, sink, kompor, hood lama, jendela kiri, tinggi meja belakang diperkirakan dari foto. Pembaca jadi tidak percaya isi lainnya.
4. **Data menu hanya dari satu screenshot yang terpotong** (dua kategori). Pemetaan kelompok A–H di bagian 4A sebagian tebakan cara masak.
5. **Bagian gas dan daya terlalu teknis dan tidak terverifikasi.** Memakai patokan umum (nilai kalor LPG, penguapan tabung, akar tekanan) tanpa pengukuran di lokasi. Cocok sebagai lampiran teknis, bukan isi utama.
6. **Tercampur tujuan.** Satu dokumen berisi diagnosis, desain, daftar alat SO, dan daftar data yang belum ada. Terlalu panjang dan penuh tabel. Alurnya tidak langsung dari masalah ke solusi ke dampak.
7. **Kalimat internal bocor** (koreksi angka 50 kW, "analisis sebelumnya") dan istilah "perkiraan saya" yang tidak pantas untuk klien.
8. Tidak ada gambar denah. Perbandingan sebelum dan sesudah hanya lewat tabel.

## 6. Cara kerja yang disarankan
1. **Tanya pemilik proyek dulu** (satu pesan singkat): bagian mana yang jelek, untuk siapa (klien atau internal), dan apakah ada data operasional baru (menu terlaris, jumlah kru, foto, ukur tekanan gas).
2. **Susun alur cerita:** masalah (20 pesanan) → penyebab utama (3–4 saja, berurutan menurut dampak) → solusi (layout baru, apa yang berubah) → dampak yang bisa dipertanggungjawabkan → hal yang perlu keputusan klien.
3. **Bangun dasar angka dari alur kerja, bukan dari daya kompor.** Contoh: ambil 5–8 menu terlaris, tulis langkah dan waktu tiap menu, hitung berapa menit tiap stasiun terpakai untuk 20 pesanan, tunjukkan stasiun mana yang menumpuk di dapur lama dan bagaimana di layout baru. Semua asumsi waktu ditulis jelas dan diberi label asumsi. Bila belum ada data menu, tulis bahwa angka kapasitas belum bisa dihitung dan minta data itu, jangan mengarang.
4. **Pisahkan dokumen:**
   - Versi klien: 2–3 halaman, bahasa biasa, gambar denah sebelum dan sesudah, tanpa [perkiraan] yang banyak (cantumkan "ukuran menunggu pengukuran" sekali saja).
   - Lampiran teknis: gas, daya, hood, daftar alat SO.
   - Catatan internal: koreksi data dan hal yang belum cocok. Tidak dibagikan ke klien.
5. **Verifikasi ukuran** yang masih perkiraan lewat pemilik proyek atau survey ulang. Yang hanya perlu diverifikasi: kulkas klien, freezer, hood lama, sink lama.
6. **Gambar:** pakai tangkapan layar dari file HTML 3D (dapur lama dan baru dari sudut yang sama) atau denah 2D. Slide dan dokumen harus sederhana: satu font, latar putih, tanpa kartu dan angka besar yang dihias.
7. Setelah analisis disetujui, perbarui deck (Artifact di atas) supaya isinya sama.

## 7. Jebakan yang pernah terjadi
- Menukar posisi alat atas inisiatif sendiri (fryer dan noodle cooker). Pemilik marah. Posisi final: noodle cooker kiri dekat sink, fryer kanan dekat wok.
- Menggambar kulkas klien hilang. Barang klien yang tidak diganti harus tetap ada.
- Memakai SKU lain untuk produk custom. Salah.
- Mengirim HTML tanpa file HTML-nya. Selalu kirim HTML dan zip.
- Angka kapasitas dan daya pernah diubah karena data Odoo berbeda dengan angka lisan pemilik. Bila angka berbeda, laporkan singkat dan ikuti penawaran.
- Sesi ini tidak bisa mengirim pesan ke sesi admin Odoo (kredensial ditolak). Informasi untuk admin diberikan lewat pemilik proyek atau berkas di `untuk-admin/`.

## 8. Yang belum diketahui
Menu terlaris dan jumlah kru saat ramai; titik macet menurut PIC; tekanan gas terukur dan jenis regulator; daya KT-01, fryer, dan noodle cooker; ukuran pasti kulkas klien dan freezer; arah buka pintu.
