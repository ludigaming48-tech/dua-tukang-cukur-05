# BRIEF video — 05_dua_tukang_cukur "Pilih Tukang Cukur yang Jelek" (v1.5)

Status: **v1.5 — PERBAIKAN PAPAN ILUSTRASI DI WS (v1.4 → v1.5): gates PASS hard=0 waived=0 warnings=0, still f0075 + f1720 + contact sheet baru. JANGAN render GitHub, JANGAN git commit/push/clone/install — itu fase 2 terpisah. Lane TERISOLASI Workflow 2 (chat f9cbf03a). JANGAN sentuh file 04_padi_salibu dan JANGAN sentuh lane lain.**

| | |
|---|---|
| Judul kerja / versi | Pilih Tukang Cukur yang Jelek / v1.5 |
| Tema | Paradoks dua tukang cukur: pilih yang potongannya jelek, karena mereka saling mencukur |
| Bahasa narasi | Indonesia |
| Durasi target | 123 kata → estimasi 61,75 dtk (2,00 kata/dtk, estimate_timeline.py SPS 5.0); final dari Whisper (F3) bila suara nyata ada |
| Keluarga gaya | **MIXED**: 13 shot, 12,6 cut/menit (13 shot / 61,75 dtk); sekuens klimaks 4 shot cepat (sendiri 3,10 / saling 1,90 / rapi 3,50 / acak 3,90 dtk, semua ≤4 dtk) |
| Hook (1 kalimat) | "Dua tukang cukur, yang jelek paling ramai." (7 kata, kalimat lengkap berakhir t≈2,89 dtk estimasi) |
| Klaim → twist → callback | Klaim: tukang cukur yang jelek justru paling ramai. Twist: mereka saling mencukur — potongan rapi = hasil si berantakan. Callback: Sinta duduk di kursi Jono, warga ikut antre (bingkai WS = hook). |
| Cerita nyata atau fiksi? | **FIKTIF / logika klasik**: paradoks dua tukang cukur adalah teka-teki logika klasik (bukan klaim faktual); tokoh Beni/Jono/Sinta, kota, dan harga Rp15.000 adalah fiksi (ditandai "CERITA FIKTIF" di grafik 2D + deskripsi unggahan) |
| Persetujuan pengguna | dipakai atas perintah parent koordinator uji coba (11 Des 05:50 WIB) — BRIEF/naskah dipakai langsung, tanpa menunggu persetujuan tambahan |

## Naskah (`script.txt`, 123 kata, 13 shot)

```
[hook]     Dua tukang cukur, yang jelek paling ramai.
[beni]     Di kota ini, Beni potongannya rapi sekali, tapi pelanggannya sepi.
[jono]     Yang satu lagi Jono. Potongannya berantakan, tapi antreannya panjang sekali.
[sinta]    Sinta baru saja datang ke kota ini, bawa koper besar, mau potong rambut.
[ejek]     Warga tertawa keras. "Jangan ke Jono! Potongannya jelek sekali!"
[cermin]   Sinta menatap cermin besar di toko itu. Di cermin, potongan Beni rapi sekali.
[sendiri]  Tapi mereka tidak pernah cukur sendiri.
[saling]   Mereka saling mencukur.
[rapi]     Potongan rapi Beni itu hasil cukuran Jono.
[acak]     Potongan berantakan Jono itu hasil cukuran Beni.
[ternyata] Ternyata, yang potongannya jelek itulah tukang cukur yang jago.
[batasan]  Tapi ini hanya berlaku bila mereka cuma saling mencukur. Ada tukang cukur ketiga, logika ini runtuh.
[penutup]  Sinta duduk di kursi Jono. Lima belas ribu, sekali cukur. Warga ikut antre.
```

Struktur v3 (aspek 32–33–37): hook paradoks (≤3 dtk) → tokoh (Beni vs Jono) → pendatang (Sinta) → ejek (warga) → bukti semu (cermin: potongan Beni rapi — pengejek tampak benar) → twist (saling mencukur) → penjelasan ILUSTRASI + batasan (tukang ketiga) → callback (Sinta di kursi Jono, warga antre). Pemasangan–pembayaran: cermin terlihat di hook (WS) → dibayar ECU di `cermin` → dibayar lagi di penutup; papan harga "2 TUKANG CUKUR / Rp15.000" di dunia dibayar narasi "Lima belas ribu" di `penutup`; gunting/sisir di tangan Beni/Jono dibayar visual di shot `rapi`/`acak`.

## Cek fakta / fiksi (aspek 23/35 — paradoks logika, bukan klaim faktual)

| Klaim di video | Sumber / status | Putusan |
|---|---|---|
| Paradoks dua tukang cukur (pilih yang potongannya jelek karena mereka saling mencukur) | Teka-teki logika klasik; acuan #13 "The Town with Only 2 Barbers" (Bookshelf, en-US, 59,1 dtk, continuous) memakai paradoks yang SAMA — video ini adaptasi Indonesia, bukan salinan (cerita, tokoh, nama, set, bahasa dibuat sendiri; 13 shot MIXED vs 1 shot continuous acuan) | LOGIKA KLASIK, BUKAN FAKTA — tidak butuh 2 sumber faktual; dicatat jujur di sini |
| "Dua tukang cukur, yang jelek paling ramai" | Kalimat hook fiktif (klaim paradoks, bukan data) | FIKSI — label CERITA FIKTIF di grafik |
| "Lima belas ribu, sekali cukur" / Rp15.000 | Harga fiktif cerita (bukan harga pasar nyata; tidak diklaim sebagai harga umum) | FIKSI — label CERITA FIKTIF di grafik |
| "1 cermin" / "cermin besar" | Properti fiktif cerita | FIKSI |
| Batasan "ada tukang cukur ketiga, logika ini runtuh" | Konsekuensi logis paradoks (premis "hanya saling mencukur" dilanggar → kesimpulan tidak berlaku) | BENAR SECARA LOGIKA (bukan klaim empiris) |

**Angka dalam naskah:** 2 tukang cukur, Rp15.000 sekali cukur, 1 cermin — semua fiksi cerita, semua tampil juga sebagai grafik 2D (papan harga + label Rp15.000 + stamp 1 CERMIN + bars BENI/JONO).

**Cek short serupa:** acuan #13 di dokumen 12 adalah video "The Town with Only 2 Barbers" (en-US, 59,1 dtk, keluarga continuous 1,0 cut/mnt, TP +0,4 clip — jangan ditiru) — video ini memakai paradoks yang SAMA (tidak bisa dihindari: topiknya sama) tapi dibedakan: tokoh baru bernama (Beni/Jono/Sinta vs tanpa nama di acuan), cerita Indonesia berdialog + pengejek bernama (warga) + batasan eksplisit (tukang ketiga), 13 shot MIXED 12,6 cut/mnt (acuan ~1 shot continuous), grafik 2D skin merah bata + papan ILUSTRASI logika saling cukur, kamera high-angle WS + tracking + ECU cermin (bukan 1 shot statis). Tidak menyalin frame/naskah/karakter acuan.

## Sembilan belas aspek

| # | aspek | keputusan untuk video ini | alasan bila menyimpang |
|---|---|---|---|
| 1 | Resolusi | 1080×1920, 9:16, 30 fps, h264 yuv420p; render akhir GH Actions mode tajam `nolens+nonoise`, `--crf 16 --image-format=png`; cek `qc_video.py` (fase 2) | – |
| 2 | Gerak kamera | Tracking dolly mengikuti Sinta (shot `sinta`), push-in pelan mendarat di kata benda (cermin, papan), high-angle WS hook (el 20), pull-back reveal antrean di akhir; tanpa whip; kamera bergerak ≥ 50% waktu | – |
| 3 | Pola kamera | Keluarga MIXED: WS hook high-angle → MS Beni → MS Jono → tracking Sinta → MCU warga → ECU cermin → sekuens klimaks 4 shot cepat → ECU papan ILUSTRASI → MS papan → WS penutup callback (bingkai = hook) | – |
| 4 | Suara | Satu narator **pria** (beda dari rencana perempuan 04), hangat tapi cepat, ~2,0 kata/dtk, −14 LUFS; bed **piano lembut**; SFX: kring bel pintu, cek gunting, tawa warga, denting cermin; musik ganti di klimaks. Belum ada suara asli — timeline = estimasi (VOICE_PLACEHOLDER) | suara asli belum ada |
| 5 | Caption / teks | Putih tebal + outline hitam, 1–3 kata, pusat 70% tinggi; **kata kunci KUNING** (HIGHLIGHT di graphics.ts — "dua, jelek, ramai, rapi, berantakan, cermin, saling, mencukur, ternyata, jago, lima, belas, ribu, antre"). Teks di dunia: papan "2 TUKANG CUKUR / Rp15.000", papan ILUSTRASI logika | kuning memakai engine overlay + highlight caption yang sudah dibangun lane 04 |
| 6 | Warna | Siang cerah (`day`): biru tua `#1e3a5f` + krem `#f4ead6` + merah bata `#b2391f` (pahlawan) + kuning Sinta `#f2c230` + abu jalan `#8a8a86`; fasad BARBER SHOP merah bata dari kit downtown; langit biru-cyan bersih | beda total dari hijau-biru sawah 04 dan jingga sore 03 |
| 7 | Karakter | `ck_beni` (baru), `ck_jono` (baru), `ck_sinta` (baru) — maks 3 bernama, semua id baru; warga 2 orang tanpa nama dari library (`pekerja`, `pekerja2`) | – |
| 8 | Kostum | Beni: **tanpa topi, rambut belah rapi** (`part`) + rompi/celemek biru tua `#1e3a5f` + kumis rapi + dasi bata. Jono: **tanpa topi, rambut acak** (`kid`) + rompi/celemek merah bata `#b2391f`. Sinta: **rambut wave** + dress kuning cerah `#f2c230` + koper coklat. Tanpa topi di ketiga tokoh utama (beda dari udeng/peci/caping 04/03) | tanpa HatKind/HairStyle baru |
| 9 | Aksi karakter | Beni: present/point ke cermin (`present`→`point`), menunjuk Jono; Jono: present/point, menunjuk Beni; Sinta: jalan (`walk`), menatap cermin (`think`), duduk (`sit`); warga: tertawa (`bounce`), antre (`walk`→`idle`). Satu aksi utama/shot; maks 2 tokoh beraksi/shot | – |
| 10 | Latar tempat | Satu lokasi: **toko cukur + jalan depan toko** dari kit downtown (Town + fasad BARBER SHOP x −20..−14,6) + BarberWorld baru: cermin besar + 2 kursi cukur + papan ILUSTRASI + papan harga + gunting/sisir/koper. Denah di VISUALISASI.md | bukan sawah 04 / pos parkir 03 |
| 11 | Efek | Kilau cermin (glare diagonal di tekstur cermin, shot hook + cermin), kring bel pintu (hook), pop papan ILUSTRASI (shot `ternyata`, skala masuk). Maks 1–2 besar: kilau cermin + pop papan | – |
| 12 | Ekspresi wajah | Beni smug→neutral→proud; Jono smug→surprised→happy; Sinta worried→surprised→happy; warga smirk→grin→happy | – |
| 13 | Karakter tambahan | Ya: 3 karakter baru `ck_*` di LOOKS+SHAPES Lite dan Full; cek siluet vs 04/03 di tabel variasi | – |
| 14 | Adegan per shot | 13 shot (hook/beni/jono/sinta/ejek/cermin/sendiri/saling/rapi/acak/ternyata/batasan/penutup), 13 beat; beat sheet di LEMBAR.md bagian D | shot ≤ 8,1 dtk (keluarga MIXED) |
| 15 | Properti | Benda utama: **CERMIN besar** (ECU). Pendukung: gunting, sisir, koper, 2 kursi cukur, papan harga "2 TUKANG CUKUR / Rp15.000", papan ILUSTRASI logika | – |
| 16 | Komposisi | Subjek tengah, wajah di atas 60%, area 62–78% kosong untuk caption; ECU cermin/papan tanpa teks terpotong tepi; dicek gates (EDGE/OFFC/SIZE/FEET/HEADROOM/CAPT) | – |
| 17 | Visual HD, tanpa blur | `--props={"exp":"nolens+nonoise"}`, `--image-format=png`, `--crf=16`; tekstur kanvas papan/cermin ≥ 2048 px; dicek R6 + still 1:1 | kit v4 tidak punya hdcanvas.ts — tekstur dibuat 2048 px langsung (pola 04) |
| 18 | Ritme cut | 13 shot / 61,75 dtk ≈ 12,6 cut/menit (rentang MIXED 4,0–13,9). Sekuens klimaks 4 shot ≤4 dtk. Tanpa dissolve (engine belum punya); cut di framing mirip | – |
| 19 | Grafik HD | Caption = teks (dengan highlight kuning). Grafik 2D overlay (overlay.tsx + graphics.ts skin merah bata): tag `CERITA FIKTIF`, tag `ILUSTRASI`, label `Rp15.000`, bars `BENI: RAPI ← JONO` / `JONO: ACAK ← BENI`, stamp `1 CERMIN`. Semua di luar zona caption 66–75% | overlay 2D sudah ada dari lane 04; skin baru merah bata |

## Aspek tambahan (38–41)

| # | aspek | aturan | cek |
|---|---|---|---|
| 38 | Properti tangan tanpa hand-attach | Rig tidak punya hand-attach generik; gunting/sisir/koper sebagai geometri set di posisi tangan tokoh per shot (lihat LEMBAR C) | still kunci per shot: prop menempel di tangan, tidak melayang |
| 39 | Cermin tanpa refleksi nyata | Pantulan Beni dilukis di tekstur kanvas cermin (siluet kepala rapi + bahu biru tua + kilau diagonal); bukan klaim refleksi nyata | still ECU cermin: pantulan terbaca sebagai Beni |
| 40 | Kursi cukur + duduk | Sinta duduk (`sit: true`) hanya di shot `penutup`; kursi DIKECUALIKAN dari LOGIC_SOLIDS (PS palsu) tapi tetap di SOLIDS untuk OCCL/CAMIN | gates LOGIC = 0 |
| 41 | Papan harga sebagai bukti angka | Papan "2 TUKANG CUKUR / Rp15.000 SEKALI CUKUR" di dunia + label overlay `Rp15.000` di `penutup` — angka narasi dibayar visual | still papan + still penutup: angka sama persis dengan narasi |

## Audit 19 poin (11 Des 2026, sebelum build — bandingkan BRIEF ini vs 04 + 03)

| # | aspek | putusan | catatan |
|---|---|---|---|
| 1 | Resolusi | LOLOS (rencana) | 1080×1920/30fps/h264 yuv420p; render GH Actions mode tajam (fase 2); cek qc_video.py. |
| 2 | Gerak kamera | LOLOS (rencana) | Tracking dolly Sinta + high-angle WS hook + ECU cermin; tanpa whip; target bergerak ≥50%. |
| 3 | Pola kamera | LOLOS | Keluarga MIXED (13 shot) vs A 3 shot di 04 vs B 24 shot di 03; WS → MS → tracking → MCU → ECU → klimaks cepat → ECU → WS callback. |
| 4 | Suara | BELUM — placeholder | Timeline estimasi 123 kata / 61,75 dtk / 2,00 kata/dtk (dalam rentang 2,0–2,6). Target: narator pria −14 LUFS, bed piano, SFX bel/gunting/tawa/cermin. R5 belum bisa dicek. |
| 5 | Caption | LOLOS dengan engine yang ada | Putih + **kuning kata kunci** (HIGHLIGHT di graphics.ts, pola 04). Teks dunia: papan harga, papan ILUSTRASI. |
| 6 | Warna | LOLOS | Siang cerah biru tua + krem + merah bata (pahlawan) vs hijau-biru sawah 04 vs jingga sore 03. |
| 7 | Karakter | LOLOS | 3 peran bernama baru `ck_*`; siluet: Beni belah rapi + kumis + biru tua, Jono rambut acak + merah bata, Sinta wave + kuning + koper. Tidak ada yang sama dengan slb_*/pk_* 04/03. |
| 8 | Kostum | LOLOS tanpa tambahan engine | Tanpa topi di ketiga tokoh utama (beda dari udeng/peci/caping). Tanpa HatKind/HairStyle baru — pakai `part`/`kid`/`wave`. |
| 9 | Aksi | LOLOS | Satu aksi utama/beat dari rig yang ada (walk/talk/point/cross/present/think/cheer/bounce/sit). Maks 2 tokoh beraksi/shot. |
| 10 | Latar | LOLOS | Toko cukur + jalan depan toko dari kit downtown + BarberWorld baru (cermin + 2 kursi + papan ILUSTRASI + papan harga). Bukan sawah 04 / pos parkir 03. |
| 11 | Efek | LOLOS | Kilau cermin + kring bel + pop papan; tanpa DOF/whip blur (mode tajam). |
| 12 | Ekspresi | LOLOS | Beat→ekspresi di beat sheet; Sinta worried→surprised→happy; Beni smug→neutral→proud; warga smirk→grin→happy. |
| 13 | Karakter tambahan | LOLOS | 3 karakter baru, di Lite dan Full; cek siluet di still kunci. |
| 14 | Adegan/shot | LOLOS | 13 shot / 13 beat; tiap benda disebut tampil saat diucapkan (ECU cermin/papan). Shot terpanjang 8,14 dtk (rentang MIXED 6–14 shot). |
| 15 | Properti | LOLOS | Benda utama: CERMIN besar. Pendukung: gunting, sisir, koper, 2 kursi cukur, papan harga, papan ILUSTRASI. |
| 16 | Komposisi | LOLOS (rencana) | Subjek tengah, wajah di atas 60%, area 62–78% kosong untuk caption; dicek gates. |
| 17 | HD tanpa blur | LOLOS (rencana) | Mode tajam nolens+nonoise, PNG, CRF 16; tekstur papan/cermin 2048 px langsung. Dicek R6 + still 1:1. |
| 18 | Ritme cut | LOLOS | 13 shot / 61,75 dtk ≈ 12,6 cut/menit (rentang MIXED 4,0–13,9). Sekuens klimaks 4 shot ≤4 dtk (3,10 / 1,90 / 3,50 / 3,90). Tanpa dissolve; cut di framing mirip. |
| 19 | Grafik HD | LOLOS (rencana) | Caption = teks + highlight kuning. Grafik 2D overlay skin merah bata (baru): CERITA FIKTIF, ILUSTRASI, Rp15.000, bars BENI/JONO, stamp 1 CERMIN — semua di luar zona caption. Cek still 1:1. |

**Yang belum bisa dipenuhi engine (jujur, bukan disembunyikan):** dissolve (aspek 18 — engine belum punya), hand-attach generik (aspek 38 — properti tangan sebagai geometri set per-shot), refleksi cermin nyata (aspek 39 — pantulan dilukis), suara asli (aspek 4 — timeline estimasi). Yang DIBANGUN di lane ini untuk menutup celah: skin grafik merah bata + papan ILUSTRASI logika + tekstur cermin berpantulan + 3 karakter ck_*.

## Tabel variasi — apa yang baru vs 04 (dan 03)

| unsur | 03_tukang_parkir (sore keemasan) | 04_padi_salibu (sawah pagi) | 05 ini (toko cukur siang) — BARU |
|---|---|---|---|
| Tokoh utama | pk_sarto: caping, kaus bata, sarung | slb_darto: udeng batik merah, kemeja hijau, kumis putih | **ck_beni: tanpa topi, rambut belah rapi, rompi biru tua, kumis rapi** |
| Tokoh kedua | pk_pemilik: suit coklat | slb_sari: kepang, dress kuning, scale 0,64 | **ck_jono: tanpa topi, rambut acak, rompi merah bata** |
| Pendatang | pk_rudi (cap biru) / Ratna (dress teal) | slb_lurah: peci hitam + batik biru | **ck_sinta: rambut wave, dress kuning cerah (dewasa), koper coklat** |
| Set | KampungWorld + PosParkir, sore | SawahWorld dari kit swamp: 3 petak + pematang + gubuk, pagi cerah | **BarberWorld dari kit downtown: fasad BARBER SHOP + trotoar + cermin + 2 kursi cukur, siang cerah** |
| Benda utama | dinding gambar (8 gambar konyol) | sabit + batang 20 cm + tunas baru | **CERMIN besar + gunting/sisir/koper** |
| Warna | sore jingga `#e8662a` + ungu-biru | pagi hijau padi `#7ed321` + biru air `#2a7fb8` + lumpur `#7a5a32` | **siang biru tua `#1e3a5f` + krem `#f4ead6` + merah bata `#b2391f` (pahlawan)** |
| Suara/ritme | 55,54 dtk, 24 shot, narator pria, gitar akustik | 55,75 dtk, 3 shot, narator perempuan, suling bambu | **61,75 dtk, 13 shot, narator pria, bed piano lembut, SFX bel/gunting/tawa** |
| Keluarga | B cut rapat (24 shot) | A continuous (3 shot, 2,2 cut/mnt) | **MIXED (13 shot, 12,6 cut/mnt)** |
| Grafik | caption putih, dinding gambar 3D | caption putih + kata kunci kuning + overlay 2D skin sawah | **caption putih + kata kunci kuning + overlay 2D skin merah bata (ILUSTRASI/bars/stamp/label Rp15.000)** |
| Dipakai ulang (hanya engine) | — | — | rig/charparts dasar, kamera `K()`, gates, kit downtown (Town/townData), lookToon, Video.tsx, overlay.tsx |

## Gerbang

- ☑ F0 ide dipilih (05_dua_tukang_cukur), fakta/fiksi dicek (paradoks logika klasik + angka fiktif ditandai), short serupa dicari (acuan #13 dua tukang cukur di dokumen 12)
- ☑ F1 keluarga gaya MIXED + durasi + gaya caption (putih + kuning)
- ☑ F2 naskah dipakai atas perintah parent koordinator uji coba (11 Des 05:50 WIB)
- ◐ F3 timeline placeholder 61,75 dtk (estimate_timeline.py, 2,00 kata/dtk) — VOICE_PLACEHOLDER, final dari Whisper setelah suara nyata
- ☑ F4 cast + kostum + 3 karakter ck_* (ck_beni/ck_jono/ck_sinta di chars DAN chars_full)
- ☑ F5 set + properti (BarberWorld dari downtown: cermin + papan ILUSTRASI + papan harga + 2 kursi + tiang cukur)
- ☑ F6 tabel shot + takes 13 shot (MIXED, 12,6 cut/mnt)
- ☑ F7 dibangun dari `_template` (look.ts/tsconfig disalin; ENGINE "engine v1", VERSION "v1.0")
- ☑ F8 `gates` hard = 0 — **PASS v1.1: hard=0 waived=0 warnings=0** (11 Des 2026; v1.0 FAIL hard=566 → perbaikan v1.1 → PASS); **PASS v1.5: hard=0 waived=0 warnings=0** (11 Des 2026, run ke-7 v1.5 — lihat log v1.5 untuk riwayat run)
- ☑ F9 render Full HD mode tajam via GitHub Actions repo PUBLIC khusus lane ini — **SELESAI fase 2 (11 Des 2026)**: repo `ludigaming48-tech/dua-tukang-cukur-05`, commit `3e00ca7`, run test `48683729493` LOLOS + run full `48684383412` LOLOS (8/8 chunk), MP4 `code/out/05_dua_tukang_cukur/render/dua-tukang-cukur-05-v1.mp4` — lihat "Render v1" di bawah
- ☑ F10 contact sheet seluruh video — `out/05_dua_tukang_cukur/stills/contact_sheet.png` (16 stills, 2.493.152 B, sha `49128e3964c0…`); pengguna menilai

## Log versi

| versi | tanggal | perubahan | hasil `gates` / `qc_video.py` | catatan |
|---|---|---|---|---|
| v1.0 | 2026-12-11 | BRIEF + LEMBAR v3 + VISUALISASI + storyboard; naskah 123 kata / 61,75 dtk; build F4–F7 dimulai | belum ada | perintah parent: tahap 1–6 saja; JANGAN render GH / git — fase 2 terpisah |
| v1.0-gates | 2026-12-11 | gates pertama (build v1.0) | **FAIL hard=566 waived=0 warnings=0** — CAMIN/OCCL far car (sendiri/saling/ternyata, kamera mundur ke z 17–20); FGBLOCK cermin0 x45 (Sinta menutupi cermin 19%); OCCL jono0/1 (lampu kit); OCCL sinta0 (mailbox); OCCL penutup1 (mailbox) | 10 masalah berbeda, semua di stage/takes/set — bukan bug engine |
| v1.1 | 2026-12-11 | Perbaikan gates (satu set perubahan): Jono merapat ke Beni di sendiri/saling (-18,0; MCU fov 44); pair ternyata merapat (-17,2/-16,0; MS fov 46); urutan kunci cermin dibalik (MS Sinta dulu → ECU cermin, Sinta menyingkir lf 85–115, Beni ke -20,2); jono az +10→-10; sinta az -12→+18 el 4→6; ejek0 az 0→12; warga ejek/penutup ke timur (-11,3/-10,5); BENI_HOME/JONO_HOME di set.tsx dicerminkan (gunting/sisir ikut tangan) | **PASS hard=0 waived=0 warnings=0** (run ke-3; run ke-2: FAIL hard=1 — OCCL sinta0 1 frame f508, mailbox; diperbaiki az sinta 12→18 el 4→6) | stills v1.1 menyusul di bawah |
| v1.2 | 2026-12-11 | QC stills v1.1 (13 frame dibaca firsthand): 10 PASS, 2 cacat, 1 salah-pilih frame. Perbaikan: (a) shot sinta jadi PROFILE tracking az 90 el 4 — v1.1 mailbox kit (-12,5) menutupi 40% frame + separuh wajah Sinta saat lewat (f0510); (b) teks papan ILUSTRASI dipindah ke bawah gambar (dulu menimpa baju tokoh, kontras rendah) + gambar dikecilkan 40 px; (c) still ejek/warga dipindah ke frame settled (f0615/f0700/f1835, bukan mid-move) | gates v1.2 tidak dijalankan terpisah — v1.3 di bawah mencakup semua perubahan v1.2 | stills v1.2 menyusul di bawah |
| v1.3 | 2026-12-11 | Perbaikan shot batasan (tiang lampu kit di tengah frame f1500 v1.1): v1.2 (Beni ke timur -13,1) GAGAL gates — kamera MS masuk far car + sinar tertutup near car (-13). v1.3: posisi kembali v1.1 (Beni -16,6 / Jono -12,9), perbaikan lewat KAMERA — MCU Beni (z 8,6, di luar jangkauan near car) + arc ringan + ECU papan di kata "ketiga" | **PASS hard=0 waived=0 warnings=0** (run ke-5; run ke-4 v1.2: FAIL hard=369 — CAMIN/OCCL far car batasan0) | stills v1.3 menyusul di bawah |
| v1.4 | 2026-12-11 | Perbaikan shot sinta: v1.2 az 90 (kamera timur, "profil") ternyata menampilkan PUNGGUNG Sinta (ia berjalan menjauhi kamera) — still f0510 v1.2 ditolak. v1.4: kunci 1 az -90 (kamera barat, Sinta berjalan MENGHADAP kamera, wajah terlihat) + kunci 2 az -70 (koper terlihat di sisi) | **PASS hard=0 waived=0 warnings=0** (run ke-6) | stills v1.4 menyusul di bawah |
| v1.5 | 2026-12-11 | Perbaikan SATU cacat: papan ILUSTRASI terpotong tepi kanan frame di WS hook (f0075: "SALING CU…") + penutup (f1720: "SALING CUKU…", "S" judul di belakang tiang lampu kit). Perubahan (satu set): (a) papan diperkecil 2,2×1,4 → 1,6×1,02 (skala seragam) + digeser ke barat x -14,6 → -15,18, tiang ikut (set.tsx); PROPS.ilustrasi + gaze Beni di batasan dicerminkan (takes.ts/stage.ts); (b) kunci WS hook + penutup: az 0 → 8, sx -0,15 (subjek duduk 0,15 NDC ke kiri; kamera geser timur tanpa memutar arah pandang — paralaks: tiang dekat bergeser barat relatif terhadap papan jauh, "S" lepas); (c) ECU papan ternyata: arc: 0 (tanpa drift); (d) kunci WS hook: arc: 0 (drift +5° + sx menabrak tiang lampu → OCCL). Riwayat gates v1.5 (7 run): run 1 PASS az+8 saja — still menunjukkan papan masih terpotong; run 2 FAIL hard=39 az+12 (OCCL tiang menutupi wajah Jono/Sinta); run 3 PASS hard=0 warnings=2 papan -15,18; run 4 PASS 0/0/0 + arc:0 ECU — still menunjukkan "S" di belakang tiang; run 5 FAIL warnings=11 papan -15,30 (EDGE pipi Jono di ECU); run 6 FAIL hard=17 sx tanpa arc:0 (OCCL hook); run 7 PASS 0/0/0 sx + arc:0 hook. Naskah/timeline/durasi/caption/cermin tidak disentuh | **PASS hard=0 waived=0 warnings=0** (run ke-7) | stills f0075 + f1720 + contact sheet baru di bawah; teks papan kini terbaca penuh di kedua frame (dicek firsthand, zoom 6× huruf "S") |
| v1.5-render | 2026-12-11 | **FASE 2 — RENDER GitHub Actions selesai.** Repo public baru `ludigaming48-tech/dua-tukang-cukur-05` (branch `main`, terpisah dari repo 03/04), commit `3e00ca7` (19 file: package.json + 2 charparts.ts + dir 05 + workflow `render-05-dua-tukang-cukur.yml`). Workflow: TOTAL 1853 frame (ceil 61,75×30), 8 chunk paralel, `--props=props_sharp.json --crf=16 --image-format=png`. Test run `48683729493` LOLOS (frame 0–59, 4m3s, artifact chunk-0 3.493.061 B); full run `48684383412` LOLOS 8/8 chunk (13m11s–22m44s/chunk). Assemble concat stream-copy → MP4 `code/out/05_dua_tukang_cukur/render/dua-tukang-cukur-05-v1.mp4`, 78.082.267 B, md5 `85131733f8a76191819d4c81e2e1859f`, 1853 frame, 1080×1920, 30 fps, 61,77 dtk, ~10,1 Mbps, decode penuh 0 error, video-only (BISU — tanpa audio, suara masih placeholder). QC `qc_video.py --family=mixed` → **NOT READY (3 HARD failing)** — lihat "Render v1" di bawah untuk rincian + penjelasan tiap FAIL. Kartu keamanan execution-risk TIDAK muncul di commit/push/dispatch mana pun | **QC v1: NOT READY** — HARD: resolusi PASS, fps PASS, loudness FAIL (None — bisu), true peak FAIL (None — bisu), caption band FAIL [23,71] (artefak ukur, lihat bawah); SOFT: durasi PASS 61,8, cuts/min PASS 6,8, motion FAIL 31%, brightness PASS 130,9, saturasi PASS 113,1; PROV blur PASS 4,3% | tanpa kartu keamanan; MP4 final di `code/out/05_dua_tukang_cukur/render/` |

## Render v1 (fase 2 — 11 Des 2026, pekerja render)

- Repo: https://github.com/ludigaming48-tech/dua-tukang-cukur-05 (public, branch `main`, commit `3e00ca7`)
- Run test: https://github.com/ludigaming48-tech/dua-tukang-cukur-05/actions/runs/48683729493 — LOLOS, frame 0–59, 4m3s
- Run full: https://github.com/ludigaming48-tech/dua-tukang-cukur-05/actions/runs/48684383412 — LOLOS 8/8 chunk (chunk 0: 13m11s, 1: 22m44s, 2: 14m44s, 3: 22m34s, 4: 17m27s, 5: 17m41s, 6: 17m37s, 7: 22m0s); chunk 0–6 = 232 frame, chunk 7 = 229 frame, total 1853
- MP4 final: `code/out/05_dua_tukang_cukur/render/dua-tukang-cukur-05-v1.mp4` — 78.082.267 B, md5 `85131733f8a76191819d4c81e2e1859f`, 1853 frame, 1080×1920, 30 fps, 61,77 dtk, bitrate ~10,1 Mbps, decode penuh 0 error; chunk MP4 + `concat.txt` + `qc_v1.json`/`qc_v1.log` di folder yang sama
- Suara: **BISU — belum ada audio** (tidak ada stream audio; `lufs`/`true_peak` = null; `finalize_audio.py` TIDAK dijalankan; tidak ada klaim −14 LUFS)
- QC lengkap (`qc_video.py --family=mixed`, `qc_v1.json`): resolusi 1080×1920 PASS, fps 30,0 PASS, durasi 61,8 PASS (45–72), cuts 7 / 6,8 per menit PASS (mixed 4–12), avg shot 7,7 dtk, soft_transitions 0, brightness 130,9 PASS, saturasi 113,1 PASS, yellow 2394 px/frame, sharp median 822,0 / p10 565,7, blurry 4,3% PASS (PROV, bar ≤8), sharp p10/median 0,69 PASS. **FAIL: (1) HARD loudness LUFS None + (2) HARD true peak None — keduanya karena video bisu (bukan cacat render); (3) HARD caption band [23, 71] — ARTEFAK UKUR, bukan caption salah tempat: dicek firsthand di MP4 final (f0300 caption "jono." di ~71%, f0880 "potongan beni rapi" di ~70%, f1720 "kursi jono." di ~70%) — pita atas 23% berasal dari wajah putih tokoh + cermin terang yang dihitung detektor piksel-putih sebagai "caption". (4) SOFT motion 31% FAIL (bar ≥50; push-in pelan di bawah ambang ukur). Cuts terdeteksi 7 vs 13 shot (sebagian cut antar-framing mirip tidak memicu ambang MAD). Verdict mesin: NOT READY (3 HARD failing) — 2 dari 3 HARD adalah konsekuensi video bisu; keputusan terima/tolak di koordinator/L.
- Cek firsthand MP4 final: f1720 papan ILUSTRASI terbaca penuh ("SALING CUKUR" + "RAPI = HASIL JONO / ACAK = HASIL BENI", "S" lepas dari tiang) — perbaikan v1.5 terkonfirmasi di MP4 final; nit v1.5 tetap: "BARBER SH…" (kepala tiang menutupi "OP", sudah dicatat, diterima)
- Catatan alat: `cv2` tidak ada di python3 sistem — dipasang `opencv-python-headless` 5.1.0 + numpy 2.5.5 di venv `code/out/05_dua_tukang_cukur/render/qc-venv/` (dipakai untuk QC ini; bisa dipakai ulang)
- Kartu keamanan: **TIDAK ADA kartu execution-risk** di langkah commit/push/dispatch mana pun pada render ini (beda dari video 04)

## Stills (Tahap 6 — mode tajam `{"exp":"nolens+nonoise"}`, 1080×1920 PNG)

Cara render (terverifikasi firsthand 11 Des 2026): `remotion still` butuh Chrome + WebGL — Chrome bawaan tidak ada di VM ini; yang jalan = Playwright Chromium penuh + `--gl=swangle` (mesin tanpa GPU; `--gl=swiftshader` GAGAL konteks WebGL, headless-shell juga GAGAL). Perintah per frame:
`VIDEO=05_dua_tukang_cukur npx remotion still src/index.ts Preview out/05_dua_tukang_cukur/stills/<file> --frame=<f> --props=props_sharp.json --image-format=png --browser-executable="$HOME/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome" --gl=swangle`
Direktori: `code/out/05_dua_tukang_cukur/stills/` (persisten, bukan /tmp). Contact sheet dibuat PIL 4×4 (270×480/frame + label).

| file | frame (detik) | shot / isi | sha256 (12) | ukuran | verdict |
|---|---|---|---|---|---|
| f0075_hook.png | 75 (2,50) | hook WS toko + Beni & Jono + tag CERITA FIKTIF | 2b756a0ba175 | 766.929 B | PASS v1.5 (papan ILUSTRASI penuh: "SALING CUKUR" + "RAPI = HASIL JONO / ACAK = HASIL BENI", tiang lampu di barat papan) |
| f0300_jono.png | 300 (10,00) | jono MS, sisir di tangan | 0175cbb10b65 | 556.890 B | PASS (sliver Beni di tepi kiri — latar, OK) |
| f0510_sinta.png | 510 (17,00) | sinta MS frontal, wajah terlihat, mailbox hanya strip tepi kanan | 3c8dcec3b6e6 | 715.053 B | PASS v1.4 (mata terpejam 1 frame = kedipan; f0540 wakil yang lebih baik) |
| f0540_sinta_koper.png | 540 (18,00) | sinta MS + koper terlihat di sisi + papan harga | b3e67049cee6 | 713.366 B | PASS v1.4 |
| f0615_ejek_warga.png | 615 (20,50) | ejek MCU warga tertawa (caping + topi merah) | 36bc0bef9f33 | 659.287 B | PASS |
| f0700_ejek_sinta.png | 700 (23,33) | ejek MCU Sinta worried, "potongannya jelek sekali!" | 131d5558607b | 480.546 B | PASS |
| f0780_cermin_ms.png | 780 (26,00) | cermin MS Sinta surprised di depan cermin + stamp 1 CERMIN | ee00f1453297 | 570.748 B | PASS |
| f0880_cermin_ecu.png | 880 (29,33) | cermin ECU pantulan Beni, "rapi" kuning | 9281024f95c0 | 486.932 B | PASS |
| f1030_saling.png | 1030 (34,33) | saling MCU berdua saling tunjuk, "saling mencukur." kuning | 943592adda19 | 638.054 B | PASS (nit: pantulan cermin di tepi kanan; hidran merah foreground bawah — tidak menutupi wajah/caption) |
| f1200_acak.png | 1200 (40,00) | acak CU Jono, "berantakan" kuning | 04c649f5fa76 | 384.155 B | PASS |
| f1330_ilustrasi.png | 1330 (44,33) | ternyata ECU papan ILUSTRASI, teks di latar krem | 24ab3e8370ea | 551.961 B | PASS v1.2 |
| f1420_ternyata.png | 1420 (47,33) | ternyata MS Beni+Jono happy, "jago." kuning | d3a60b8a166e | 632.339 B | PASS (nit: tiang lampu di tepi kanan — tidak menutupi wajah) |
| f1500_batasan.png | 1500 (50,00) | batasan MCU Beni menunjuk, gunting di tangan kiri | 31dcc1e0767f | 465.517 B | PASS v1.3 |
| f1620_batasan_ecu.png | 1620 (54,00) | batasan ECU papan ILUSTRASI di kata "ketiga," | e230e9403fe8 | 556.049 B | PASS v1.3 |
| f1720_penutup.png | 1720 (57,33) | penutup WS callback (bingkai = hook), Sinta duduk | 33857287e611 | 781.012 B | PASS v1.5 (papan ILUSTRASI penuh: "SALING CUKUR" + "RAPI = HASIL JONO / ACAK = HASIL BENI", "S" lepas dari tiang lampu — dicek zoom 6×) |
| f1835_warga.png | 1835 (61,17) | penutup MS warga antre, "antre." kuning | 58860ae16547 | 628.625 B | PASS |
| contact_sheet.png | — | 16 stills 4×4 | 49128e3964c0 | 2.493.152 B | v1.5 (judul sheet v1.5; f0075 + f1720 baru, 14 lain tidak berubah) |

### Cacat yang ditemukan firsthand + diperbaiki (per versi)

- **v1.1 → v1.2:** (1) f0510 v1.1: mailbox kit menutupi 40% frame + separuh wajah Sinta → shot sinta jadi tracking az 90. (2) f1330 v1.1: teks papan "RAPI = HASIL JONO / ACAK = HASIL BENI" menimpa baju tokoh (kontras rendah) → teks dipindah ke bawah gambar di `ilustrasiTex`. (3) f0650 v1.1: frame mid-move (kamera masih arc ke MCU Sinta, wajah terpotong tepi) → diganti f0615 + f0700 (settled). f1800 v1.1: salah-pilih (masih WS, kunci warga baru mulai f1821) → diganti f1835.
- **v1.2 → v1.3:** (1) f1500 v1.1: tiang lampu kit tepat di tengah frame menutupi papan → v1.2 (Beni ke timur) GAGAL gates (hard=369); v1.3 perbaikan lewat kamera: MCU Beni + ECU papan.
- **v1.2 → v1.4:** f0510 v1.2 (az 90): kamera di timur = Sinta berjalan MENJAUHI kamera → yang terlihat punggungnya, wajah tertutup rambut → v1.4 az -90 (frontal, wajah terlihat) + az -70 (koper terlihat).
- **v1.4 → v1.5:** (1) f0075/f1720 v1.4: papan ILUSTRASI terpotong tepi kanan frame — judul terbaca "SALING CU…" / "SALING CUKU…", baris bawah "…I = HASIL JON…" / "…K = HASIL BEN…" terpotong; di f1720 "S" judul juga di belakang tiang lampu kit (-15,75). → Perbaikan: papan 2,2×1,4 → 1,6×1,02 + x -14,6 → -15,18; kunci WS hook/penutup az 0 → 8 + sx -0,15; ECU ternyata arc: 0; kunci WS hook arc: 0. Still baru f0075/f1720 dibaca firsthand (zoom 6×): seluruh teks papan terbaca penuh di kedua frame, tiang lampu di barat papan, wajah tokoh + caption tidak tersentuh.

### Nit yang tersisa (diterima, tidak diperbaiki — tidak menutupi wajah/caption)

- Stamp overlay engine berwarna hijau (`1 CERMIN`, `ILUSTRASI`) — bawaan `overlay.tsx`, bukan skin merah bata (sama seperti 04; dicatat, bukan disembunyikan).
- Hidran merah foreground di bawah frame saling/penutup; pantulan cermin menyelinap di tepi kanan saling; tiang lampu di tepi kanan ternyata; sliver Beni di tepi kiri jono/acak.
- Bar bawah "BENI: RAPI ← JONO / JONO: ACAK ← BENI" rapat ke tepi kiri-kanan (frac 1,0) — terbaca penuh, tidak terpotong.
- **Nit baru v1.5 (diterima, tidak diperbaiki):** di f1720, kepala tiang lampu kit menutupi "OP" papan nama "BARBER SHOP" (terbaca "BARBER SH…"; di f0075 papan nama terbaca penuh). Efek samping paralaks sx/az yang membebaskan "S" papan ILUSTRASI: tiang (dekat) bergeser ke barat relatif terhadap papan nama (jauh). Papan nama = properti kit, bukan teks cerita; toko tetap terbaca sebagai BARBER SHOP.
