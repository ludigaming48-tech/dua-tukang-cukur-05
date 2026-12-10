# VISUALISASI — 04_padi_salibu "Dipotong, Malah Panen Lagi" (v1, 10 Des 2026)

Gerbang sebelum build kode adegan. Semua yang di sini harus terlihat di still/render; bila still membuktikan lain, ubah VISUALISASI dulu, baru kode.

## 1. Palet (pagi cerah — beda total dari sore jingga 03 dan krem-oranye 02)

| peran | warna | kode |
|---|---|---|
| Hijau padi muda (warna pahlawan) | hijau terang | `#7ed321` |
| Hijau padi tua | hijau daun | `#3a9a4a` |
| Biru air sawah | biru air | `#2a7fb8` |
| Langit pagi | biru-cyan bersih | `#7ec8e3` |
| Lumpur pematang | coklat lumpur | `#7a5a32` |
| Padi menguning (petak C) | kuning jerami | `#d8b83a` |
| Kuning kata kunci / dress Sari | kuning cerah | `#f2c230` |
| Kayu gubuk | coklat kayu | `#8a5a32` |

3 warna utama: hijau padi `#3a9a4a` + biru air `#2a7fb8` + lumpur `#7a5a32`. 1 aksen: kuning `#f2c230`. 1 warna pahlawan: hijau padi muda `#7ed321`.
Waktu: `day` pagi cerah sepanjang video (aspek 30). Cahaya dari kanan (timur), bayangan pendek ke kiri (barat) di semua shot luar.

## 2. Karakter — siluet + kostum (semua id baru `slb_*`, bukan daur ulang 03/02)

Kepala semua: bola putih/krem gaya kit, outline gelap. Pembeda = topi/rambut + warna + bentuk kepala + ukuran.

| id / peran | siluet kepala | penutup kepala / rambut | kostum (≤3 warna) | pembeda vs 03 |
|---|---|---|---|---|
| `slb_darto` Pak Darto | lonjong (w1.04 h0.97, jaw 0.10, sq 2.3), kumis putih | **udeng batik merah** `#b8322a` + pita emas (HatKind baru, kain lilit + simpul depan — TANPA caping) | kemeja hijau `#3a9a4a`, second krem `#f4ead6`, celana lumpur `#7a5a32`, sandal `#3a2620` | 03 Sarto: caping + kaus bata + sarung — Darto tanpa caping, udeng merah, kumis putih |
| `slb_sari` Sari (cucu) | bulat ceria (w1.0 h1.0, sq 2.0), scale 0.64, headK 1.12 | **kepang dua sisi** (HairStyle baru, dua jalinan turun ke bahu + pita merah) | dress kuning cerah `#f2c230`, second putih `#fbf7ee`, aksen hijau `#3a9a4a`, sandal | 03 tidak ada anak; paling kecil di video, warna paling terang |
| `slb_lurah` Lurah | kotak (w1.03 h0.98, jaw 0.08, sq 2.35) | **peci hitam** `#1e1a22` + pita emas | batik biru `#2a5f9a`, second krem `#f4ead6`, sarung coklat `#6b4a2a`, sandal | 03 pemilik: suit coklat tanah + tanpa topi — Lurah peci + batik biru |
| warga (kerumunan kecil, tanpa nama) | dari library (pekerja/cap) | caping (boleh — bukan tokoh utama) | hijau/coklat kusam | hanya latar, maks 2 orang, tidak bicara |

Ekspresi per tokoh (dari beat sheet): Darto smug → neutral → proud; Sari worried → surprised → happy; Lurah worried → surprised → happy; warga smirk → grin → surprised.

## 3. Denah set — SawahWorld (satu lokasi, koordinat dunia kit: x kanan/timur, z ke kamera)

```
z=-10 ── batas sawah jauh: palem + rumpun bambu (x -16, +16)
z=-6  ── GUBUK (x -9, atap jerami) · palem (x +13)
z=-4..2 ── PETAK A (x -14..-4): padi tinggi hijau 0,9 m, air mengkilap
           PETAK B (x -3..+5): tunggul pendek 0,15 m + tunas hijau 0,25 m, air + riak
           PETAK C (x +6..+16): padi menguning 0,8 m, air mengkilap
z=2.5 ── PAPAN PANEN (x +3, menghadap +z) · PAPAN ILUSTRASI (x +8, z 1,5, menghadap +z)
z=3.0 ── KARUNG PADI: 10 karung petak A (x -6, z 3,2) · 6 karung petak C (x +11, z 3,2)
z=4.0 ── PEMATANG (jalan tanah, lebar 1,2 m, x -14..+16) — tokoh berjalan/berdiri di sini
z=4.5 ── SABIT di tonggak kayu (x -1, z 4,2)
z=9..12 ── kamera (travel barat→timur sepanjang pematang)
```

Papan PANEN: "PANEN 1 — 10 KARUNG" (bar hijau penuh) / "PANEN 2 — 6 KARUNG" (bar hijau 60%). Papan ILUSTRASI: 3 langkah (1. POTONG 20 CM → 2. TUNAS DARI RUAS → 3. PANEN LAGI) + Tag "ILUSTRASI".
Air: bidang air di tiap petak (material water swamp, opacity 0,8) memantulkan langit; riak (ring) hanya di petak B saat beat tunas/panen.

## 4. Papan ILUSTRASI — 3 langkah (aspek 28, kanvas 2048×1200, tanpa teks kecil)

| # | langkah | gambar | warna kunci |
|---|---|---|---|
| 1 | POTONG 20 CM | Batang padi tegak + garis potong merah + sabit kecil; label "20 CM" | merah `#c8372a` + hijau |
| 2 | TUNAS DARI RUAS | Tunggul pendek + 3 tunas hijau dari ruas bawah + akar baru | hijau muda `#7ed321` |
| 3 | PANEN LAGI | Padi menguning + karung; label "6 KARUNG" | kuning `#d8b83a` |

## 5. Visual per-shot (3 shot, 55,75 dtk — travel kamera di dalam shot)

| # | shot (detik) | framing | yang terlihat |
|---|---|---|---|
| 1 | sawah 0,15–22,03 | WS sawah → travel dolly timur → MS Darto → ECU sabit | Petak A hijau luas, langit biru-cyan, Darto di pematang (udeng merah), Lurah + warga datang, sabit di tonggak; kilau embun |
| 2 | tunas 22,03–37,47 | ECU tunas → MCU Sari → MS papan PANEN | Tunggul + tunas hijau + riak air; Sari menghitung (kepang kuning); papan PANEN 1/2 + bars 2D |
| 3 | panen 37,47–55,75 | ECU papan ILUSTRASI → WS petak C pull-back → MS Lurah/Darto | Papan 3 langkah + label 20 CM; petak C menguning + 6 karung; callback bingkai shot 1 (Darto di pematang, proud) |

Caption di semua shot: putih tebal + outline hitam, 1–3 kata, pusat 70% tinggi, kata kunci kuning; area 62–78% kosong untuk caption (wajah di atas 60%).

## 6. Storyboard

Lihat `storyboard.html` (10 panel: palet, 3 tokoh, denah dari atas, 5 framing kunci + 1 panel grafik 2D). Buka di browser.
