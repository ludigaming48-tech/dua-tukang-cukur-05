# 11 · Lembar Adaptasi Tema — 04_padi_salibu "Dipotong, Malah Panen Lagi"

**Judul:** Dipotong, Malah Panen Lagi  **Versi:** v1  **Bahasa:** ID  **Fakta / Fiksi (label fiksi dipasang?):** Fakta salibu (2+ sumber/klaim, lihat BRIEF) + fiksi ringan (tokoh + angka karung) — label "CERITA FIKTIF" di grafik 2D + deskripsi unggahan
**Keluarga potongan:** continuous (A)  **Target durasi:** 55,75 dtk (111 kata, 2,00 kata/dtk estimasi)  **Suara:** belum ada (VOICE_PLACEHOLDER; narator perempuan + suling bambu direncanakan)

## A. Naskah ringkas
- Hook (1 kalimat): Padi ini dipotong sampai pendek, sebulan kemudian panen lagi.
- Mekanisme yang diperlihatkan (ILUSTRASI): Batang dipotong dua puluh senti, tunas tumbuh dari ruas bawah, akar baru, tanpa benih baru.
- Twist / penutup: Panen kedua 6 karung tanpa tanam ulang — "Jadi panennya dua kali, modalnya sekali."

## B. 19 aspek untuk cerita ini
| # | Aspek | Keputusan untuk cerita ini | Di kit? |
|---|---|---|---|
| 1 | Resolusi | 1080×1920, 30 fps (tetap) | ada |
| 2 | Gerak kamera | Travel/dolly menyusuri pematang sawah; push-in pelan ke sabit, tunas, papan; pull-back reveal petak C; tanpa whip | ada |
| 3 | Pola kamera (keluarga + pola per beat) | A continuous, 3 shot: WS sawah → travel MS Darto → ECU sabit → travel ECU tunas → MS papan → travel ILUSTRASI → WS petak menguning → callback | ada |
| 4 | Suara (narasi, musik latar, SFX, −14 LUFS) | Narator perempuan, suling bambu, SFX air/angin/tebas/pot; target −14 LUFS, TP ≤ −1,5 | ubah (suara belum ada) |
| 5 | Caption/teks (kata kunci kuning yang mana?) | Putih + kuning: panen, tunas, enam, sepuluh, dua, sekali, sabit, ruas, benih | bangun (highlight caption + overlay) |
| 6 | Warna (palet 3–5, warna pahlawan, jadwal cahaya) | Hijau padi `#3a9a4a`/`#7ed321` + biru air/langit `#2a7fb8`/`#7ec8e3` + lumpur `#7a5a32`; pahlawan hijau padi muda `#7ed321`; petak C menguning `#d8b83a`; pagi cerah `day` sepanjang video | ada |
| 7 | Karakter (nama + peran, maks 6) | slb_darto petani, slb_sari cucu, slb_lurah kepala desa (3 bernama) + kerumunan kecil warga tanpa nama (2–3, dari library) | bangun (3 baru) |
| 8 | Kostum (topi + warna + properti tangan per tokoh) | Darto: udeng batik merah + kemeja hijau + kumis putih, sabit. Sari: kepang + dress kuning cerah. Lurah: peci hitam + batik biru | bangun (udeng + kepang baru; peci ada) |
| 9 | Aksi karakter (kata kerja per beat) | Lihat beat sheet: angkat sabit, menunjuk papan/tunas, menghitung, berjalan, tertawa, tersenyum | ada |
| 10 | Latar tempat (lokasi utama + pendukung, denah lantai kosong) | Sawah pagi: 3 petak (A tinggi hijau, B tunggul+tunas, C menguning) + pematang + gubuk + papan + karung; denah di VISUALISASI.md | bangun (SawahWorld dari kit swamp) |
| 11 | Efek (maks 1–2 besar, di beat mana) | Riak air (tunas/panen), pop tunas (tunas), kilau embun (sawah); tanpa DOF/whip blur | ada (riak dari swamp) |
| 12 | Ekspresi wajah (beat puncak) | Darto smug→neutral→proud; Sari worried→surprised→happy; Lurah worried→surprised→happy | ada |
| 13 | Penambahan karakter (siapa, kenapa) | slb_darto, slb_sari, slb_lurah (peran baru di naskah) + HatKind udeng + HairStyle kepang | bangun |
| 14 | Adegan per shot (beat sheet di bawah) | 3 shot, 11 beat | ada |
| 15 | Properti pahlawan (3–6) | Sabit, batang 20 cm, tunas baru, papan PANEN 1/2, karung padi, papan ILUSTRASI | bangun |
| 16 | Komposisi (ukuran shot, ruang caption 66–74 %) | Subjek tengah, wajah di atas 60%, ECU benda besar, area caption kosong | ada |
| 17 | HD tanpa blur (`dof=0`, anti-alias, tekstur 2048) | `nolens+nonoise`, PNG, CRF 16; tekstur papan 2048 px langsung | ada |
| 18 | Ritme cut (cut/menit target, titik whip/dissolve) | 2,2 cut/menit (3 shot / 55,75 dtk); tanpa whip/dissolve | ada |
| 19 | Grafik HD (daftar label, bar, papan, ILUSTRASI) | Overlay 2D: tag ILUSTRASI, tag CERITA FIKTIF, label 20 CM, bars PANEN 1:10 vs PANEN 2:6, stamp 6 KARUNG; skin sawah (SKIN hijau-biru) | bangun (overlay.tsx + graphics.ts) |

## C. Tambahan khusus tema
| Aspek tambahan | Keputusan | Di kit? |
|---|---|---|
| 28. Aturan salibu/fakta | Potong 20 cm (15–20), hasil 60% (55–70,5%), tunas dari ruas bawah + akar baru, tanpa tanam ulang/benih baru; hook "sebulan" = pemadatan dramatis (dicatat di BRIEF) | ada (tabel fakta) |
| 29. Kamera continuous tanpa cut | 3 shot; ganti adegan lewat travel kamera; tiap beat punya kunci kamera + `why` | ada |
| 30. Pagi cerah sebagai penanda waktu | `day` sepanjang video; cahaya timur, bayangan pendek; petak C menguning = waktu berlalu | ada |
| 31. Air sawah sebagai cermin/reveal | Air pantulkan langit; ECU riak → pull-back petak C menguning | bangun (water + riak) |
| 32. Papan PANEN 1/2 sebagai bukti angka | Papan di dunia + bars 2D: PANEN 1 = 10 karung, PANEN 2 = 6 karung; angka "enam" dibayar visual 6 karung di shot panen | bangun |
| 33. Tiga petak = tiga waktu | Petak A (dulu: padi tinggi), B (kini: tunggul + tunas), C (nanti: menguning) — satu lokasi, tiga waktu, dibaca lewat travel kamera barat→timur | bangun |

## D. Beat sheet
| # | Beat / kalimat | Shot | Lokasi | Tokoh | Aksi | Ekspresi | Properti | Kamera (gerak + pola) | Transisi | Efek | Grafik |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Padi ini dipotong sampai pendek, sebulan kemudian panen lagi. | sawah | Petak A, pematang | Darto (jauh, di pematang) | idle → present | smug | padi tinggi | WS sawah, dolly pelan barat→timur | — | kilau embun | CERITA FIKTIF |
| 2 | Namanya Pak Darto. Tetangga bilang sawahnya sudah mati. | sawah | Pematang tengah | Darto, 2 warga | present, walk | neutral; warga smirk | — | MS Darto, push 1,05 | travel | — | — |
| 3 | Lurah datang membawa warga. "Pak Darto, kok sawahnya botak?" | sawah | Pematang tengah | Lurah, warga | walk → cross | worried | — | MS Lurah, dolly | travel | — | — |
| 4 | Tetangga tertawa. "Sawah botak mana bisa panen?" | sawah | Pematang tengah | Warga | bounce | grin | — | MCU warga, push | travel | — | — |
| 5 | Darto mengangkat sabitnya. "Saya tidak menanam lagi. Saya memotong." | sawah | Petak B | Darto | present → point | smug | sabit | MS → ECU sabit di "sabitnya" | travel | — | label SABIT? tidak — label 20 CM nanti |
| 6 | Dari batang pendek itu, tunas hijau muncul dari ruas bawah, satu demi satu. | tunas | Petak B | Darto, Sari | point → think | surprised → happy | tunggul + tunas | ECU tunas, dolly pelan | cut (shot 2) | pop tunas, riak air | ILUSTRASI (tag kecil) |
| 7 | Sari menghitung tunasnya. "Kakek, ini cuma rumput, kan?" | tunas | Petak B | Sari | point, think | worried | tunas | MCU Sari, push | travel | — | — |
| 8 | Darto menunjuk papan. "Panen pertama, sepuluh karung. Yang ini, enam." | tunas | Papan PANEN | Darto, Sari | point | proud | papan PANEN 1/2 | MS papan → ECU bar di "enam" | travel | — | bars PANEN 1:10 / PANEN 2:6 |
| 9 | Batang dipotong dua puluh senti, tunas tumbuh dari ruas bawah, akar baru, tanpa benih baru. | panen | Papan ILUSTRASI | Darto | point | neutral | papan ILUSTRASI 3 langkah | ECU papan ILUSTRASI, dolly | cut (shot 3) | — | ILUSTRASI + label 20 CM |
| 10 | Dua bulan kemudian, padi itu menguning lagi. Enam karung, tanpa tanam ulang, tanpa benih baru. | panen | Petak C | Darto, Sari, Lurah | walk, cheer | happy | 6 karung | WS petak C, pull-back reveal | travel | riak air | stamp 6 KARUNG |
| 11 | Lurah tersenyum. "Jadi panennya dua kali, modalnya sekali." | panen | Pematang timur | Lurah, Darto | present | happy → proud | karung | MS → CU Lurah/Darto, bingkai = shot 1 | — | — | — |

## E. Daftar bangun (celah) dan prioritas
1. Karakter slb_darto/slb_sari/slb_lurah + HatKind udeng + HairStyle kepang (Lite + Full) — PRIORITAS 1
2. SawahWorld: 3 petak + pematang + gubuk + papan PANEN + papan ILUSTRASI + karung + sabit (dari kit swamp) — PRIORITAS 1
3. Overlay grafik 2D (overlay.tsx) + graphics.ts skin sawah + highlight kuning di Caption — PRIORITAS 1
4. Takes 3 shot continuous + stage 11 beat — PRIORITAS 2
5. Suara asli (narator perempuan + suling + SFX) — DITUNDA (butuh rekaman; timeline estimasi dulu)
6. Dissolve — TIDAK DIBANGUN (di luar scope v1; cut di framing mirip sebagai ganti)

## F. Audit variasi (anti-bosan) dan visualisasi
| Aspek | Video sebelumnya (03) | Video ini (04) | Beda? |
|---|---|---|---|
| Dunia / tempat | Jalan ruko + PosParkir, sore keemasan | Sawah pagi, 3 petak + pematang + gubuk | YA |
| Tokoh (siluet, topi, warna) | Sarto caping + kaus bata; pemilik suit coklat; Ratna dress teal; Rudi cap biru; pelanggan dress ungu | Darto udeng merah + kemeja hijau + kumis putih; Sari kepang + dress kuning + kecil; Lurah peci hitam + batik biru | YA |
| Palet + warna pahlawan | Jingga sore `#e8662a` + ungu-biru, aksen kuning | Hijau padi muda `#7ed321` + biru air `#2a7fb8`, lumpur coklat | YA |
| Tanda tangan kamera | B cut rapat, 24 shot, push + ECU | A continuous, 3 shot, travel/dolly menyusuri sawah | YA |
| Kulit grafik 2D (`SKIN`, `HL_COLOR`) | Caption putih saja, dinding gambar 3D (tanpa overlay 2D) | SKIN sawah hijau-biru, HL_COLOR kuning `#ffd21f`, overlay 2D (ILUSTRASI/bars/stamp) | YA |
| Efek dan motif suara | Berkas cahaya sore, pop gambar, narator pria, gitar akustik | Riak air, pop tunas, kilau embun, narator perempuan, suling bambu, SFX air/angin/tebas | YA |
| Keluarga gaya | B (24 shot, 2,31 dtk/shot) | A (3 shot, ~18,6 dtk/shot) | YA |
| Benda utama | Dinding gambar (8 gambar konyol) | Sabit + batang 20 cm + tunas baru | YA |

☑ Lembar tokoh + palet ditunjukkan (VISUALISASI.md + storyboard.html)  ☑ Denah set ditunjukkan (VISUALISASI.md §3)  ☑ Storyboard ditunjukkan (storyboard.html, 10 panel)

## G. Persetujuan
☑ Naskah dipakai atas perintah L "buat video" (10 Des 07:40)  ☑ Audit variasi + visualisasi dibuat  ☐ Daftar bangun OK  ☐ Gates lolos  ☐ v1 diperiksa (kontak sheet 2 fps)  ☐ `qc_video.py` = READY
