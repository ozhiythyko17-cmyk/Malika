# Panduan membuat exhaust hood, ducting, fan CKE, dan end ducting di layout 3D PureTray

Untuk sesi yang membuat layout 3D (Three.js r147, satu file HTML). Isinya cara menggambar rangkaian exhaust yang sama dengan layout Bu Rini dan Cafe Gula Jawa. Tidak ada harga di dokumen ini. Harga tidak boleh masuk layout.

## 0. Istilah
Kata "ducting" dari pemilik berarti **seluruh rangkaian**: hood, riser, jalur utama, tembus dinding, fan, end ducting. Bukan pipa bulat di dinding.

| Bagian | Kode produk (contoh di SO) | Catatan |
|---|---|---|
| Hood stainless | MUH-1001 Hood Stainless S/S 201 (dijual per meter) | Dibuat custom mengikuti panjang hotline |
| Ducting BJLS kotak | MUH-1004 Square Ducting BJLS (per meter; 30×30, 35×35, 40×40, 50×50 cm) | BJLS = plat baja lapis seng |
| Neck ducting konek hood | MHM1006 | Dipakai di layout Bu Lia (4 neck) |
| Fan exhaust axial CKE | MUH-1002 Fan Exhaust 20 inch (CKE); 16 inch dan 14 inch (mis. MHM1009 di S00482) | CKE = merek fan axial |
| End ducting | tidak ada SKU sendiri | Penutup fan, digambar saja. Bila perlu dibuat, spesifikasi diberikan ke sesi admin |

Ukuran, kode, dan qty di layout **harus sama dengan SO terbaru** (baca Odoo, hanya baca). Bila pemilik bilang "ikutin penawaran", fan, hood, dan ducting mengikuti SO itu. Jangan menulis "blower 24 inci" atau ukuran lain yang tidak ada di SO.

## 1. Aturan standar (dari pemilik, berlaku untuk semua layout)
1. Ducting **kotak BJLS**: warna abu kebiruan dengan motif spangle halus, **flens siku** di tiap sambungan. Bukan pipa bulat.
2. Susunan: **riser** dari hood naik ke **1 jalur utama**. Jalur utama **menembus dinding lewat 1 lubang** (bukan 1 lubang per riser). Di luar dinding ada **axial fan yang ditutup end ducting**.
3. Jumlah riser: Bu Rini 3; Cafe Gula Jawa (Ibu Hasta) 2 dan **jangan dempet-dempetan**, digeser sejauh mungkin ke sisi yang diminta (di Gula Jawa ke kiri, balok plafon di x = 0). Sisanya sesuai arahan.
4. Ukuran penampang: Bu Rini riser 35 × 35 cm, jalur utama 50 × 50 cm. Gula Jawa seluruh ducting (riser dan jalur utama) 35 × 35 cm. Standar jalur utama 50 × 50 cm, sesuaikan bila plafon rendah atau ada balok.
5. Sisi atas ducting ± 15 cm dari plafon (Gula Jawa). Kalau ada balok atau plafon rendah, sesuaikan dan sebut singkat ke pemilik.
6. **Bingkai** penutup celah di sisi dalam dinding dan **pelat dudukan** di sisi luar dinding.
7. **End ducting** persegi, bukan bulat, tanpa jaring atau besi kecil di mulutnya (bagian 6).
8. Bentuk hood mengikuti hood Bu Rini, kecuali pemilik minta profil lain.
9. **Semua alat hotline (wok, kompor, deep fryer, noodle cooker) harus seluruhnya berada di bawah hood.** Hitung dari ukuran hood terhadap tepi depan dan samping tiap alat, periksa angkanya sebelum mengirim (bagian 8).
10. Terapkan instruksi pemilik secara harfiah. Jangan menukar posisi alat atas inisiatif sendiri.

## 2. Referensi kode (copy dari sini, jangan menulis dari nol)
| Layout | File | Yang dipakai |
|---|---|---|
| Bu Rini (3 riser, jalur utama 50×50, fan 20 inci) | `bu-rini/3d/Layout_3D_Dapur_Bu_Rini_v52_LKT_edit_mandiri.html`, cari komentar **"Ducting hood BJLS kotak"** dan **"hood exhaust"** | Pola dasar BJLS, flens, bingkai dinding, pelat dudukan, fan |
| Cafe Gula Jawa (2 riser 35×35, fan 14/16 inci, end ducting persegi) | `cafe-gula-jawa/Layout_3D_Dapur_Cafe_Gula_Jawa_REKOMENDASI_v40.html`, cari **"exhaust hood: bentuk seperti hood layout Bu Rini"** dan **"END DUCTING penutup axial fan"** | Versi paling baru, termasuk end ducting trapesium |
| Bu Lia (4 neck, header, run panjang, 2 fan inline, elbow di atap) | `bu-lia-ramen-solo/Layout_3D_Dapur_Ibu_Lia_Ramen_Solo_S00475_v11.html`, cari **"Hood hotline"** | Variasi bila ducting harus jalan jauh ke luar |

Helper yang sudah ada di tiap layout: `B(parent,w,h,d,mat,x,yTengah,z)` kotak (y = titik tengah), `mat({...})`, `THREE.ExtrudeGeometry`. Di Gula Jawa `B` dipanggil tanpa parent dan menambah ke grup `FR`. Ikuti pola file yang kamu salin.

## 3. Langkah 1: tentukan ukuran dulu (tulis angkanya)
1. Ambil dari layout atau pemilik: panjang dan kedalaman area hotline, posisi dinding tempat ducting keluar, tinggi plafon, ada balok atau tidak.
2. **Hood**: panjang = lebar deret hotline + selisih aman (hood minimal menutup tepi samping alat paling luar); kedalaman (depan-belakang) cukup menutup tepi depan alat paling depan; baca tinggi bawah dari aturan pemilik.
3. **Fan**: ikuti SO (14, 16, atau 20 inci). Diameter dalam meter: 14 inci ≈ 0,356; 16 inci ≈ 0,406; 20 inci = 0,508. Penampang end ducting menyesuaikan (bagian 6).
4. Tinggi jalur utama: tentukan dari plafon. Contoh Gula Jawa: plafon 2,741 m, ducting 35 × 35, titik tengah jalur utama `yT = 2,416` sehingga sisi atas ducting 2,591 m = ± 15 cm dari plafon.
5. Posisi riser dalam x: tentukan sesuai arahan (jangan dempet, jauhi balok).

## 4. Langkah 2: hood (profil miring)
Profil dibuat sebagai `THREE.Shape` di bidang (kedalaman, tinggi), lalu di-extrude sepanjang hood.
- Pola Gula Jawa (Ibu Hasta): belakang 50 cm, depan 25 cm, **bawah miring dari belakang ke depan, atas lurus**.
  ```js
  const hdp=0.85, hh=0.50;                  // kedalaman, tinggi belakang
  pf.moveTo(0,0); pf.lineTo(hdp,hh/2);      // bawah miring: belakang 0 -> depan hh/2
  pf.lineTo(hdp,hh); pf.lineTo(0,hh); pf.lineTo(0,0);   // atas lurus
  const hg=new THREE.ExtrudeGeometry(pf,{depth:HLn,bevelEnabled:false});
  hg.translate(0,0,-HLn/2); hg.rotateY(-Math.PI/2);     // arah panjang = sumbu x
  ```
  Dengan `HY` = tinggi bawah belakang hood: **tepi depan bawah = HY + hh/2** harus **180 cm** untuk Ibu Hasta (HY = 1,55, hh = 0,50: 1,55 + 0,25 = 1,80).
- Pola Bu Rini: profil yang sama prinsipnya (atas rata, bawah miring, lip filter di bawah); kedalaman 1,1 m, bisa dipisah jadi 2 unit di kiri-kanan tiang.
- Tambahkan **filter** (lip di tepi bawah depan): `B(HLn,0.04,0.06,filt,x,HY+hh/2+0.02,zb+hdp-0.04)`.
- Material hood: stainless terang `mat({color:0xdde2e7,roughness:.35,metalness:.55})`.

## 5. Langkah 3: ducting BJLS kotak (riser, jalur utama, tembus dinding)
1. **Material BJLS**: buat kanvas 256×256 abu `#b4bcc3` dengan bercak heksagon acak (spangle), jadikan `CanvasTexture`, fungsi `galv(rx,ry)` mengklon tekstur dan mengatur `repeat` supaya motif tidak melar. Salin dari file referensi, jangan menulis ulang.
2. **Flens siku** (`fm`, abu `0x8f98a1`): empat batang 3 × 3 cm membingkai tiap sambungan, sedikit lebih besar dari penampang (`o = 0.05`).
3. **Riser** (tiap riser = 1 kotak vertikal, penampang `A` × `A`) dari **atas hood** (`ry0 = HY + hh`) naik ke **bawah jalur utama** (`ry1 = yT − tinggi jalur/2`). Beri flens di dasar riser (di atas lubang hood).
4. **Jalur utama** = 1 kotak horizontal, penampang sama (Gula Jawa 35 × 35, Bu Rini 50 × 50), memanjang dari sedikit di kiri riser pertama sampai **menembus dinding** ke sisi luar. Kedua ujung dalam ditutup. Beri flens di titik sambung riser dan di tengah antar riser.
5. **Satu lubang dinding**: jalur utama menembus dinding hanya satu kali. Panjangnya berhenti di sisi luar dinding (`xw = tepi dalam + tebal dinding`).
6. **Bingkai di sisi dalam dinding** (menutup celah antara ducting dan lubang): empat batang tipis di sekeliling ducting, sedikit lebih lebar dari penampang. **Pelat dudukan di sisi luar**: empat batang membentuk bingkai persegi di dinding luar.
7. Kalau jalur utama menembus dinding yang ada **balok atau tiang**, geser posisi tembus; kalau ada ganjalan, kabari pemilik, jangan memindahkan alat sendiri.

## 6. Langkah 4: fan axial CKE dan end ducting
**Fan** (di luar dinding, tepat setelah pelat dudukan):
- Housing silinder berongga `CylinderGeometry(r,r,panjang,36,1,true)` diputar mengikuti sumbu ducting. `r` = jari-jari fan: 14 inci 0,178; 20 inci 0,29 (housing di Bu Rini, Ø 58 cm).
- Dua cincin flens `TorusGeometry` di kedua ujung housing.
- Rotor: grup berisi 6 bilah (`BoxGeometry` tipis dengan `rotation` miring) + hub silinder di tengah. Masukkan ke array `fans` supaya berputar di loop animasi (`rotor.rotation.x += ...`). Dukung tombol "simulasi" bila layout punya.
- Panjang fan (Gula Jawa 0,30 m) dihitung dari muka pelat dudukan.

**End ducting** (penutup fan, wajib):
- Persegi, **bukan bulat**. Tujuan: fan tidak terlihat dari luar, terlindung hujan dan debu, tampak rapi.
- Panjang **menutup seluruh fan**; sisi bawah harus ≥ panjang fan + 3 cm (Gula Jawa: fan 30 + 3 cm, sisi bawah 35 cm).
- **Sisi atas lebih panjang dari sisi bawah**, **ujung dipotong miring**, sisi samping **trapesium**. Tanpa jaring atau besi kecil di mulutnya.
- Bingkai di dinding (batang tipis atas, bawah, kiri, kanan di dinding luar).
- Ukuran mengikuti fan:

| Fan | Atas | Bawah | Lebar | Acuan |
|---|---|---|---|---|
| 14/16 inci (Gula Jawa) | 50 cm | 35 cm | 50 cm, tinggi 44–46 cm | `Layout_3D_..._Cafe_Gula_Jawa_REKOMENDASI_v40.html` |
| Fresh air Bu Rini | 50 cm | 35 cm | menyesuaikan | `Ducting_Fresh_Air_Bu_Rini` dan layout v53 |
| Exhaust 20 inci | 68 cm | 38 cm | 74 cm | `Ducting_Fresh_Air_Bu_Rini` |

  Pola kode (Gula Jawa):
  ```js
  const EW=0.50, EH=0.44, As=0.50, Bs=0.35, et=0.004;   // lebar, tinggi, sisi atas, sisi bawah, tebal plat
  // plat atas (panjang As) dan plat bawah (panjang Bs), keduanya EW lebar
  // sisi samping = ShapeGeometry trapesium: (0,-EH/2) -> (Bs,-EH/2) -> (As,EH/2) -> (0,EH/2)
  // bingkai di dinding: 4 batang tipis di muka dinding luar
  ```
- Mulut end ducting **tidak** diberi jaring, kisi, atau besi. Kalau pemilik minta menutup hewan atau serangga, itu perubahan terpisah.

## 7. Variasi: ducting panjang (pola Bu Lia)
Dipakai bila ducting harus jalan jauh ke luar ruangan, bukan hanya tembus dinding terdekat.
- Hood 4,8 × 1,0 × 0,6 m dengan **4 neck** (35 × 35) ke **header** horizontal (50 × 35) di atas hood.
- Dari header, **run** ducting ke area keluar, lalu **riser** naik menembus dak atas.
- **Fan inline** (2 unit 20 inci dalam casing transparan 62 × 62 × 50 cm, satu dekat hood supaya hisapan maksimal) dipasang **di dalam run**, dengan flens di kedua sisi.
- **End ducting berupa elbow 90°** di atas dak; arah mulut elbow ditentukan pemilik.
- Total panjang ducting di layout harus cocok dengan qty ducting di SO (Bu Lia 14 m). Bila selisih, hitung: header + run + neck + riser + elbow, dan laporkan angkanya ke pemilik, jangan diam-diam mengubah SO.
- Dua layout dengan hood yang sama (mis. S00475 dan S00478) **harus memakai parameter ducting yang identik** (`yF`, `RZR`, posisi run).

## 8. Langkah 5: pasang ke daftar alat dan klik info
- Beri nomor sendiri pada ITEMS untuk tiap bagian (hood, ducting, fan, neck bila ada), isi `brand` dengan kode SO dan `size` dengan ukuran yang sama dengan SO. Contoh Bu Lia: #27 ducting, #29 hood, #30 fan 20 inci (2 unit), #31 neck.
- Hubungkan ke grup 3D supaya bisa diklik dan disorot: `byNo(29).groups=[hoodGroup]; byNo(27).groups=[ductGroup]; byNo(30).groups=[window.__fans]`.
- Kartu info harus punya foto: hood dan ducting custom pakai **render 3D** dengan label "Render 3D (produk custom)", fan CKE pakai foto Odoo bila ada.
- Label dan ukuran hood/ducting hanya muncul lewat Menu (Nama alat, Ukuran dan jarak). Saat pertama dibuka tidak ada teks melayang.

## 9. Pemeriksaan wajib sebelum kirim
1. **Hotline di bawah hood (angka).** Untuk tiap alat hotline hitung tepi kiri, kanan, belakang, depan dan pastikan semuanya di dalam kotak hood (proyeksi lantai). Contoh cek:
   ```js
   // hxa,hx1 = ujung kiri/kanan hood; zb = dinding belakang; hdp = kedalaman hood
   ITEMS.filter(i=>i.zone==='hot').forEach(i=>{
     const ok = (i.x-i.w/2)>=hxa && (i.x+i.w/2)<=hx1 && (i.z+i.d/2)<=zb+hdp;
     console.log(i.no, i.name, ok);
   });
   ```
   Cetak hasilnya (benar semua) dan sebut singkat ke pemilik.
2. Tepi depan bawah hood = nilai yang diminta (Ibu Hasta 180 cm).
3. Sisi atas ducting ± 15 cm dari plafon (atau sesuai arahan), tidak menembus balok.
4. Jumlah riser sama dengan arahan dan tidak dempet.
5. **Satu** lubang dinding. Bingkai dalam dan pelat luar ada.
6. End ducting: persegi, panjang menutup fan, atas > bawah, ujung miring, tanpa jaring, bingkai di dinding. Fan tidak terlihat dari luar.
7. Kode, ukuran, dan qty sama dengan SO terbaru (baca Odoo hanya baca). Barang yang tidak ada di SO tidak digambar.
8. Tidak ada harga di layout.
9. Uji halaman: tidak ada error JS di konsol, screenshot tampak atas, tampak depan, dan dari luar dinding (cek end ducting).
10. Setelah menempelkan lapisan standar (`tools/standar-layout/terapkan.py`), jalankan uji gestur dan kirim hasilnya.

## 10. Kesalahan yang pernah terjadi (jangan diulang)
- Ducting digambar **pipa bulat** di dinding. Harus kotak BJLS dengan flens.
- **3 lubang** di dinding. Harus 1 lubang.
- End ducting bulat atau dengan jaring dan besi kecil di mulutnya. Harus persegi, tanpa jaring.
- Riser **dempet-dempetan** (Gula Jawa). Harus 2 dan digeser sejauh mungkin.
- Fan ditulis "blower 24 inci" atau ukuran lain yang tidak ada di SO. Ikuti SO.
- Hotline tidak seluruhnya di bawah hood.
- Menukar posisi alat atas inisiatif sendiri (mis. noodle cooker dan fryer tertukar). Terapkan arahan harfiah: noodle cooker di kiri dekat sink, fryer di kanan dekat wok (Ibu Hasta).
- Ducting dua layout kembar tidak identik (Bu Lia S00475 vs S00478).

## 11. Hal yang tidak dilakukan sesi ini
- Tidak menulis ke Odoo. Kalau SKU hood, ducting, atau end ducting belum ada, kirim spesifikasi (ukuran, bahan, konfigurasi) lewat pemilik ke sesi admin dan biarkan admin menginput produk.
- Tidak mengirim apa pun ke luar tanpa perintah.
