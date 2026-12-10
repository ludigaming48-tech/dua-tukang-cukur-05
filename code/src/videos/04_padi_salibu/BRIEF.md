# BRIEF video — 04_padi_salibu "Dipotong, Malah Panen Lagi" (v2.0)

Status: **v2.0 — gates PASS hard=0, 7 stills kunci mode tajam terverifikasi firsthand; lane TERISOLASI "Jaga lane agar tidak saling ganggu" (f9cbf03a). Perintah L 10 Des 07:40: pelajari file upload lalu buat video; 07:45: RENDER DI GITHUB PUBLIC SAJA (batalkan render komputer L dan Colab sebagai jalur utama).** Repo render HARUS terpisah dari lane workflow-1 (03) — jangan push ke repo/branch itu, jangan ganggu run-nya.

| | |
|---|---|
| Judul kerja / versi | Dipotong, Malah Panen Lagi / v2.0 |
| Tema | Padi salibu: dipotong, tumbuh lagi, panen kedua tanpa tanam ulang |
| Bahasa narasi | Indonesia |
| Durasi target | 111 kata → estimasi 55,75 dtk (2,00 kata/dtk, estimate_timeline.py SPS 5.0); final dari Whisper (F3) bila suara nyata ada |
| Keluarga gaya | **A CONTINUOUS**: 3 shot panjang (sawah 21,9 dtk, tunas 15,4 dtk, panen 18,3 dtk), 2 cut / 55,75 dtk ≈ **2,2 cut/menit**; ganti adegan lewat travel kamera menyusuri sawah, bukan cut |
| Hook (1 kalimat) | "Padi ini dipotong sampai pendek, sebulan kemudian panen lagi." (10 kata) |
| Klaim → twist → callback | Klaim: dipotong sampai pendek, panen lagi. Twist: bukan mati — tunas baru dari ruas bawah, panen kedua 6 karung. Callback: "Jadi panennya dua kali, modalnya sekali." |
| Cerita nyata atau fiksi? | **Fakta + fiksi ringan**: mekanisme salibu nyata (tabel cek fakta di bawah); tokoh Pak Darto / Sari / Lurah dan angka karung adalah fiksi (ditandai "CERITA FIKTIF" di grafik 2D + deskripsi unggahan) |
| Persetujuan pengguna | dipakai atas perintah L "buat video" (10 Des 07:40) — BRIEF/naskah dipakai langsung, tanpa menunggu persetujuan tambahan |

## Naskah (`script.txt`, 111 kata, 3 shot)

```
[sawah]  Padi ini dipotong sampai pendek, sebulan kemudian panen lagi. Namanya Pak Darto. Tetangga bilang sawahnya sudah mati. Lurah datang membawa warga. "Pak Darto, kok sawahnya botak?" Tetangga tertawa. "Sawah botak mana bisa panen?" Darto mengangkat sabitnya. "Saya tidak menanam lagi. Saya memotong."
[tunas]  Dari batang pendek itu, tunas hijau muncul dari ruas bawah, satu demi satu. Sari menghitung tunasnya. "Kakek, ini cuma rumput, kan?" Darto menunjuk papan. "Panen pertama, sepuluh karung. Yang ini, enam."
[panen]  Batang dipotong dua puluh senti, tunas tumbuh dari ruas bawah, akar baru, tanpa benih baru. Dua bulan kemudian, padi itu menguning lagi. Enam karung, tanpa tanam ulang, tanpa benih baru. Lurah tersenyum. "Jadi panennya dua kali, modalnya sekali."
```

Struktur: klaim (hook) → tokoh (darto) → keraguan berantai (ragu + ejek) → bukti meleset (salah: Sari kira rumput) → penyelidik (lurah datang) → benda penyebab (sabit + batang 20 cm) → penjelasan ILUSTRASI (panen, beat 1) → callback (akhir). Pemasangan–pembayaran: sabit terlihat di [sawah] akhir; papan PANEN 1/2 di [tunas] akhir dibayar di [panen] ("Enam karung"); "dua puluh senti" di [panen] dibayar visual ECU batang terpotong.

## Cek fakta (aspek 21/23 — 2+ sumber per klaim, dicek 10 Des 2026)

| Klaim di video | Sumber 1 | Sumber 2 | Putusan |
|---|---|---|---|
| Salibu = tunggul setelah panen dipelihara, tunas baru dari ruas/buku di dalam tanah, akar baru, tidak tergantung batang lama | IOP Conf. Ser. Earth Environ. Sci. 694 (2021) 012030 — "Salibu technology (modified ratoon) ... utilizes rootstocks after harvest to produce shoots"; "Shoots will appear from the nodes in the soil" | DKPP Klaten — "tunas akan muncul dari buku yang ada di dalam tanah. Tunas ini akan mengeluarkan akar baru" | BENAR |
| Panen disisakan ±25 cm, dibiarkan 7–10 hari sampai tunas >70%, lalu potong lagi seragam 3–5 cm | IOP 2021 — panen induk potong ±20 cm, potong ulang 7 hari setelah panen pada 3–5 cm | Kendal (putatgede.kendalkab.go.id) — "panen disisakan 25 cm ... dibiarkan 7–10 hari hingga keluar tunas baru ... potong kembali ... 3–5 cm" | BENAR — video menyederhanakan jadi satu potong "dua puluh senti" (angka ratoon umum, lihat baris berikut) |
| Ratoon umum: tinggi potong optimum 15–20 cm | IRRI, Rice Ratooning (1988) via Yumpu — "The optimum cutting height reported is 15-20 cm" | SVU Int. J. Agric. Sci. 4(1) 2022 — hasil terbaik pada potong 15 cm vs 45 cm | BENAR — "dua puluh senti" di naskah = ujung atas rentang optimum ini |
| Hasil panen kedua ~50–70% panen pertama | IOP 2021 — Batang Piaman 60% gen-1 / 62,5% gen-2; Ketan Grendel 70,5% / 55% | UPY (fp.upy.ac.id) — "dapat menghasilkan produksi gabah sekitar 60% dari hasil tanaman induk" | BENAR — "enam karung dari sepuluh" (60%) tepat di tengah rentang |
| Panen kedua lebih cepat; tanpa olah tanah / tanam ulang / benih baru | IRRI — durasi ratoon 40–90 hari vs tanaman utama 85–175 hari; "does not require tillage, seeds, transplanting" | Kendal — "hemat tenaga kerja, waktu dan biaya karena tidak dilakukan pengolahan tanah dan penanaman ulang" | BENAR — "Dua bulan kemudian" (±60 hari) masuk rentang 40–90 hari |
| Hook "sebulan kemudian panen lagi" | — | — | **PEMADATAN DRAMATIS, dicatat jujur**: "sebulan" di hook adalah pemendekan dari durasi ratoon 40–90 hari; beat penjelasan memakai angka sumber ("Dua bulan kemudian", "dua puluh senti", "enam karung"). Bukan klaim faktual harfiah — hook kontradiksi, bukan angka ukur. Bila L mau harfiah penuh, hook bisa diganti "dua bulan kemudian" (tetap 10 kata: "Padi ini dipotong sampai pendek, dua bulan kemudian panen lagi." = 11 kata — perlu hitung ulang). |

**Angka dalam naskah:** 10 karung → 6 karung = 60% (fiksi, tapi persis di tengah rentang sumber 55–70,5%). "Dua puluh senti" = ujung rentang optimum ratoon 15–20 cm.

**Cek short serupa:** acuan #16 di dokumen 12 adalah video "Panen padi salibu" (ID, 57 dtk, keluarga A, papan infografis dalam dunia, kata kunci kuning) — video ini memakai mekanisme yang SAMA (tidak bisa dihindari: topiknya sama) tapi dibedakan: tokoh baru (Darto/Sari/Lurah vs tanpa tokoh bernama di acuan), cerita fiksi berdialog, 3 shot continuous 2,2 cut/mnt (acuan 7 cut/mnt), grafik 2D skin sawah + papan PANEN 1/2 dengan bar, kamera travel menyusuri 3 petak sawah (bukan 1 petak statis). Tidak menyalin frame/naskah/karakter acuan.

## Sembilan belas aspek

| # | aspek | keputusan untuk video ini | alasan bila menyimpang |
|---|---|---|---|
| 1 | Resolusi | 1080×1920, 9:16, 30 fps, h264 yuv420p; render akhir GH Actions mode tajam `nolens+nonoise`, `--crf 16 --image-format=png`; cek `qc_video.py` | – |
| 2 | Gerak kamera | Travel menyusuri sawah (dolly sepanjang pematang), push-in pelan mendarat di kata benda (sabit, tunas, papan), pull-back reveal petak C di akhir; tanpa whip; kamera bergerak ≥ 50% waktu | – |
| 3 | Pola kamera | Keluarga A: WS sawah → travel ke MS Darto → ECU sabit → travel ke ECU tunas → MS papan → travel ke ILUSTRASI → WS petak menguning → callback bingkai hook (Darto di pematang) | – |
| 4 | Suara | Satu narator **perempuan** (beda dari pria 03), hangat tapi cepat, ~2,0 kata/dtk, −14 LUFS; bed **suling bambu** lembut; SFX: air sawah, angin, tebas sabit, "pop" tunas; musik/SFX harus berlisensi. Belum ada suara asli — timeline = estimasi (VOICE_PLACEHOLDER) | suara asli belum ada |
| 5 | Caption / teks | Putih tebal + outline hitam, 1–3 kata, pusat 70% tinggi; **kata kunci KUNING** (baru di engine lane ini: `HIGHLIGHT` di graphics.ts — "panen, tunas, enam, sepuluh, dua, sekali, sabit, ruas, benih"). Teks di dunia: papan "PANEN 1 / PANEN 2" + bar, papan ILUSTRASI, label "20 CM" | kuning butuh tambahan engine (overlay + highlight caption) — dibangun di lane ini, bukan disembunyikan |
| 6 | Warna | Pagi cerah (`day`): hijau padi `#3a9a4a`/`#7ed321` + biru air/langit `#2a7fb8`/`#7ec8e3` + lumpur coklat `#7a5a32`; **warna pahlawan = hijau padi muda** `#7ed321`; petak C (panen 2) menguning `#d8b83a`. Langit biru-cyan bersih, air mengkilap | beda total dari jingga sore 03 |
| 7 | Karakter | `slb_darto` (baru), `slb_sari` (baru), `slb_lurah` (baru) — maks 3 bernama, semua id baru | – |
| 8 | Kostum | Darto: **udeng batik merah** (HatKind baru, TANPA caping — caping sudah dipakai Sarto 03) + kemeja hijau `#3a9a4a` + kumis putih + celana lumpur. Sari: **kepang** (HairStyle baru) + dress kuning cerah `#f2c230` + sandal. Lurah: **peci hitam** + batik biru `#2a5f9a` + sarung coklat. Maks 3 warna/kostum | udeng + kepang = tambahan engine (charparts Lite+Full) |
| 9 | Aksi karakter | Darto: angkat sabit (`present`→`point`), menunjuk papan (`point`), menunjuk tunas (`point`); Sari: menghitung (`point` + menunduk `think`), jalan kecil (`walk`); Lurah: datang (`walk`), `cross` (ragu) → `happy`/`cheer`. Satu aksi utama/shot; maks 2 tokoh beraksi/shot | – |
| 10 | Latar tempat | Satu lokasi: **sawah pagi** dari kit swamp (Ground + air + palem) + SawahWorld baru: 3 petak (A padi tinggi hijau, B tunggul + tunas, C padi menguning) + pematang jalan + gubuk kecil + papan PANEN + karung + sabit. Denah di VISUALISASI.md | bukan KampungWorld/PosParkir 03 |
| 11 | Efek | Riak air di petak (ring berdenyut, dari SinkBlock swamp), kilau matahari di air (bloom), tunas "pop" tumbuh (skala 0→1 di shot tunas), kunang-kunang pagi? TIDAK — pagi cerah, ganti: **butir embun berkilau** di daun (glow kecil). Maks 1–2 besar: riak + pop tunas | – |
| 12 | Ekspresi wajah | Darto `smug`→`neutral`→`proud`; Sari `worried`→`surprised`→`happy`; Lurah `worried`→`surprised`→`happy`; tetangga (kerumunan kecil, tanpa nama) `smirk`→`surprised` | – |
| 13 | Karakter tambahan | Ya: 3 karakter baru `slb_*` di LOOKS+SHAPES Lite dan Full + HatKind `udeng` + HairStyle `kepang`; cek siluet vs 03 di tabel variasi | – |
| 14 | Adegan per shot | 3 shot (sawah/tunas/panen), 11 beat di dalamnya; beat sheet di LEMBAR.md bagian D | shot ≤ 22 dtk (keluarga A) |
| 15 | Properti | Benda utama: **sabit + batang padi terpotong 20 cm + tunas baru** (ECU). Pendukung: papan "PANEN 1 / PANEN 2" dengan bar, karung padi (10 vs 6), gubuk, papan ILUSTRASI 3 langkah | – |
| 16 | Komposisi | Subjek tengah, wajah di atas 60%, area 62–78% kosong untuk caption; ECU benda besar; jarak aman tepi; dicek gates (EDGE/OFFC/SIZE/FEET/HEADROOM/CAPT) | – |
| 17 | Visual HD, tanpa blur | `--props={"exp":"nolens+nonoise"}`, `--image-format=png`, `--crf=16`; tekstur kanvas papan ≥ 2048 px (hdCanvas TIDAK ADA di kit v4 — pakai canvas 2048 langsung); dicek R6 + still 1:1 | kit v4 tidak punya hdcanvas.ts (itu kit 03) — tekstur dibuat 2048 px langsung |
| 18 | Ritme cut | 3 shot / 55,75 dtk ≈ 2,2 cut/menit (rentang A 0–3,5). Tanpa dissolve (engine belum punya); perpindahan antar shot = potongan di momen framing mirip (WS sawah) supaya terasa menyambung | – |
| 19 | Grafik HD | Caption = teks (dengan highlight kuning — baru). Grafik 2D overlay (baru di engine lane ini, `engine/render/overlay.tsx` + `videos/04_padi_salibu/graphics.ts`): tag `ILUSTRASI`, tag `CERITA FIKTIF`, label `20 CM`, bars `PANEN 1: 10` vs `PANEN 2: 6`, stamp `6 KARUNG`. Semua di luar zona caption 66–75% | overlay 2D belum ada di kit v4 — dibangun di lane ini |

## Aspek tambahan (28–31)

| # | aspek | aturan | cek |
|---|---|---|---|
| 28 | Aturan salibu / fakta | Angka di video harus cocok tabel cek fakta: potong 20 cm (rentang 15–20), hasil 60% (rentang 55–70,5%), tanpa tanam ulang/benih baru, tunas dari ruas bawah + akar baru; hook "sebulan" dicatat sebagai pemadatan dramatis, bukan angka ukur | mata di BRIEF + cek sebelum unggah |
| 29 | Kamera continuous tanpa cut | 3 shot saja; di dalam shot, adegan berganti lewat travel/dolly kamera menyusuri pematang (bukan cut); tiap beat punya kunci kamera dengan `move: dolly/arc/pullpush` + `why` tertulis; tidak ada whip | `cuts_per_min` 0–3,5 di qc_video.py; beat sheet kolom kamera |
| 30 | Pagi cerah sebagai penanda waktu | Seluruh video `day` pagi cerah; langit biru-cyan, cahaya dari timur (kanan), bayangan pendek ke barat; TIDAK ada shot sore/malam; petak C menguning = penanda waktu berlalu, bukan ganti TOD | still shot 1 vs shot 3: arah bayangan sama; TOD `day` di look.ts |
| 31 | Air sawah sebagai cermin / reveal | Air di petak memantulkan langit (material water swamp, opacity 0,8); reveal panen kedua dibaca lewat pantulan + warna: ECU air beriak → pull-back petak C menguning; riak hanya di beat tunas/panen | still ECU air (shot tunas) + WS petak C (shot panen) |

## Audit 19 poin (10 Des 2026, sebelum build — bandingkan BRIEF ini vs 03 + 01/02)

| # | aspek | putusan | catatan |
|---|---|---|---|
| 1 | Resolusi | LOLOS (rencana) | 1080×1920/30fps/h264 yuv420p; render GH Actions mode tajam; cek qc_video.py. |
| 2 | Gerak kamera | LOLOS (rencana) | Travel/dolly menyusuri sawah (bukan push statis 03); pull-back reveal petak C; tanpa whip; target bergerak ≥50%. |
| 3 | Pola kamera | LOLOS | Keluarga A murni (3 shot) vs B 24 shot di 03; WS → travel → ECU → travel → ILUSTRASI → WS → callback. |
| 4 | Suara | BELUM — placeholder | Timeline estimasi 111 kata / 55,75 dtk / 2,00 kata/dtk (dalam rentang 2,0–2,6). Target: narator perempuan −14 LUFS, bed suling bambu, SFX air/angin/tebas. R5 belum bisa dicek. |
| 5 | Caption | LOLOS dengan tambahan engine | Putih + **kuning kata kunci** (HIGHLIGHT di graphics.ts) — baru di lane ini; engine v4 Caption hanya putih, jadi Video.tsx dimodifikasi (caption highlight) + overlay.tsx baru. Teks dunia: papan PANEN 1/2, papan ILUSTRASI, label 20 CM. |
| 6 | Warna | LOLOS | Pagi cerah hijau-biru vs sore jingga-ungu 03 vs siang cerah 02 (hijau jenuh + langit biru — mirip 02? BEDA: 02 hijau kampung + oranye; 04 hijau padi muda `#7ed321` sebagai warna pahlawan + biru air `#2a7fb8` + lumpur coklat; petak menguning sebagai aksen waktu). |
| 7 | Karakter | LOLOS | 3 peran bernama baru `slb_*`; siluet: Darto udeng merah + kumis putih, Sari kepang + kuning + kecil (scale 0,64), Lurah peci hitam + batik biru. Tidak ada yang sama dengan pk_* 03. |
| 8 | Kostum | LOLOS dengan tambahan engine | Udeng (HatKind baru) + kepang (HairStyle baru) + peci (sudah ada). Maks 3 warna/kostum. Tanpa merek. |
| 9 | Aksi | LOLOS | Satu aksi utama/beat dari rig yang ada (walk/talk/point/cross/shrug/present/think/cheer/bounce). Maks 2 tokoh beraksi/shot. |
| 10 | Latar | LOLOS | Sawah pagi dari kit swamp + SawahWorld baru (3 petak + pematang + gubuk + papan + karung + sabit). Bukan KampungWorld/PosParkir 03. |
| 11 | Efek | LOLOS | Riak air + pop tunas + kilau embun; tanpa DOF/whip blur (mode tajam). |
| 12 | Ekspresi | LOLOS | Beat→ekspresi di beat sheet; Darto smug→neutral→proud; Sari worried→surprised→happy; Lurah worried→surprised→happy. |
| 13 | Karakter tambahan | LOLOS | 3 karakter baru + 1 HatKind + 1 HairStyle, di Lite dan Full; cek siluet di still kunci. |
| 14 | Adegan/shot | LOLOS | 3 shot / 11 beat; tiap benda disebut tampil saat diucapkan (ECU sabit/tunas/papan). Shot terpanjang 21,9 dtk (rentang A 6–64 dtk). |
| 15 | Properti | LOLOS | Benda utama: sabit + batang 20 cm + tunas. Pendukung: papan PANEN 1/2, karung (10 vs 6), gubuk, papan ILUSTRASI. |
| 16 | Komposisi | LOLOS (rencana) | Subjek tengah, wajah di atas 60%, area 62–78% kosong untuk caption; dicek gates. |
| 17 | HD tanpa blur | LOLOS (rencana) | Mode tajam nolens+nonoise, PNG, CRF 16; tekstur papan 2048 px langsung (tanpa hdcanvas — tidak ada di v4). Dicek R6 + still 1:1. |
| 18 | Ritme cut | LOLOS | 3 shot / 55,75 dtk ≈ 2,2 cut/menit (rentang A 0–3,5). Tanpa dissolve (engine belum punya); cut di framing mirip. |
| 19 | Grafik HD | LOLOS (rencana) | Caption = teks + highlight kuning. Grafik 2D overlay baru (overlay.tsx + graphics.ts): ILUSTRASI, CERITA FIKTIF, 20 CM, bars PANEN 1/2, stamp 6 KARUNG — semua di luar zona caption. Cek still 1:1. |

**Yang belum bisa dipenuhi engine v4 (jujur, bukan disembunyikan):** dissolve (aspek 18 — engine belum punya), gerbang tekstur HD otomatis (aspek 19 — cek manual via still), suara asli (aspek 4 — timeline estimasi). Yang DIBANGUN di lane ini untuk menutup celah: overlay grafik 2D + highlight kuning caption (aspek 5/19), HatKind udeng + HairStyle kepang (aspek 8/13).

## Tabel variasi — apa yang baru vs 03 (dan 01/02)

| unsur | 01_example (1930-an) | 02_sliced_bread (toko roti) | 03_tukang_parkir (sore keemasan) | 04 ini (sawah pagi) — BARU |
|---|---|---|---|---|
| Tokoh utama | youngman/grandma | magee (topi fedora) | pk_sarto: caping, kaus bata, sarung | **slb_darto: udeng batik merah, kemeja hijau, kumis putih, TANPA caping** |
| Anak | — | paperboy | pk_rudi (cap biru) | **slb_sari: kepang, dress kuning cerah, scale 0,64** |
| Penyelidik | — | — | pk_pemilik (suit coklat) | **slb_lurah: peci hitam + batik biru** |
| Set | downtown 1930-an | toko roti + jalan | KampungWorld + PosParkir, sore | **SawahWorld dari kit swamp: 3 petak + pematang + gubuk, pagi cerah** |
| Benda utama | kereta belanja | slicer roti | dinding gambar | **sabit + batang 20 cm + tunas baru** |
| Warna | oranye/teal/krem | krem/oranye toko | sore jingga `#e8662a` + ungu-biru | **pagi hijau padi `#7ed321` + biru air `#2a7fb8` + lumpur `#7a5a32`** |
| Suara/ritme | 5 dtk contoh | 13 take, travel | 55,54 dtk, 24 shot, narator pria, gitar akustik | **55,75 dtk, 3 shot, narator perempuan, suling bambu, SFX air/angin/tebas** |
| Keluarga | — | travel (13 take) | B cut rapat | **A continuous (3 shot, 2,2 cut/mnt)** |
| Grafik | caption putih | caption putih | caption putih, dinding gambar 3D | **caption putih + kata kunci kuning + overlay 2D skin sawah (SKIN hijau-biru)** |
| Dipakai ulang (hanya engine) | — | — | — | rig/charparts dasar, kamera `K()`, gates, kit swamp (Ground/Sign/Tag/Palm), lookToon, Video.tsx |

## Gerbang

- ☑ F0 ide dipilih (04_padi_salibu), fakta dicek (2+ sumber/klaim), short serupa dicari (acuan #16 salibu di dokumen 12)
- ☑ F1 keluarga gaya A + durasi + gaya caption (putih + kuning)
- ☑ F2 naskah dipakai atas perintah L "buat video" (10 Des 07:40)
- ◐ F3 timeline placeholder 55,75 dtk (estimate_timeline.py, 2,00 kata/dtk) — VOICE_PLACEHOLDER, final dari Whisper setelah suara nyata
- ☐ F4 cast + kostum + 3 karakter slb_* + udeng + kepang
- ☐ F5 set + properti (SawahWorld dari swamp)
- ☐ F6 tabel shot + takes 3 shot
- ☐ F7 dibangun dari `_template`
- ☑ F8 `gates` hard = 0 — PASS (hard=0, waived=0, warnings=4 HEADROOM sawah3) — 10 Des 2026
- ☐ F9 render Full HD mode tajam via GitHub Actions repo PUBLIC khusus lane ini (perintah L 10 Des 07:45 — BUKAN komputer L, BUKAN Colab); test mode dulu, baru full chunked; `qc_video.py` R1–R7
- ☐ F10 contact sheet seluruh video; pengguna menilai

## Log versi

| versi | tanggal | perubahan | hasil `gates` / `qc_video.py` | catatan |
|---|---|---|---|---|
| v1 | 2026-12-10 | BRIEF + audit 19 poin + aspek 28–31 + tabel variasi; timeline placeholder 55,75 dtk; build F4–F7 dimulai | belum ada | perintah L: buat video, lane terisolasi; render GH public repo khusus lane ini |
| v2.0 | 2026-12-10 | Build selesai + gates PASS + 7 stills kunci terverifikasi. Perbaikan firsthand dari stills: (1) ECU sabit — tiang kayu 0,9 m memenuhi frame oranye (kamera ECU 1,17 m + kayu toon menghadap matahari meledak oranye); tiang+gagang dihapus, bilah bertumpu tunggul 0,15 m di bawah tepi frame; (2) tunas ECU tak terbaca — pop ramp (u-0,1)/0,4 terlalu lambat (f750 baru 0,13) → (u-0,05)/0,25 + tunas 0,55 m; (3) papan PANEN — tiang di depan bidang teks menutupi tulisan → dipindah ke belakang papan; teks 'PANEN KEDUA = 60% PANEN PERTAMA' terpotong tepi → 'PANEN KE-2 = 60% PANEN KE-1'; Sari x 1,8→1,4 (bersih dari papan, tanpa EDGE warning); (4) karung diperkecil 0,32→0,26 + warna lebih gelap; (5) rumpun padi 0,9 m/16×16 → 0,7 m/20×20; air box→plane (tanpa rim biru); (6) batang palem oranye → material Basic coklat #6b4a2f (kit swamp, salinan isolasi). Bug engine ditemukan+diperbaiki: HAT_TOP/HAT_W di camera.ts tidak mengenal caping/peci/bowler/tophat/udeng → NaN (gates 4180 → 0). | GATES: PASS hard=0 waived=0 warnings=4 (HEADROOM sawah3 ×4, soft). Stills 1080×1920 sharp: f0030_v11 sha f17c739e…, f0150_v20 005929ca…, f0570_v16 def981bc…, f0750_v18 e67b900d…, f0990_v19 fc9c61d7…, f1200_v20 c384e554…, f1560_v20 86b45fd1…; contact_sheet.png b3af1cc5… | Suara masih placeholder (timeline estimasi 2,00 kata/dtk, VOICE_PLACEHOLDER); MP4 belum ada — render GH public berikutnya. Koreksi fakta: hook 'sebulan kemudian' = kompresi dramatis; sumber: panen ke-2 40–90 hari, hasil 55–70,5%; naskah pakai 'dua bulan kemudian' + 'enam karung' (60% dari sepuluh). |
