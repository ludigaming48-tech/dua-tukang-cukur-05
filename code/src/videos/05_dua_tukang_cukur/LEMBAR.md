# 13 · Lembar Adaptasi Tema v3 — 05_dua_tukang_cukur "Pilih Tukang Cukur yang Jelek"

**Judul:** Pilih Tukang Cukur yang Jelek  **Versi:** v1  **Bahasa:** ID  **Fakta / Fiksi (label fiksi dipasang?):** FIKTIF / logika klasik (paradoks dua tukang cukur) — tokoh, nama, harga, dan kota adalah fiksi; label "CERITA FIKTIF" di grafik 2D + deskripsi unggahan. Paradoksnya logika, bukan klaim faktual — tidak butuh 2 sumber per angka (lihat BRIEF § cek fakta).
**Keluarga potongan:** mixed (4,0–13,9)  **Target durasi:** 61,75 dtk (123 kata, 2,00 kata/dtk estimasi)  **Suara:** belum ada (VOICE_PLACEHOLDER; narator pria + bed piano lembut direncanakan)
**Gaya visual (aspek 36):** 3D stickman/chunky  **Properti pusat (aspek 34):** CERMIN (besar, di depan toko)  **Angka jangkar (aspek 35):** 2 tukang cukur, Rp15.000 sekali cukur, 1 cermin

## A. Naskah ringkas
- Hook paradoks ≤3 dtk, 1 kalimat (aspek 32): "Dua tukang cukur, yang jelek paling ramai." — kalimat lengkap berakhir t≈2,89 dtk (estimasi timeline).
- Pengejek bernama + kalimat ejeknya (aspek 33): Warga (kerumunan kecil, tanpa nama — 2 orang dari library) tertawa: "Jangan ke Jono! Potongannya jelek sekali!"
- Mekanisme yang diperlihatkan (ILUSTRASI): Beni dan Jono tidak pernah cukur sendiri — mereka saling mencukur; jadi potongan rapi Beni = hasil cukuran Jono, potongan berantakan Jono = hasil cukuran Beni.
- Twist / penutup + apa yang dilakukan pengejek di akhir (aspek 33): Sinta memilih Jono ("yang jelek itulah yang jago"); warga yang tadi menertawakan ikut antre di kursi Jono — callback bingkai hook (WS jalan depan toko yang sama).
- Penjelasan mekanisme + batasan (aspek 37): "Ternyata, yang potongannya jelek itulah tukang cukur yang jago." + batasan: "Tapi ini hanya berlaku bila mereka cuma saling mencukur. Ada tukang cukur ketiga, logika ini runtuh."

## B. 19 aspek + 6 aspek baru (32–37) untuk cerita ini
| # | Aspek | Keputusan untuk cerita ini | Di kit? |
|---|---|---|---|
| 1 | Resolusi | 1080×1920, 30 fps (tetap) | ada |
| 2 | Gerak kamera (min. 1 travel ≥10 dtk ATAU 1 POV/angle istimewa) | Angle istimewa: hook WS high-angle (el 20) + ECU cermin (pantulan dilukis) + tracking dolly mengikuti Sinta berjalan di shot `sinta` (move dolly, dur penuh shot ±5,4 dtk) | ada |
| 3 | Pola kamera (keluarga + pola per beat + callback penutup) | MIXED, 13 shot, 12,6 cut/mnt: WS hook → MS Beni → MS Jono → tracking Sinta → MCU warga (ejek) → ECU cermin → sekuens klimaks 4 shot cepat (sendiri/saling/rapi/acak, semua ≤4 dtk) → ECU ILUSTRASI → MS papan → WS penutup callback (bingkai = hook) | ada |
| 4 | Suara (narasi, musik latar + ganti di klimaks, SFX per beat, −14 LUFS) | Narator **pria** (beda dari rencana perempuan 04), bed **piano lembut** (beda dari suling bambu 04 / gitar akustik 03); SFX: kring bel pintu toko (hook), gunting "cek-cek" (shot rapi/acak), tawa warga (ejek), denting cermin (cermin). Musik ganti di klimaks (nada naik di shot `ternyata`). Target −14 LUFS, TP ≤ −1,5. **BELUM ADA suara asli — timeline = estimasi (VOICE_PLACEHOLDER)** | ubah (suara belum ada) |
| 5 | Caption/teks (gaya kapitalisasi: sentence case / ALL-CAPS; kata kunci kuning yang mana?) | Sentence case (default v3); putih tebal + outline hitam, 1–3 kata, pusat 70% tinggi; **kata kunci KUNING**: dua, jelek, ramai, rapi, berantakan, cermin, saling, mencukur, ternyata, jago, lima, belas, ribu, antre | ada (HIGHLIGHT di graphics.ts) |
| 6 | Warna (palet 3–5 + hex, warna pahlawan, jadwal cahaya; pengecualian rentang bila ada + alasan) | Biru tua `#1e3a5f` + krem `#f4ead6` + merah bata `#b2391f` + kuning Sinta `#f2c230` + abu jalan `#8a8a86`; **warna pahlawan = merah bata** `#b2391f` (toko + celemek Jono + highlight grafik); siang cerah `day` sepanjang video; cahaya dari kanan (timur), bayangan pendek | ada |
| 7 | Karakter (nama + peran, maks 6; 1 properti tangan unik per tokoh) | `ck_beni` (tukang cukur A, rapi), `ck_jono` (tukang cukur B, berantakan), `ck_sinta` (pendatang, bawa koper) — 3 bernama baru; warga 2 orang tanpa nama dari library (`pekerja`, `pekerja2`). Properti tangan: Beni = **gunting**, Jono = **sisir**, Sinta = **koper** (set-anchored — engine tidak punya hand-attach; lihat aspek 38) | bangun (3 baru) |
| 8 | Kostum (topi + warna + properti tangan per tokoh) | Beni: **tanpa topi, rambut belah rapi** + rompi/celemek biru tua `#1e3a5f` + kumis rapi + dasi bata. Jono: **tanpa topi, rambut acak** (HairStyle `kid`) + rompi/celemek merah bata `#b2391f`. Sinta: **rambut wave** + dress kuning cerah `#f2c230` + koper coklat. Tanpa topi di ketiga tokoh utama (beda dari udeng/peci/caping 04/03) | ada (tanpa HatKind baru) |
| 9 | Aksi karakter (kata kerja per beat; klimaks libatkan properti pusat) | Lihat beat sheet: Beni present/point ke cermin; Jono present/point; Sinta walk → think → point; warga bounce (tertawa) → idle antre. Klimaks: Beni & Jono saling menunjuk (rapi/acak) + ECU cermin di shot `cermin` | ada |
| 10 | Latar tempat (lokasi utama + pendukung, denah lantai kosong) | **Toko cukur + jalan depan toko** (kit downtown): fasad BARBER SHOP (x −20..−14,6, sudah ada di kit) + trotoar + 2 kursi cukur + cermin besar + papan ILUSTRASI + papan harga "2 TUKANG CUKUR / Rp15.000". Denah di VISUALISASI.md §3. BUKAN sawah, BUKAN pos parkir | ubah (kit downtown + BarberWorld baru) |
| 11 | Efek (maks 1–2 besar, di beat mana, terikat properti/angka) | Kilau cermin (glare diagonal di tekstur cermin, shot `cermin` + hook) + denting/kring bel pintu (hook). Maks 1–2 besar: kilau cermin + pop papan ILUSTRASI (skala masuk di shot `ternyata`) | ada |
| 12 | Ekspresi wajah (skala netral → curiga → kaget → panik; puncak 1×) | Beni smug→neutral→proud; Jono smug→surprised→happy; Sinta worried→surprised→happy; warga smirk→grin (ejek) →happy (antre). Puncak ekspresi 1×: Sinta `surprised` di shot `cermin` | ada |
| 13 | Penambahan karakter (siapa, kenapa) | `ck_beni`, `ck_jono`, `ck_sinta` (peran baru di naskah); tanpa HatKind/HairStyle baru (pakai `part`/`kid`/`wave` yang sudah ada) | bangun |
| 14 | Adegan per shot (beat sheet di bawah; kolom properti pusat + angka jangkar) | 13 shot, 13 beat (1 beat/shot — keluarga MIXED, shot 1,9–8,1 dtk) | ada |
| 15 | Properti pahlawan (1 pusat + maks 5 pendukung) | Pusat: **CERMIN** besar (★ tampil 3×: hook, cermin ECU, penutup). Pendukung: gunting, sisir, koper, 2 kursi cukur, papan harga | bangun |
| 16 | Komposisi (ukuran shot, ruang caption 66–74%) | Subjek tengah, wajah di atas 60%, area 62–78% kosong untuk caption; ECU cermin/papan tanpa teks terpotong tepi (pelajaran 04: teks grafik jangan terpotong) | ada |
| 17 | HD tanpa blur (`dof=0`, anti-alias, tekstur 2048; bar blur DIBEKUKAN) | `nolens+nonoise`, PNG, CRF 16; tekstur papan/cermin 2048 px langsung | ada |
| 18 | Ritme cut (cut/menit target v3, sekuens cut cepat klimaks, titik whip/dissolve) | 12,6 cut/menit (13 shot / 61,75 dtk — MIXED 4,0–13,9). Sekuens klimaks 4 shot ≤4 dtk: sendiri 3,10 / saling 1,90 / rapi 3,50 / acak 3,90. Tanpa dissolve (engine belum punya); cut antar shot di framing mirip | ada |
| 19 | Grafik HD (daftar label, bar, papan, ILUSTRASI; angka grafik = angka jangkar) | Overlay 2D skin merah bata: tag `CERITA FIKTIF` (hook), tag `ILUSTRASI` (ternyata/batasan), label `Rp15.000` (penutup), bars `BENI: RAPI ← JONO` / `JONO: ACAK ← BENI` (ternyata), stamp `1 CERMIN` (cermin). Semua di luar zona caption 66–75% | bangun (graphics.ts skin baru) |
| 32 | Hook paradoks 0–3 dtk (kalimat persis + detik + bentuk: klaim mustahil / pertanyaan judul / "One Y explains it") | "Dua tukang cukur, yang jelek paling ramai." — klaim paradoks; kalimat lengkap berakhir t≈2,89 dtk (estimasi); kata pertama t=0,15 dtk. Bentuk: klaim mustahil (seperti #20 spike). Properti pusat (cermin) terlihat di frame hook (WS toko + cermin di belakang Beni/Jono) | ada |
| 33 | Otoritas mengejek → pembalikan (siapa pengejek + kalimat ejek + apa yang ia lakukan di akhir) | Pengejek: **warga** (2 orang, tanpa nama): "Jangan ke Jono! Potongannya jelek sekali!" (shot `ejek`, t≈19,5–24,6 dtk). Bukti semu: cermin menunjukkan potongan Beni rapi (shot `cermin`) — pengejek tampak benar. Balik: warga ikut antre di kursi Jono (shot `penutup`) | ada |
| 34 | Satu properti pusat (nama 1 kata; tampil 3×: hook–klimaks–penutup) | **CERMIN** — hook: terlihat di belakang Beni/Jono (WS toko); klimaks: ECU cermin + pantulan Beni (shot `cermin`, t≈24,6–30,7 dtk); penutup: cermin di belakang Sinta duduk + warga antre (WS callback). 3× ✓ | bangun |
| 35 | Angka spesifik sebagai jangkar (min. 2 angka; 1 di narasi + 1 di grafik; sumber/tanda fiksi per angka) | **2** tukang cukur (narasi shot `hook` + papan "2 TUKANG CUKUR" + grafik bars), **Rp15.000** sekali cukur (narasi "Lima belas ribu" shot `penutup` + label grafik `Rp15.000` + papan harga), **1** cermin (narasi "cermin besar" + stamp grafik `1 CERMIN`). Semua angka FIKTIF cerita — ditandai CERITA FIKTIF (lihat BRIEF) | bangun |
| 36 | Variasi gaya 2D vs 3D (pilih 1; alasan bila campur) | **3D stickman/chunky** (satu gaya, tanpa campur). Grafik 2D overlay tetap 2D (aturan v3 §19 — overlay di atas 3D, bukan gaya kedua) | ada |
| 37 | Penjelasan mekanisme di akhir (frasa penanda + mekanisme 1–3 kalimat + batasan) | Frasa penanda: **"Ternyata,"** (shot `ternyata`, t≈43,1 dtk). Mekanisme: mereka saling mencukur → potongan rapi = hasil si berantakan. Batasan (shot `batasan`): hanya berlaku bila mereka cuma saling mencukur; ada tukang cukur ketiga → logika runtuh. ILUSTRASI: papan logika saling cukur (2 kepala + panah silang) tampil di shot `ternyata`/`batasan` | bangun |

## C. Tambahan khusus tema
| Aspek tambahan | Keputusan | Di kit? |
|---|---|---|
| 38. Properti tangan tanpa hand-attach | Engine rig tidak punya hand-attach generik (hanya `basket`/`hold` cart). Properti tangan diwujudkan sebagai geometri set yang menempel di posisi tangan tokoh per shot: gunting di tangan Beni (shot `beni`/`rapi`), sisir di tangan Jono (shot `jono`/`acak`), koper di sisi Sinta (mengikuti jalannya di shot `sinta`, diam di shot lain). Dicatat jujur sebagai celah engine, bukan disembunyikan | bangun (set.tsx per-shot) |
| 39. Cermin tanpa refleksi nyata | Engine tidak punya planar reflection. Pantulan Beni dilukis di tekstur kanvas cermin (siluet kepala rapi + bahu biru tua + kilau diagonal). Disebut "pantulan dilukis" di VISUALISASI; bukan klaim refleksi nyata | bangun (tekstur cermin) |
| 40. Kursi cukur + duduk | Tokoh duduk (`sit: true`, pinggul ±0,5 m) hanya di shot `penutup` (Sinta di kursi Jono). Kursi DIKECUALIKAN dari LOGIC_SOLIDS (orang duduk di dalam kotak kursi = PS palsu — lihat solids.ts) tapi tetap di SOLIDS untuk OCCL/CAMIN | bangun |
| 41. Papan harga sebagai bukti angka | Papan "2 TUKANG CUKUR / Rp15.000 SEKALI CUKUR" di dunia (tekstur 2048) + label overlay `Rp15.000` di shot `penutup` — angka narasi dibayar visual (pelajaran v3 §9) | bangun |

## D. Beat sheet
| # | Kalimat | Shot | Lokasi | Tokoh | Aksi | Ekspresi | Properti (pusat ★) | Angka jangkar | Kamera (gerak + pola) | Transisi | Efek | Grafik |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Dua tukang cukur, yang jelek paling ramai. | hook | Jalan depan toko | Beni, Jono | present | smug | ★ cermin (belakang) | 2 | WS high-angle el 20, dolly pelan | — | kilau cermin, kring bel | CERITA FIKTIF |
| 2 | Di kota ini, Beni potongannya rapi sekali, tapi pelanggannya sepi. | beni | Depan kursi Beni | Beni, Jono (bg) | present → point | smug → neutral | gunting (tangan Beni) | — | MS Beni, push 1,05 | cut | — | — |
| 3 | Yang satu lagi Jono. Potongannya berantakan, tapi antreannya panjang sekali. | jono | Depan kursi Jono | Jono, Beni (bg) | present → point | smug | sisir (tangan Jono) | — | MS Jono, push 1,05 | cut | — | — |
| 4 | Sinta baru saja datang ke kota ini, bawa koper besar, mau potong rambut. | sinta | Trotoar timur → toko | Sinta, Beni, Jono (bg) | walk | worried | koper (sisi Sinta) | — | MS tracking dolly mengikuti Sinta | cut | — | — |
| 5 | [EJEK] Warga tertawa keras. "Jangan ke Jono! Potongannya jelek sekali!" | ejek | Trotoar depan toko | Warga ×2, Sinta | bounce (tertawa) | grin; Sinta worried | — | — | MCU warga, push 1,06 | cut | — | — |
| 6 | Sinta menatap cermin besar di toko itu. Di cermin, potongan Beni rapi sekali. | cermin | Depan cermin | Sinta, Beni | think → point | surprised | ★ CERMIN (ECU) | 1 cermin | ECU cermin → MS Sinta | cut | kilau cermin | stamp 1 CERMIN |
| 7 | Tapi mereka tidak pernah cukur sendiri. | sendiri | Depan toko | Beni, Jono | cross | neutral | gunting + sisir | — | MS berdua, dolly | cut | — | — |
| 8 | Mereka saling mencukur. | saling | Depan toko | Beni, Jono | point (saling tunjuk) | surprised | gunting + sisir | — | MCU berdua, push | cut | — | — |
| 9 | Potongan rapi Beni itu hasil cukuran Jono. | rapi | Depan kursi Jono | Jono (point), Beni | point | proud | gunting (tangan Beni) | — | CU Beni, push 1,06 | cut | cek gunting | — |
| 10 | Potongan berantakan Jono itu hasil cukuran Beni. | acak | Depan kursi Beni | Beni (point), Jono | point | proud | sisir (tangan Jono) | — | CU Jono, push 1,06 | cut | cek gunting | — |
| 11 | [JELAS] Ternyata, yang potongannya jelek itulah tukang cukur yang jago. | ternyata | Depan papan ILUSTRASI | Beni, Jono | present | happy | papan ILUSTRASI | 2 | ECU papan → MS berdua | cut | pop papan | ILUSTRASI + bars BENI/JONO |
| 12 | [JELAS] Tapi ini hanya berlaku bila mereka cuma saling mencukur. Ada tukang cukur ketiga, logika ini runtuh. | batasan | Depan papan ILUSTRASI | Beni | point | neutral | papan ILUSTRASI | 3 (tukang ketiga — batasan) | MS Beni + papan | cut | — | ILUSTRASI |
| 13 | Sinta duduk di kursi Jono. Lima belas ribu, sekali cukur. Warga ikut antre. | penutup | Kursi Jono + trotoar | Sinta (duduk), Jono, Beni, warga ×2 | sit / present / walk | happy | ★ cermin (belakang) | Rp15.000 | WS callback (bingkai = hook) | cut | — | label Rp15.000 |

## E. Daftar bangun (celah) dan prioritas
1. Karakter `ck_beni` / `ck_jono` / `ck_sinta` + SHAPES (Lite + Full) — PRIORITAS 1
2. BarberWorld: cermin besar + 2 kursi cukur + papan ILUSTRASI logika + papan harga + gunting/sisir/koper (dari kit downtown: fasad BARBER SHOP + Town) — PRIORITAS 1
3. Overlay grafik 2D skin merah bata (graphics.ts: CERITA FIKTIF / ILUSTRASI / Rp15.000 / bars / stamp) + highlight kuning caption — PRIORITAS 1
4. Takes 13 shot MIXED + stage 13 beat — PRIORITAS 2
5. Suara asli (narator pria + piano + SFX) — DITUNDA (butuh rekaman; timeline estimasi dulu)
6. Dissolve — TIDAK DIBANGUN (di luar scope v1; cut di framing mirip sebagai ganti)
7. Hand-attach generik di rig — TIDAK DIBANGUN (properti tangan sebagai geometri set per-shot, aspek 38)

## F. Audit variasi (anti-bosan) — video baru vs acuan terdekat DAN vs 04_padi_salibu DAN vs 03_tukang_parkir

**Pembanding tetap (jangan diubah saat mengisi): 04_padi_salibu "Dipotong, Malah Panen Lagi"** — sawah pagi (3 petak A/B/C + pematang + gubuk), continuous 3 shot (2,2 cut/menit), tokoh Darto (udeng batik merah + kemeja hijau + kumis putih) / Sari (kepang + dress kuning `#f2c230`, scale 0,64) / Lurah (peci hitam + batik biru), palet hijau-biru (hijau padi muda `#7ed321` pahlawan + biru air `#2a7fb8` + lumpur `#7a5a32`, petak C menguning `#d8b83a`), narator perempuan (rencana) + suling bambu + SFX air/angin/tebas, skin grafik sawah hijau-biru (overlay 2D: ILUSTRASI, CERITA FIKTIF, label 20 CM, bars PANEN 1:10 vs PANEN 2:6, stamp 6 KARUNG), properti pusat sabit + batang 20 cm + tunas.
**03_tukang_parkir (dari BRIEF 04):** KampungWorld + PosParkir, sore keemasan jingga `#e8662a` + ungu-biru, narator pria + gitar akustik, 55,54 dtk, 24 shot cut rapat (keluarga B), tokoh pk_sarto (caping + kaus bata + sarung) / pk_pemilik (suit coklat) / pk_rudi (cap biru) / Ratna (dress teal), benda utama dinding gambar (8 gambar konyol), caption putih saja (tanpa overlay 2D).
**Acuan terdekat:** #13 "The Town with Only 2 Barbers", Bookshelf, en-US, 59,1 dtk, continuous 1,0 cut/mnt, −13,6 LUFS, TP +0,4 (clip — jangan ditiru). Isi: satu kota dua tukang cukur, satu potongan sempurna satu berantakan; pilih yang jelek. Gaya: 3D stickman continuous 1 shot nyaris penuh, kuning terendah (161 px/frame).

| # | Aspek | Acuan #13 (30 acuan) | 04_padi_salibu (tetap) | 03_tukang_parkir | Video baru ini | Beda vs acuan? | Beda vs 04? | Beda vs 03? |
|---|---|---|---|---|---|---|---|---|
| 1 | Dunia / tempat | Kota kecil, toko cukur (en-US) | Sawah pagi, 3 petak + pematang + gubuk | Jalan ruko + PosParkir, sore | Toko cukur Indonesia + jalan depan toko (kit downtown, fasad BARBER SHOP) | YA (adaptasi Indonesia, 13 shot, bukan 1 shot) | YA | YA |
| 2 | Tokoh (siluet, topi, warna) | 2 tukang cukur (tanpa nama di transkrip) | Darto udeng merah + hijau; Sari kepang + kuning; Lurah peci + batik biru | Sarto caping + kaus bata; pemilik suit coklat; Rudi cap biru; Ratna dress teal | Beni tanpa topi rambut belah + biru tua + kumis; Jono tanpa topi rambut acak + merah bata; Sinta wave + dress kuning + koper (dewasa, bukan anak) | YA (3 tokoh bernama baru) | YA | YA |
| 3 | Palet + warna pahlawan | [belum terverifikasi — tidak ada palet di analisis] | Hijau padi muda `#7ed321` + biru air `#2a7fb8` | Jingga sore `#e8662a` + ungu-biru | Biru tua `#1e3a5f` + krem `#f4ead6` + merah bata `#b2391f` (pahlawan) | YA (palet baru) | YA | YA |
| 4 | Tanda tangan kamera | Continuous 1,0 cut/mnt, 1 shot nyaris penuh | A continuous, 3 shot, travel/dolly menyusuri sawah | B cut rapat, 24 shot | MIXED 13 shot, 12,6 cut/mnt, high-angle WS + tracking + ECU cermin + sekuens klimaks 4 shot cepat | YA | YA | YA |
| 5 | Kulit grafik 2D | [belum terverifikasi] | SKIN sawah hijau-biru; overlay ILUSTRASI/bars/stamp | Caption putih saja, dinding gambar 3D | SKIN merah bata; overlay ILUSTRASI/bars BENI-JONO/stamp 1 CERMIN/label Rp15.000 | YA | YA | YA |
| 6 | Efek + motif suara | [belum terverifikasi] | Riak air, pop tunas, kilau embun; narator perempuan + suling bambu | Berkas cahaya sore, narator pria, gitar akustik | Kilau cermin, kring bel, cek gunting; narator pria + bed piano lembut | YA | YA | YA |
| 7 | Keluarga gaya | Continuous (1,0 cut/mnt) | A continuous (3 shot, 2,2 cut/mnt) | B (24 shot) | MIXED (13 shot, 12,6 cut/mnt) | YA | YA | YA |
| 8 | Benda utama (properti pusat) | (cermin tidak ada di #13 — pusatnya logika/potongan) | Sabit + batang 20 cm + tunas baru | Dinding gambar (8 gambar konyol) | CERMIN besar (+ gunting/sisir/koper/kursi) | YA | YA | YA |
| 9 | Gaya visual + bentuk hook | 3D stickman; hook klaim "A town has two barbers…" | 3D stickman; hook klaim "Dipotong, Malah Panen Lagi" | 3D stickman; hook (parkir — [belum terverifikasi]) | 3D stickman; hook paradoks "Dua tukang cukur, yang jelek paling ramai." (t≤3 dtk) | YA (hook baru + 13 shot) | YA | YA |
| 10 | Pengejek + pembalikan (33) | [belum terverifikasi di analisis #13] | Tetangga menertawakan "sawah botak"; Lurah datang membawa warga; penutup: Lurah tersenyum "dua kali, modal sekali" | [belum terverifikasi] | Warga: "Jangan ke Jono! Potongannya jelek sekali!" → warga ikut antre di kursi Jono | YA | YA | YA |
| 11 | Angka jangkar (35) | [belum terverifikasi di analisis #13] | 20 cm, 10 vs 6 karung (60%), 2 bulan | Rp2.000, 300 motor (acuan #4, bukan 03) | 2 tukang cukur, Rp15.000, 1 cermin | YA | YA | YA |
| 12 | Penjelasan + batasan (37) | Logika saling cukur (paradoks klasik) | ILUSTRASI 3 langkah (potong 20 cm → tunas dari ruas → panen lagi); hook "sebulan" = pemadatan dramatis | [belum terverifikasi] | ILUSTRASI logika saling cukur (panah silang BENI↔JONO) + batasan tukang ketiga | YA | YA | YA |

**Hasil audit:** baris 1–9: **9/9 YA vs acuan #13, 9/9 YA vs 04, 9/9 YA vs 03** (target ≥5/9 per kolom — TERLAMPAUI). Baris 10–12 juga YA di semua kolom.

## G. Persetujuan
☐ Naskah OK (hook ≤3 dtk + ejek + balik + penjelasan + batasan)  ☐ Daftar bangun OK  ☐ Gates lolos  ☐ v1 diperiksa (kontak sheet 2 fps; cek frame t=2–3 dtk, ECU properti pusat, beat ejek/balik)  ☐ `qc_video.py` = READY
