# 10 · Workflow Video Gaya Referensi (v2, Bahasa Indonesia)

Dipelajari dari **44 berkas = 16 video referensi berbeda** (2 pasang adalah video yang sama dengan resolusi berbeda; 1 berkas adalah render kita sendiri). Angka berasal dari kode (`tools/qc_video.py`, ffmpeg), bukan dari kira-kira. Bagian "terlihat" berasal dari contact sheet 30 frame per video.

**Cara pakai:** setiap video baru dimulai dengan mengisi `references/11_LEMBAR_ADAPTASI_TEMA.md`. Lembar itu memuat 19 aspek wajib + kolom **Tambahan** yang boleh bertambah sesuai tema dan narasi. Lalu ikuti 14 tahap di bagian 4, dan akhiri dengan QC kode (bagian 5). Gaya referensi tetap; yang disesuaikan per cerita adalah tokoh, kostum, tempat, properti, warna, efek, dan kamera.

## 1. Referensi yang dipelajari
| # | Video (nama isi) | Bahasa | Durasi | Res. | Cut/menit | Kamera bergerak | Suara (LUFS / peak) | Ciri khas |
|---|---|---|---|---|---|---|---|---|
| 01 | Kereta api sempurna | EN | 65 s | 480p/720p | 0 | 88 % | −14,2 / −1,2 | tanpa cut, dissolve dan whip, rel menyala, ledakan penutup |
| 03 | Pengawas SPBU | ID | 69 s | 720p | 28 | 55 % | −14,0 / −1,2 | banyak tokoh, layar angka pompa, close-up properti |
| 05 | Garam tambang | EN | 61 s | 720p | 11 | 75 % | −14,1 / −1,8 | cutaway koran, makro serpihan emas, tokoh topi tinggi |
| 06 | Guci peringatan kekaisaran | EN | 65 s | 480p | 0,9 | 71 % | −14,1 / −0,8 | sinematik epik, kepala naga, matahari terbenam |
| 07 | Bayar parkir tanpa motor | ID | 117 s | 720p | 10 | 57 % | −14,6 / −1,5 | **versi panjang**, loket parkir, uang, siang ke malam |
| 08 | Kapal berpola zebra | EN | 65 s | 720p | 17 | 93 % | −13,9 / **+0,3** | papan skor, topeng periskop, peta + target |
| 09 | Ikan di rumpun bambu | ID | 63 s | 720p | 16 | 64 % | *tanpa audio* | tag "ILUSTRASI", makro tumbuhan, bawah air |
| 10 | Tikus sawah | ID | 59 s | 720p | 5 | 91 % | *tanpa audio* | "ILUSTRASI", grid udara, kandang kawat |
| 11 | Gubuk Nepa | EN | 72 s | 720p | 2,5 | 52 % | −14,1 / −0,5 | hutan, hujan, label "84 % FEWER" |
| 12 | Bohlam di haluan kapal | EN | 64 s | 720p | 11 | 73 % | −15,7 / −1,1 | UI bar progres, gelombang dan grid air, whip kencang |
| 13 | Peluru meriam bajak laut | EN | 64 s | 480p | 2,8 | 84 % | −14,2 / −2,0 | oven peluru panas, ledakan, tokoh bandana belang |
| 14 | Sel penjara pink | EN | 77 s | 720p | 9 | 64 % | −14,0 / −0,9 | **19 transisi lembut**, tembok pink sebagai "pahlawan warna" |
| 15 | Ladang satu petani | EN | 48 s | 480p | 24 | 80 % | −14,1 / +0,1 | kerumunan ratusan tokoh kecil, teks besar "7 DAYS", "$1" |
| 16 | Panen padi salibu | ID | 57 s | 480p | 7 | 89 % | −18,5 / −3,2 | papan infografis dalam dunia, kata kunci kuning |
| 17 | Tukang cukur kota tua | EN | 59 s | 720p | 1 | 75 % | *tanpa audio* | kota miniatur dari atas, interior bergaya, antrean kecil |
| 18 | Menara spiral dan raja | EN | 60 s | 720p | 9 | 87 % | *tanpa audio* | wajah raja merah menjadi ungu, tangga spiral, kamera terbalik |

Ringkasan: **semua 9:16 dan 30 fps**, tetapi hanya 480×854 atau 720×1280. Tidak satu pun 1080p, jadi syarat 1080p harus dipenuhi dari sisi kita. Durasi: 14 dari 16 berada di 56–77 detik (median ≈ 64 s); pencilan 48 s dan 117 s. Kamera bergerak di 52–93 % frame (median ≈ 77 %).

Tiga **keluarga potongan** (pilih satu per video):
| Keluarga | Contoh | Cut/menit | Shot rata-rata | Dipakai untuk |
|---|---|---|---|---|
| Continuous | 01, 06, 17, 11, 13 | 0–3 | 16–65 s | epik, perjalanan, satu lokasi berisi ketegangan |
| Mixed (default) | 10, 16, 18, 14, 07, 05, 12 | 5–11 | 5–10 s | penjelasan dengan 2–4 lokasi |
| Cut-driven | 09, 08, 15, 03 | 16–28 | 2–3,5 s | dialog, penipuan, banyak tokoh |

## 2. Dari 19 aspek: temuan, aturan, adaptasi, cek
Format tiap aspek: **Temuan** (dari referensi) → **Aturan** (default kita) → **Adaptasi tema** (apa yang berubah per cerita) → **Cek** (cara menguji dengan kode atau kontak sheet).

**1. Resolusi 1080p, 9:16 (WAJIB).** *Temuan:* referensi 480p/720p. Kit: komposisi `Video` = 1080×1920, 30 fps; komposisi `Preview` hanya 540×960. *Aturan:* hasil akhir selalu `Video` 1080×1920 30 fps, h264 yuv420p, bitrate ≥ 8 Mbps (render v2 kita 6 Mbps, jadi tambahkan `--crf 16`). `Preview` hanya untuk komposisi dan kamera, jangan dipakai menilai ketajaman. *Adaptasi:* tidak berubah. *Cek:* `qc_video.py` HARD: 1080×1920 dan 30 fps.

**2. Gerak kamera.** *Temuan:* kamera bergerak di 77 % frame (median); dorong masuk 1,04–1,10×, travel antar subjek, arc, mundur (pullback), tracking mengikuti tokoh, whip, sudut rendah di properti. Hampir tidak ada kamera diam lebih dari 2 detik. *Aturan:* 1–2 gerakan tiap shot, tiap kunci kamera punya alasan tertulis (`why`), kamera tidak menembus dinding atau rak (gate CAMIN). *Adaptasi:* ruang sempit (penjara, menara) → arc dan tracking; ruang luas (laut, ladang) → travel dan pullback; misteri → dorong lambat. *Cek:* `moving_pct ≥ 50`, `npm run gates`.

**3. Pola kamera.** *Temuan:* pembuka = dorong ke wajah atau properti; penjelasan = cutaway ILUSTRASI; klimaks = whip, hard cut, atau flash putih; penutup = tarik mundur atau dorong ke satu properti. *Aturan:* pilih satu keluarga (bagian 1) lalu tulis polanya per beat di beat sheet. *Adaptasi:* keluarga mengikuti cerita. *Cek:* cut/menit masuk rentang keluarga.

**4. Suara.** *Temuan:* 12 dari 16 berkas punya audio: median −14,1 LUFS (10 dari 12 antara −14,6 dan −13,9). True peak −2,0 sampai **+0,3** dBFS; tiga berkas clipping atau hampir (08, 15, 11). Empat berkas tanpa audio (kemungkinan salinan tanpa suara; tidak dipakai sebagai bukti). Render kita: **−19,8 LUFS**, terlalu pelan. *Aturan:* narasi di depan, musik latar sekitar 12 dB di bawah narasi dan berganti per suasana, efek suara pendek di aksi, lalu `finalize_audio.py` ke **−14 LUFS, true peak ≤ −1,5 dBTP** (batas lulus ≤ −1,0). Musik dan SFX harus orisinal atau berlisensi. *Adaptasi:* bahasa narasi, nada suara, genre musik. *Cek:* HARD `lufs` −15…−13 dan `true_peak ≤ −1,0`. Sudah diuji: render kita naik dari −19,9 ke −14,2 LUFS (peak −1,4).

**5. Caption/teks.** *Temuan:* 1–3 kata per kali, tersinkron per kata, pusat di **69–72 %** tinggi frame (14 dari 16; 08 di 65–68 %, 15 di 71–74 %), putih tebal berkontur hitam; video berbahasa Indonesia menyorot kata kunci dengan **kuning**; ada teks di dalam dunia (papan, "84 % FEWER", "7 DAYS", "$1"). *Aturan:* caption dirender sebagai teks (bukan tekstur 3D) di 70 %; kata kunci disorot; tidak ada teks lain di zona caption. *Adaptasi:* bahasa, istilah teknis dan angka yang disorot. *Cek:* `caption_band_pct` 65–75 (HARD). Celah kit: penyorotan kuning belum ada.

**6. Warna.** *Temuan:* kecerahan rata-rata 87–134 (median ≈ 112), saturasi 78–154 (median ≈ 123). Setiap cerita punya "skrip warna": palet 3–5 warna + satu **warna pahlawan** (tembok pink di 14, oranye tebing di 01), dan cahaya berganti sesuai babak (siang → senja → malam di 14, 06, 18). Luar ruang = langit biru-cyan bersih; interior = kuning-oranye hangat. *Aturan:* tiap cerita mengisi skrip warna (palet, warna pahlawan, jadwal cahaya per beat). *Adaptasi:* seluruhnya per tema. *Cek:* `brightness` 85–135, `saturation` 75–155.

**7. Karakter.** *Temuan:* kepala bulat putih ≈ 40 % tinggi tubuh, garis tepi tebal gelap, badan tongkat tipis, tangan bola; 1–2 tokoh utama, 2–4 pendukung, plus **kerumunan kecil** yang seragam (15, 17). *Aturan:* maksimal 6 tokoh bernama; pakai `library/characters`; kepala tetap bulat dan terbaca di ukuran kecil. *Adaptasi:* peran di naskah menentukan tokoh. *Cek:* kontak sheet; tokoh harus dikenali dari siluet.

**8. Kostum.** *Temuan:* setiap tokoh = **satu siluet topi + satu warna dominan + satu properti di tangan**: topi belang insinyur, peci + batik, caping, bandana belang merah-putih, seragam biru + topi pet sipir, topi tinggi + selempang MAYOR, mahkota + jubah, apron + topi pet tukang batu. Kostum menyatakan peran dan kontras dengan latar. *Aturan:* kostum dipilih dari peran naskah; tokoh pahlawan memakai warna paling jenuh di adegan. *Adaptasi:* tambah topi atau kostum lewat `charparts` (`Who`, `LOOKS`, `SHAPES`, jenis topi) di kedua folder `chars` dan `chars_full`. *Cek:* kontak sheet; tidak ada dua tokoh dengan siluet sama dalam satu shot.

**9. Aksi karakter.** *Temuan:* aksi besar dan terbaca dari siluet: melipat tangan, mengangkat bahu, menunjuk, mengecat dengan roller, menggali dengan sendok, tertawa sampai terhuyung; hampir selalu berinteraksi dengan properti; berganti aksi tiap ±2–3 detik, jatuh di kata kunci. *Aturan:* tiap beat punya satu **kata kerja aksi** dan satu **properti yang disentuh**; tidak ada tokoh berdiri diam lebih dari 3 detik kecuali disengaja untuk komedi. *Adaptasi:* aksi mengikuti profesi tokoh. *Cek:* beat sheet kolom "aksi"; kontak sheet 2 fps tidak boleh berisi deretan pose idle yang sama.

**10. Latar tempat.** *Temuan:* dunia 3D toon yang kaya tapi terbaca (penjara bata, menara batu, galangan kapal, tambang, SPBU, loket parkir, sawah, kota miniatur); satu lokasi utama + 1–3 lokasi pendukung; selalu ada lapisan depan, tengah, belakang; **bingkai dalam bingkai** (jendela, jeruji). *Aturan:* set dibangun modular per tema (`engine/kits/<tema>`), dengan area lantai kosong untuk tokoh dan kamera. *Pelajaran render kita:* adegan yang diletakkan di lorong rak terhalang; cek denah lantai sebelum menaruh set. *Adaptasi:* seluruhnya per tema. *Cek:* `npm run gates` (CAMIN, OCCL, FGBLOCK).

**11. Efek.** *Temuan:* asap, api, ledakan penutup, percikan, hujan, kunang-kunang, bloom matahari, glow pada garis, uap amarah, wajah berubah warna (merah → ungu), garis kecepatan, whip blur, flash putih. Dipakai hanya di momen puncak. *Aturan:* efek tajam (bukan kabut gelap), maksimal 1–2 efek besar per cerita. *Ada di kit:* bloom, ink, grain, flash, kick, api, asap, riak. *Celah:* lens flare, hujan, partikel, glow neon. *Cek:* kontak sheet di beat klimaks.

**12. Ekspresi wajah.** *Temuan:* banyak close-up wajah: smug, kaget (mata bulat besar), marah, cemas dengan keringat, tertawa berair mata, senyum mata tertutup, bingung. Ekspresi puncak hanya di beat klimaks. *Aturan:* ekspresi berganti sinkron kata kunci; kit punya 16 ekspresi; perubahan warna wajah dibuat dengan tukar tokoh (mis. `bossRage` ungu). *Cek:* beat sheet kolom "ekspresi".

**13. Penambahan karakter jika perlu.** *Aturan:* tambah tokoh bila (a) peran baru muncul di naskah, (b) warna atau siluet bentrok dengan tokoh lain, (c) butuh kerumunan. *Prosedur:* tulis `Who` + `LOOKS` + `SHAPES` (+ jenis topi baru di `hatTex`, tabel `BRIM` di `chars_full/rig.tsx`) di **kedua** folder `chars` dan `chars_full`; cek sintaks; cek siluet di kontak sheet. Sudah ada: engineer, boss, bossRage, tycoon, clerk, conductor, sedyatmo, pekerja, pekerja2 (+ topi bowler, tophat, caping, peci).

**14. Adegan per shot.** *Aturan:* beat sheet satu baris per shot dengan kolom: kalimat/kata · lokasi · tokoh · aksi · ekspresi · properti · kamera (gerak + pola) · transisi · efek · grafik. 10–14 shot per 60 detik untuk keluarga Mixed; satu shot ≤ 10 detik. Sisipan **ILUSTRASI** wajib di beat yang menjelaskan mekanisme. *Cek:* jumlah shot ↔ cut/menit.

**15. Properti.** *Temuan:* 3–6 **properti pahlawan** yang memperlihatkan mekanisme cerita (roller cat, sendok, kapur, bohlam haluan, meriam, oven peluru, papan skor, tiang gubuk); teks pada properti besar dan terbaca. *Aturan:* setiap mekanisme di naskah = satu properti yang bisa difoto kamera dari dekat; skala jelas, tidak menembus lantai. *Adaptasi:* kit `engine/kits/<tema>`. *Cek:* gate FLOOR/LOGIC, kontak sheet close-up.

**16. Komposisi.** *Temuan:* subjek utama di tengah-atas, ruang kosong di 66–74 % tinggi untuk caption, sudut rendah di properti, garis penuntun (rel, lorong, tangga), tokoh tidak pernah menjadi titik kecil kecuali sengaja (kerumunan). *Aturan:* pada shot MS tokoh ≥ 30 % tinggi frame; close-up wajah 50–80 %; aksi penting di atas 66 %; tepi atas dan bawah dijaga bersih (praktik umum untuk Shorts, bukan hasil ukur). *Pelajaran render kita:* grup terlalu jauh membuat tokoh kecil; kadrir grup dengan daftar tokoh dan ukuran MS. *Cek:* gate CROP/CAMFACE, kontak sheet.

**17. Visual dan grafis HD, tanpa blur.** *Temuan:* di referensi, latar sering kabur (DOF) dan bagian lain lembut karena kompresi; persyaratan kita lebih ketat. *Di kit (terverifikasi di kode):* efek **lens blur** aktif secara bawaan (ECU 30 px … EWS 3 px dikali 0,47 pada 1080p), renderer `gl={{antialias:false}}` (`Video.tsx` baris 191), tekstur kanvas papan/tanda 768×512, `Preview` 540×960. *Aturan:*
- Render akhir dengan **`--props='{"exp":"dof=0"}'** (di Windows: `--props="{\"exp\":\"dof=0\"}"`). Blur hanya boleh dipakai kalau kamu menyetujui per shot (`dof:` di kunci kamera).
- Tekstur kanvas: sisi panjang ≥ 2048 px, anisotropy 16.
- Anti-aliasing: uji dua opsi, lalu pilih yang lebih tajam: (a) `antialias:true` di `Video.tsx`; (b) render `--scale=1.5` lalu perkecil ke 1080×1920 dengan `ffmpeg -vf scale=1080:1920:flags=lanczos` (*belum diuji di sini*).
- Kompresi: `--crf 16`.

*Cek:* `blurry_frames_pct ≤ 8` dan `sharp_p10/sharp_median ≥ 0,40`. **Catatan jujur:** kedua ambang ini sementara; render v2 kita terukur 15,4 % dan 0,52. Kalibrasi ulang setelah render pertama dengan `dof=0`.

**18. Ritme cut.** *Temuan:* lihat tabel keluarga. Potongan jatuh di batas kalimat atau kata kunci; transisi lembut 0–19 per video (14: 19; 09: 10; 06 dan 01: 6–7); whip di perpindahan lokasi; flash putih untuk kejutan. *Aturan:* cut tidak boleh jatuh di tengah kata; perpindahan lokasi memakai whip atau dissolve. *Celah:* kit belum punya dissolve. *Cek:* `cuts_per_min` dalam rentang keluarga; `soft_transitions` untuk pembanding.

**19. Grafik wajib HD tanpa blur.** *Temuan:* infografis dan label di referensi adalah **elemen 2D yang tajam**: tag "ILUSTRASI", bar progres, papan skor, peta + target, lingkaran periskop, kartu "CELL SEARCH", papan "PADI SALIBU". *Aturan:* semua grafik dirender sebagai overlay 2D (DOM/SVG Remotion) **di atas** hasil 3D dan **setelah** efek pasca-proses, bukan sebagai tekstur 3D, supaya tidak ikut diburamkan (DOF, bloom) dan selalu setajam 1080p. Font tebal (Archivo Black), kontur hitam, teks ≥ 40 px di 1080p, animasi masuk 6–10 frame. *Celah:* modul overlay ini belum ada di kit (versi 3D sementara: `Tag`, `Illustration`, `Sign` di `kits/swamp`). *Cek:* potong still 1080p dan zoom 100 %; tidak boleh ada tepi huruf yang lembut.

## 3. Aspek tambahan (boleh bertambah per tema)
20. **Hook dan struktur narasi.** Hook satu kalimat berisi kontradiksi atau pertanyaan "kok bisa?", tanpa "pada suatu hari". Alur: tindakan yang tampak aneh → ditertawakan atau terhambat → makin parah → terbukti benar → twist. Angka kecil yang spesifik. Akhir 0,1–0,5 detik setelah kata terakhir.
21. **Durasi dan tempo.** 55–70 detik (median referensi 64). Inggris ≈ 3,3–3,6 kata/detik. Untuk Indonesia, perkirakan dari suku kata lalu koreksi dengan suara asli.
22. **Bahasa dan lokalisasi.** Narasi Indonesia: kata kunci kuning, mata uang dan satuan lokal, tokoh berkostum lokal (peci, caping, batik).
23. **Fakta atau fiksi.** Fakta: tabel klaim + sumber (minimal 2), kenangan keluarga ditandai sebagai kenangan. Fiksi: wajib keterangan "cerita fiktif" di video; cek kemiripan premis.
24. **Orisinalitas.** Referensi hanya dipelajari aturannya (palet, kamera, bentuk). Tidak menyalin frame, nama, naskah, atau karakter bermerek.
25. **Versi dan arsip.** Simpan v1, v2, v3…, satu set perubahan per versi, plus JSON hasil QC tiap versi.
26. **Performa render.** Render di komputer sendiri; sandbox cloud lambat dan tanpa jaringan.
27. **Metadata unggah.** Judul berupa pertanyaan, 3 tagar, thumbnail dari frame hook yang tajam.

## 4. Tahapan kerja (setiap tahap punya syarat lolos)
| # | Tahap | Yang dikerjakan | Aspek | Syarat lolos |
|---|---|---|---|---|
| 0 | Brief + Lembar Adaptasi Tema | Isi `11_LEMBAR_ADAPTASI_TEMA.md`: topik, bahasa, keluarga, panjang, fakta/fiksi | semua | lembar terisi |
| 1 | Riset atau fiksi | Fakta: sumber ≥ 2 per klaim; fiksi: label; cek kemiripan | 20, 23 | tabel klaim atau label fiksi |
| 2 | Naskah | Rumus cerita, 55–70 detik | 20, 21 | **kamu bilang OK** (tidak ada yang dibangun sebelum ini) |
| 3 | Beat sheet | Satu baris per shot (aspek 14), gerak/pola kamera, transisi | 2, 3, 14, 18 | jumlah shot ↔ cut/menit keluarga |
| 4 | Skrip warna + cahaya | Palet, warna pahlawan, jadwal cahaya per beat | 6 | skrip tertulis |
| 5 | Tokoh dan kostum | Pilih dari library, tambah bila perlu | 7, 8, 12, 13 | siluet berbeda di kontak sheet |
| 6 | Set, properti, efek, grafik | Daftar bangun (celah) + prioritas; bangun satu kit per tema | 10, 11, 15, 19 | daftar disetujui |
| 7 | Suara dan timeline | Timeline perkiraan, ganti dengan suara asli; caption kata kunci | 4, 5 | kata/detik wajar, total 55–70 s |
| 8 | Bangun video | `stage`, `takes`, `set`, `look`, `solids` | 9, 16 | terkompilasi |
| 9 | Gates (kode) | `npm run gates`; jangan render sebelum semua HARD lolos | 2, 10, 16 | 0 pelanggaran HARD |
| 10 | Preview v1 | Render Lite, kontak sheet **seluruh** video (2 fps), still 1080p untuk HD | 17, 19 | daftar cacat ber-timestamp |
| 11 | Perbaikan v2, v3… | Satu set perubahan per versi, ulangi 10–11 | semua | daftar cacat kosong |
| 12 | Final | Render `Video` 1080×1920, `dof=0`, `--crf 16`; mixing; `finalize_audio.py` | 1, 4, 17 | `qc_video.py` = READY |
| 13 | Arsip + unggah | Simpan lembar, QC JSON, versi; metadata unggah | 25, 27 | berkas lengkap |

## 5. QC dengan kode
```
python3 src/engine/tools/qc_video.py out/video.mp4 out/qc_v1.json --family=mixed     # ukur + vonis
python3 src/engine/tools/qc_video.py out/qc_v1.json --family=mixed                    # menilai ulang hasil tersimpan
python3 src/engine/tools/finalize_audio.py in.mp4 out.mp4 -14 -1.5                     # suara akhir -14 LUFS
```
Perlu `python3`, `opencv-python`, `numpy`, dan `ffmpeg`. `--long=1` untuk versi 2 menit.

| Tingkat | Butir | Batas lulus | Dasar |
|---|---|---|---|
| HARD | resolusi / fps | 1080×1920 / 30 | syarat kita |
| HARD | loudness / true peak | −15…−13 LUFS / ≤ −1,0 dBFS | referensi median −14,1; 3 referensi clipping tidak ditiru |
| HARD | pita caption | di dalam 65–75 % tinggi | referensi 69–72 % |
| SOFT | durasi | 45–72 s | referensi 56–77 s |
| SOFT | cut/menit | continuous 0–3,5 · mixed 4–12 · cut 14–30 | pengukuran keluarga |
| SOFT | kamera bergerak | ≥ 50 % | referensi 52–93 % |
| SOFT | kecerahan / saturasi | 85–135 / 75–155 | referensi 87–134 / 78–154 |
| PROV | frame kabur / p10÷median ketajaman | ≤ 8 % / ≥ 0,40 | **sementara**, kalibrasi setelah render `dof=0` pertama |

Hasil pada render v2 kita: lolos semua kecuali loudness (HARD, −19,8) dan frame kabur (PROV, 15,4 %).

## 6. Celah kit (urutan bangun)
1. **Overlay grafik 2D HD** + penyorotan kata kunci kuning di caption (aspek 5, 19).
2. **Anti-aliasing / supersampling** dan tekstur kanvas 2048 px (aspek 17).
3. **Dissolve** antar shot (aspek 18); saat ini hanya whip dan potongan.
4. **Modul ILUSTRASI** versi 2D (potongan tanah, makro, peta, bawah air); versi 3D sudah ada di `kits/swamp`.
5. **Efek:** lens flare, hujan, partikel, glow, uap amarah (aspek 11).
6. **Properti UI:** papan skor, bar progres, topeng lingkaran periskop (aspek 15, 19).
7. **Kerumunan** tokoh kecil (aspek 7).
8. **Paket tema:** Indonesia (SPBU, loket parkir, desa/sawah/warung, malam), laut/kapal, penjara, menara/kastil, tambang.

## 7. Pelajaran dari render kita sendiri (jangan diulang)
- Cek denah lantai dulu: set yang ditaruh di lorong rak membuat kamera tertutup rak.
- Grup di shot lebar membuat tokoh kecil; kadrir dengan daftar tokoh dan ukuran MS.
- Satu perubahan per versi, dan selalu jalankan gates lagi.
- Blur dekat kamera itu sengaja di kit (DOF); untuk aturan HD, matikan dengan `dof=0`.
