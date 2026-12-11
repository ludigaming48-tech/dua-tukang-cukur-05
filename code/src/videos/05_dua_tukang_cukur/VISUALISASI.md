# VISUALISASI — 05_dua_tukang_cukur "Pilih Tukang Cukur yang Jelek" (v1, 11 Des 2026)

Gerbang sebelum build kode adegan. Semua yang di sini harus terlihat di still/render; bila still membuktikan lain, ubah VISUALISASI dulu, baru kode.

## 1. Palet (siang cerah — beda total dari hijau-biru sawah 04 dan jingga sore 03)

| peran | warna | kode |
|---|---|---|
| Biru tua (warna utama, celemek Beni) | biru tua | `#1e3a5f` |
| Krem (dinding toko, papan) | krem | `#f4ead6` |
| Merah bata (warna pahlawan) | merah bata | `#b2391f` |
| Kuning Sinta / kata kunci | kuning cerah | `#f2c230` |
| Abu jalan / trotoar | abu | `#8a8a86` |
| Langit siang | biru-cyan bersih | `#7ec8e3` |
| Kayu kursi / bingkai cermin | coklat kayu | `#6b4a2f` |
| Baja gunting | abu baja | `#7e858d` |

3 warna utama: biru tua `#1e3a5f` + krem `#f4ead6` + merah bata `#b2391f`. 1 aksen: kuning `#f2c230`. 1 warna pahlawan: merah bata `#b2391f` (fasad BARBER SHOP dari kit + celemek Jono + highlight grafik).
Waktu: `day` siang cerah sepanjang video. Cahaya dari kanan (timur), bayangan pendek ke kiri (barat) di semua shot luar.

## 2. Karakter — siluet + kostum (semua id baru `ck_*`, bukan daur ulang 04/03)

Kepala semua: bola putih/krem gaya kit, outline gelap. Pembeda = rambut + warna + bentuk kepala + ukuran. **Tanpa topi di ketiga tokoh utama** (beda dari udeng/peci/caping 04/03).

| id / peran | siluet kepala | rambut | kostum (≤3 warna) | properti tangan | pembeda vs 04/03 |
|---|---|---|---|---|---|
| `ck_beni` Beni (tukang cukur A, rapi) | lonjong rapi (w1.02 h0.98, jaw 0.06, sq 2.2), kumis rapi | **belah rapi** (`part`, hitam `#2a1f1a`) | rompi/celemek biru tua `#1e3a5f`, kemeja krem `#f4ead6`, dasi bata `#b2391f`, celana `#2a2a33` | **gunting** baja | 04 Darto: udeng merah + hijau + kumis putih; 03 Sarto: caping + kaus bata — Beni tanpa topi, biru tua |
| `ck_jono` Jono (tukang cukur B, berantakan) | kotak miring (w1.05 h0.97, jaw 0.12, sq 2.4, tilt −0.12) | **acak** (`kid`, hitam `#1e1a22`) | rompi/celemek merah bata `#b2391f`, kemeja krem `#f4ead6`, dasi biru `#1e3a5f`, celana `#3a2a26` | **sisir** hitam | 04 Lurah: peci + batik biru; Jono tanpa topi, rambut acak, merah bata |
| `ck_sinta` Sinta (pendatang) | bulat (w1.0 h0.99, jaw −0.05, sq 2.05, tilt 0.08) | **wave** (coklat `#5a2e1e`) | dress kuning cerah `#f2c230`, second krem `#fbf7ee`, aksen biru tua `#1e3a5f` | **koper** coklat | 04 Sari: kepang + dress kuning + kecil (0,64×) — Sinta dewasa (1,0×), wave, bawa koper |
| warga ×2 (kerumunan kecil, tanpa nama) | dari library (`pekerja`, `pekerja2`) | cap / caping (boleh — bukan tokoh utama) | hijau/coklat kusam | — | hanya latar, tertawa lalu antre |

Ekspresi per tokoh (dari beat sheet): Beni smug → neutral → proud; Jono smug → surprised → happy; Sinta worried → surprised → happy; warga smirk → grin → happy.

## 3. Denah set — BarberWorld (satu lokasi, koordinat dunia kit: x kanan/timur, z ke kamera)

Fasad BARBER SHOP sudah ada di kit downtown (townData.ts): x −20..−14,6, fasad z=4,12, papan nama merah bata `#b2391f`, awning merah/krem. Trotoar z 4,25–8,3; kamera z 9–12.

```
z=-1.88..4.27 ── fasad toko (kit): BARBER SHOP x -20..-14,6 · HARDWARE x -14,6..-9,6
z=4.35..4.6  ── CERMIN BESAR (x -18,05..-16,55, tinggi 2,1 m, menghadap +z) ★
z=4.45..4.65 ── PAPAN ILUSTRASI logika (x -16,0..-14,4, tinggi 1,0 m, menghadap +z) — v1.5: dulu x -15,7..-13,5, tinggi 2,0 m
z=5.05..5.55 ── KURSI BENI (x -19,35..-18,65) · KURSI JONO (x -16,65..-15,95)
z=5.8        ── Sinta di depan cermin (shot cermin, x -17,3)
z=6.1        ── Beni (x -19,0) · Jono (x -16,3) — posisi rumah
z=6.15..6.45 ── PAPAN HARGA "2 TUKANG CUKUR / Rp15.000" (x -13,8..-12,2)
z=6.9        ── JALUR JALAN Sinta (x -8 → -14,3) · Sinta ejek (x -14,3) · warga (x -11,9 / -11,1)
z=7.78..8.02 ── LAMPU JALAN kit (x -15,75) — JANGAN taruh tokoh/kamera di sini
z=9..12      ── kamera (WS/MS/CU menghadap -z ke fasad)
```

Aturan jarak (dari check_logic PS): orang tidak boleh masuk kotak solid (+ margin 0,16 m). Awning toko (z 4,12..5,37) memaksa semua orang berdiri z ≥ 5,54 di depan toko; papan harga memaksa jalur jalan di z 6,9. Jarak antar orang dijaga ≥ 0,6 m (gates LOGIC PP: 0,4 m).

## 4. Properti pusat — CERMIN BESAR (aspek 34, tampil 3×)

Cermin berdiri di depan fasad (x −18,05..−16,55, z 4,35..4,6, tinggi 2,1 m): bingkai kayu coklat `#6b4a2f`, permukaan kaca biru-abu terang. **Pantulan dilukis** (aspek 39 — engine tidak punya refleksi nyata): tekstur kanvas 1024×1536 berisi gradien kaca + siluet kepala Beni (bola putih + rambut belah rapi hitam + bahu biru tua) di sisi kanan + kilau diagonal putih. Tampil: hook (WS, di belakang Beni/Jono) → ECU shot `cermin` → penutup (WS callback, di belakang Sinta duduk).

## 5. Papan ILUSTRASI — logika saling cukur (aspek 37, kanvas 2048×1300, tanpa teks kecil)

| # | elemen | gambar | warna kunci |
|---|---|---|---|
| 1 | Judul | "SALING CUKUR" | merah bata `#b2391f` di krem |
| 2 | Kepala Beni → Jono | Kepala bulat putih + rambut belah + bahu biru tua, panah ke kanan | biru tua `#1e3a5f` |
| 3 | Kepala Jono → Beni | Kepala bulat putih + rambut acak + bahu merah bata, panah ke kiri | merah bata `#b2391f` |
| 4 | Kesimpulan | "RAPI = HASIL JONO · ACAK = HASIL BENI" | tinta `#241726` |

## 6. Papan harga (aspek 41, kanvas 2048×1200)

"2 TUKANG CUKUR" (besar, tinta) / "Rp15.000" (besar, merah bata) / "SEKALI CUKUR" (kecil, tinta). Berdiri di trotoar (x −13,8..−12,2, z 6,15..6,45) — angka narasi "Lima belas ribu" dibayar visual di shot `penutup`.

## 7. Visual per-shot (13 shot, 61,75 dtk — MIXED)

| # | shot (detik) | framing | yang terlihat |
|---|---|---|---|
| 1 | hook 0,15–2,99 | WS high-angle el 20 | Fasad BARBER SHOP merah bata + cermin + Beni & Jono di kursi; kring bel; tag CERITA FIKTIF |
| 2 | beni 2,99–8,37 | MS Beni, push | Beni present → point, gunting di tangan; Jono kecil di latar |
| 3 | jono 8,37–14,11 | MS Jono, push | Jono present → point, sisir di tangan; Beni kecil di latar |
| 4 | sinta 14,11–19,49 | MS tracking dolly | Sinta berjalan dari timur (x −8 → −14,3) + koper di sisi; toko mendekat |
| 5 | ejek 19,49–24,59 | MCU warga, push | 2 warga tertawa (bounce, grin); Sinta worried di sisi |
| 6 | cermin 24,59–30,73 | ECU cermin → MS Sinta | Cermin + pantulan Beni dilukis + kilau; Sinta surprised; stamp 1 CERMIN |
| 7 | sendiri 30,73–33,83 | MS berdua, dolly | Beni + Jono cross, neutral |
| 8 | saling 33,83–35,73 | MCU berdua, push | Beni + Jono saling tunjuk (point) |
| 9 | rapi 35,73–39,23 | CU Beni, push | Kepala rapi Beni; Jono point ke Beni; cek gunting |
| 10 | acak 39,23–43,13 | CU Jono, push | Kepala acak Jono; Beni point ke Jono; cek gunting |
| 11 | ternyata 43,13–47,57 | ECU papan → MS | Papan ILUSTRASI logika + bars 2D BENI/JONO; tag ILUSTRASI |
| 12 | batasan 47,57–55,71 | MS Beni + papan | Beni point ke papan, neutral; tag ILUSTRASI |
| 13 | penutup 55,71–61,75 | WS callback (bingkai = hook) | Sinta duduk di kursi Jono + Jono present + Beni + warga antre; label Rp15.000; cermin di belakang |

Caption di semua shot: putih tebal + outline hitam, 1–3 kata, pusat 70% tinggi, kata kunci kuning; area 62–78% kosong untuk caption (wajah di atas 60%).

## 8. Storyboard

Lihat `storyboard.html` (10 panel: palet, 3 tokoh, denah dari atas, 7 framing kunci). Buka di browser.
