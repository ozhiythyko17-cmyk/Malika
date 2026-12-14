# Handover: Pak Recky (Day One Coffee Bali), penawaran S00417

Dibuat 14 Des 2026. Untuk sesi atau orang yang melanjutkan pekerjaan Pak Recky. Isi folder ini ada di bagian "Isi zip" di bawah. File ini tidak memuat harga atau margin. Dokumen ber-harga ada di folder `05_dokumen_INTERNAL_ada_harga` dan tidak boleh dibagikan ke pelanggan.

## 1. Ringkasan proyek
- Pelanggan: Recky, Day One Coffee Bali. Di Odoo: partner 555, `sale.order` id 415, nomor **S00417**, status draft. Terakhir diubah di Odoo 11 Des 2026 01:30.
- Lingkup: lantai 1, yaitu ruang produksi bakery (3,08 × 4,10 m), lini oven di dinding utara, front counter dan bar, serta open kitchen (4,61 × 2,75 m).
- Dasar ukuran: LKT AS Design (51 halaman, ukuran A2). Yang dipakai: 1F-PL-01 dan 1F-PL-03 (denah ukuran, skala 1:75).
- Pemilik proyek ingin layout 3D yang bisa dibuka klien: tiap alat bisa diklik dan menampilkan foto produk, ukuran bisa dimunculkan lewat Menu, ada simulasi orang berjalan.

## 2. Status terakhir
- **Layout final: `Layout_3D_Dapur_Day_One_Bali_S00417_v17_standar.html`** (folder 01), lengkap dengan zip Netlify (isi zip: `index.html`). Versi "standar" adalah v17 ditambah lapisan gestur dan Menu standar semua layout.
- Daftar alat di layout (41 baris, lihat bagian 4) sudah dicocokkan dengan 40 baris SO per 14 Des 2026 dan tidak ada selisih qty maupun kode.
- Uji gestur versi standar: 1 jari putar, 2 jari geser, cubit zoom, mouse putar, Shift geser dan roda zoom lolos 6/6. Satu uji di tengah proses sempat menunjukkan cubit zoom BEDA, lalu diperbaiki dan lolos pada uji ulang.
- Belum ada alat yang menunggu keputusan. Yang masih terbuka ada di bagian 7.

## 3. Aturan dan keputusan pemilik (dari percakapan)
- Odoo hanya dibaca, tidak ada penulisan ke Odoo. Jangan kirim apa pun keluar tanpa perintah.
- "Update berdasarkan penawaran": SO menjadi sumber kebenaran untuk produk, kode, ukuran, qty. Barang yang tidak ada di SO tidak digambar.
- POS, pastry crimper, serta hood dan ducting **sengaja tidak ada** di SO dan di layout (sudah dikonfirmasi pemilik).
- Pintu selatan open kitchen **tidak ada** (pemilik minta dihapus di v17).
- Lemari sterilisasi 1 pintu (GTP488B1), bukan 2 pintu, mengikuti SO.
- Produk custom (HKA) jangan dipetakan ke SKU lain. Beri spesifikasi ke sesi admin. Foto yang dipakai: foto Odoo untuk produk katalog, render 3D untuk produk custom.
- UI: tidak ada teks melayang saat pertama dibuka. Label, ukuran, dan nomor lewat satu tombol Menu kanan atas. Kartu info alat (dengan foto) di kiri bawah, jadi bottom sheet di HP. Tidak ada tombol di kanan bawah.
- Gestur: sentuh 1 jari putar, 2 jari geser, cubit zoom. Mouse kiri putar, Shift atau klik kanan geser, roda zoom.
- Orang simulasi dibuat lebih manusiawi (bukan karakter blok), tidak boleh menembus alat, dinding, atau bar. Teks legenda "Jalan crew" dihapus.
- Perubahan umum, terutama UI/UX, harus diterapkan ke semua layout aktif (aturan di `CLAUDE.md` repo).

## 4. Daftar alat di layout (mengikuti SO, tanpa harga)
Koordinat layout: x ke timur, z ke selatan, 0,0 = sudut barat-utara bagian dalam ruang bakery (sesuai LKT). Rincian posisi per alat ada di `06_sumber_build_layout/items.js`.

**A. Ruang produksi bakery**
| No | Alat | Kode | Ukuran (cm) | Qty |
|---|---|---|---|---|
| 1 | Upright Chiller 4 Pintu 960 L | SMG-0337 SC2-W4 | 122,9 × 80 × 191 | 1 |
| 2 | Upright Freezer 2 Pintu 420 L | SMG-0335 SD2-W2 | 61,4 × 80 × 191 | 1 |
| 3 | Custom Sink 1 Bowl (CUSTOM) | HKA1037 | 70 × 70 × 85 + backsplash 10 | 1 |
| 4 | Meja Kerja Stainless 150 (CUSTOM) | HKA1009 | 150 × 70 × 85 | 1 |
| 5 | Spiral Mixer 20 kg adonan | SMG-0209 SM2-25 | 55 × 83 × 105 | 1 |
| 6 | Dough Sheeter Table Top | SMG-0259 SM-520S | 150 × 95 × 58 | 1 |
| 7 | Free Standing Noodle Maker 4 Hole (CUSTOM) | HKA1041 | acuan 46,5 × 39,5 × 91,5, spesifikasi dikonfirmasi saat order | 1 |
| 8 | Bakery Trolley 16 Tingkat | SMG-0215 JMC-16T | ± 51 × 72 × 170 | 2 |

**B. Lini oven (dinding utara)**
| No | Alat | Kode | Ukuran (cm) | Qty |
|---|---|---|---|---|
| 9 | Electric Deck Oven 3 Deck 6 Tray | SMG-0062 SM2-523H | 132 × 105 × 165 | 1 |
| 10 | Electric Convection Oven 10 Tray + Steam | SMG-0040 SM2-710E | 78 × 125,3 × 170 | 1 |
| 11 | Proofer 32 Tray 1 Pintu | SMG-0012 SM-32S | 72,5 × 94,5 × 192,5 | 1 |
| 12 | Bread Workbench: Working Table + Sink (CUSTOM) | HKA1039 | 190 × 70 × 85 | 1 |
| 13 | Undercounter Workbench Chiller 1,5 m (CUSTOM) | HKA1040 | 150 × 70 × 85 | 1 |
| 14 | Under Counter Freezer 2 Pintu | SMG-0383 SLLD4-220F | 150 × 60 × 79/92 | 1 |

**C. Front counter / bar**
| No | Alat | Kode | Ukuran (cm) | Qty |
|---|---|---|---|---|
| 15 | Cake Showcase 1,2 m | SNV1004 DG-1200FZ | ± 120 × 65 × 122,5 | 1 |
| 16 | Food Display Case Non-Elektrik 90 cm | PTY1238 GETRA AR-48 | 90 × 40 × 20 per unit | 2 |
| 17 | Espresso Machine 2 Group | GTR3065 Iberital IB7-2GR | 69,5 × 50,8 × 46 | 1 |
| 18 | Coffee Grinder | CRW-1090 Crown CG-740 | 25 × 41,5 × 63,5 | 2 |
| 19 | Ice Maker Cube Undercounter | SNV1044 | ± 60 × 61 × 82 | 1 |

**D. Open kitchen**
| No | Alat | Kode | Ukuran (cm) | Qty |
|---|---|---|---|---|
| 20 | Custom Sink 1 Bowl Besar (CUSTOM) | HKA1038 | 100 × 70 × 85 + backsplash 10 | 1 |
| 21 | Plate Trolley 20 Tier | GTR3024 GETRA PT-20 | 60 × 60 × 161,5 | 1 |
| 22 | Lemari Sterilisasi 1 Pintu | GTR3074 GTP488B1 | 56 × 47 × 175 | 1 |
| 23 | Electric Cooker 4 Hot Plate + Oven | CRW-1085 Crown E-DSJ-700 | 70 × 75 × 91,5 | 1 |
| 24 | Meja Kerja Stainless 150 / condiment table (CUSTOM) | HKA1009 | 150 × 70 × 85 | 1 |
| 25 | Electric Deep Fryer 11,5 L (di atas condiment table) | GTR2186 GETRA EF-88V | 27,4 × 51,5 × 42 | 1 |
| 26 | Electric Convection Oven Countertop 4 Tray (di atas condiment table) | CRW-1089 Crown CO-4T | 59,5 × 53 × 57 | 1 |
| 27 | Upright Chiller 4 Pintu 960 L | SMG-0337 SC2-W4 | 122,9 × 80 × 191 | 1 |
| 28 | Meja Kerja Stainless 100 (CUSTOM) | HKA1010 | 100 × 70 × 85 | 1 |
| 29 | Custom Sink 1 Bowl (CUSTOM) | HKA1037 | 70 × 70 × 85 | 1 |
| 30 | Undercounter Workbench Chiller 1,5 m (CUSTOM) | HKA1040 | 150 × 70 × 85 | 1 |

**E dan F. Tambahan**
| No | Alat | Kode | Ukuran (cm) | Qty |
|---|---|---|---|---|
| 31 sampai 34 | Grease Trap SS 201 (CUSTOM), di bawah tiap sink | HKA1042 | 40 × 30 × 25 | 4 |
| 35, 36 | Water Filter 3 Tahap, di bawah sink bread workbench | GTR3054 GETRA RY-20T | 42 × 21 × 72 | 2 |
| 37 sampai 40 | Insect Killer | ACL1015 | ± 40 × 12 × 32, H 230 | 4 |
| 41 | Loyang Aluminium Berlubang 60 × 40 (set 10 pcs) | GTR3064 GETRA AP-6430P | 60 × 40 × 3 per loyang | 3 set (30 loyang) |

Catatan: baris 4 dan 24 memakai kode yang sama (HKA1009), begitu juga baris 3 dan 29 (HKA1037) serta 13 dan 30 (HKA1040). Itu memang dua unit di SO, bukan duplikat.

## 5. Barang di LKT yang tidak ada di SO
Dicatat pada 9 Des 2026 atas permintaan pemilik (daftar "ada di LKT, belum ada di Odoo"). Harga tidak ditulis di sini.
- POS (DOB-1007) dan pastry crimper (DOB-1006): sengaja belum masuk, sudah dikonfirmasi pemilik.
- Hood (ACL1081) dan ducting: sengaja belum masuk, sudah dikonfirmasi pemilik.
- Water purification (DOB-1001).
- Perlengkapan water bar di lantai 2 (lingkup berbeda, bukan layout lantai 1).

Sebaliknya, SO memuat barang yang tidak ada di LKT: grease trap, loyang, dan bakery trolley.

## 6. Dokumen dan hasil lain
- **Estimasi kebutuhan listrik** (`04_dokumen_estimasi_listrik`): dibuat 2 Des 2026 dari SO versi lama (merek GETRA, GEA, SKIPIO). Hasilnya: total terpasang ± 63,4 kW, 3 fasa, saran daya PLN min. 53 kVA, aman 66 kVA. **Sudah usang**: SO sekarang memakai Sinmag, Crown, dan Snow Village (deck oven 16,5 kW, convection oven 19 kW, mixer 2,2 kW, sheeter 0,55 kW, proofer 2,3 kW, dan seterusnya). Hitung ulang dari `calc.py` bila dibutuhkan.
- **Perbandingan RSA vs S00417** dan penawaran PT Royal Sutan Agung SQ-202612/00002 (`05_dokumen_INTERNAL_ada_harga`): INTERNAL, berisi harga modal dan margin. Jangan dibagikan ke pelanggan dan jangan dimasukkan ke layout. Catatan penting dari perbandingan itu: penawaran RSA hanya memuat loyang 3 pcs (SO butuh 30) dan grease trap 1 (SO butuh 4); alternatif GETRA/GEA dari RSA berkapasitas lebih kecil dari alat Sinmag di SO (proofer 15 vs 32 tray, convection 8 vs 10 tray, mixer 20 L vs 20 kg adonan).
- Daftar alat dan posisi di SO bisa dibandingkan lagi kapan saja dengan `06_sumber_build_layout/items.js`.

## 7. Yang masih terbuka
1. Foto produk untuk 4 alat non-custom masih memakai render 3D ("foto produk menyusul"): no. 18 (Crown CG-740), 19 (ice maker SNV1044), 23 (Crown E-DSJ-700), 26 (Crown CO-4T). Pemilik bilang akan membantu mencari fotonya. Setelah foto ada, masukkan ke `photos.json` (kunci = nomor alat), lalu build ulang.
2. Estimasi listrik perlu dihitung ulang dari SO terbaru bila masih dibutuhkan (bagian 6).
3. Ukuran Noodle Maker (HKA1041) hanya acuan; spesifikasi custom menunggu konfirmasi saat order.
4. Bakery Trolley JMC-16T: ukuran ± 51 × 72 × 170, dikonfirmasi saat order.
5. Layout ini belum dipublikasikan atau dikirim ke pelanggan oleh sesi ini; pemilik yang memutuskan.

## 8. Cara membangun ulang layout
Semua di `06_sumber_build_layout`.
1. Basis mesin: `basis_engine_Bu_Rini_V2/Layout_3D_Dapur_Bu_Rini_V2_LKT_survey_akhir.html` (layout Bu Rini V2, dipotong dan diganti bagian-bagiannya).
2. `mk.py` membaca basis tersebut, mengganti data dan builder dengan `items.js`, `room.js` (dinding dan bar dari koordinat LKT), `builders.js` (± 27 builder alat baru), `dims.js` (label dan garis ukuran), lalu menjalankan `ui_patch.py` (UI, foto, jalan, tabrakan). Path basis di `mk.py` baris 2 (`SRC=...`) disesuaikan dengan lokasi file. Keluarannya adalah `..._v17.html`.
3. Foto: `photos.json` (data-URI per nomor alat), sumber gambar di `ph/` (foto produk Odoo, nama file = id produk), `rr/` (render 3D produk custom, nama file = nomor alat) dan `jp/` (JPG kecil untuk di-embed).
4. Lapisan standar gestur dan Menu ditempel dengan `tools/standar-layout/terapkan.py` di repo (`ozhiythyko17-cmyk/Malika`, branch `claude/odoo-access-iqsfsw`):
   `python3 tools/standar-layout/terapkan.py Layout_..._v17.html`. Uji: `tools/standar-layout/uji-gestur.js`.
5. Pengujian cepat: `t.sh` membuat salinan uji yang membuka akses ke `__chk`, `__ROOM`, `__col`, `__person`. `chk.js`, `swing.js`, `wt2.js`, `gest.js`, `mouse.js` adalah skrip Playwright untuk cek tumpang tindih, ayunan pintu, jalan orang, dan gestur.

## 9. Isi zip
| Folder | Isi |
|---|---|
| `01_layout_3d_final` | Layout v17 standar (HTML dan zip Netlify) |
| `02_layout_arsip_versi_lama` | HTML v1 sampai v17 (arsip, tanpa lapisan standar) |
| `03_sumber_LKT` | LKT AS Design asli (PDF 51 halaman) dan hasil ekstraksi vektor halaman 3 (`p3.svg`, `p3_geo.json`) serta potongan gambar |
| `04_dokumen_estimasi_listrik` | Estimasi listrik (PDF, HTML, skrip) dari SO versi lama |
| `05_dokumen_INTERNAL_ada_harga` | Perbandingan RSA vs S00417 dan penawaran RSA. **Internal, jangan dibagikan** |
| `06_sumber_build_layout` | Sumber dan skrip build layout (bagian 8) |

## 10. Akses dan aturan kerja
- Odoo (MCP): hanya baca. S00417 = `sale.order` id 415. Penulisan SO hanya oleh sesi admin atas perintah pemilik.
- Sesi ini tidak bisa mengirim pesan ke sesi admin. Bila perlu perubahan SO atau produk baru, kirim spesifikasi lewat pemilik.
- Bahasa: Indonesia, ringkas. File HTML dikirim bersama zip-nya.
