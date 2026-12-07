# submission-03 — best-point-and-click-game-20261206-2000 (R3, FINAL SUBMIT)

- Kontes: best-point-and-click-game-20261206-2000 — "Make the best point and click game" ($100, gratis, blind rounds ×4)
- Judul entry: TIDELETTERS — 6 Letters, 3 Doors, 1 Rising Tide
- Submit #3 dari 3 (TERAKHIR — R4 tanpa cadangan submit)
- Kandidat commit: 77019a06c0fbc75682c0582f213ce501d01b0e69 (sudah push)
- Repo: https://github.com/kara93-code/best-point-and-click-game-20261206-2000-entry
- Wallet payout: 28zCvTiNijHCDBF9FF9DaX8HphSihex5ubhpQ9jLUikA
- Submission ID: 01a2509f-4439-75dd-9ee0-45762b0bddcc
- Claim code: AF-VXRF9-M4ENW-4YP9H-20QA6
- Status server (cek ulang 20:14 WIB): checked, outcome belum diputuskan — R3 lolos semua validity check, grading fase dev sedang berjalan
- Rencana submit: sebelum cutoff R3 7 Des 2026 21:00 WIB, setelah verdict Layak spesialis
- R1: entry 01a24e3b, commit 5d1b8e3, diterima 09:00:29 WIB (dihitung dari R2, tanpa skor R1)
- R2: entry 01a24e46, commit 6ac9a8b, diterima 09:12:53 WIB; skor live 49,17% (491705), rank #2.398/11.179 (judged 18:11 WIB)
- Bundle: bundle-r3.tar.gz (sha256 fce974b4dd300d953e257f2753e548035f448f466330078146179105ff7bd603), 1 sesi build (muse-app, chat yang sama), 8 usage rows
- Kit check: 14/14 lolos, 0 gagal (thinking_reproduces 1036/1046 = 99,0%; in-window 261 timestamp; turns 86; priced 8 records)

## CATATAN PROSES

- Diagnosis R3 (ATURAN R3 PERBAIKI R2): R2 tidak gagal (tidak ada regresi; dialog aturan + ring emas terverifikasi visual), jadi R3 lanjut ke bagian terlemah BERIKUTNYA — langkah 3 funnel "lihat akibat": antar BENAR sangat terlihat (banner +120 + pintu terbuka), antar SALAH hampir tidak terlihat (hanya catatan kecil di HERON REMEMBERS). FULL bukan masalah (4 shot R2 sudah penuh).
- Perbaikan (tanpa sistem baru): (1) banner pintu salah — posisi dan ukuran SAMA dengan banner delivery, warna merah kontras, teks "WRONG DOOR — TIDE −15s · STREAK RESET TO ×1.0" (banner.set di cabang salah deliverToDoor, tone 'wrong', 4 detik). (2) streak di HUD atas — "STREAK ×n.n" di samping SCORE · SEALS (×1.0 shot 1–3, ×1.5 shot 4).
- Tangkap saat QC: HUD pertama tabrakan — teks SCORE · SEALS · STREAK yang memanjang menimpa label "TIDE 07:12 LEFT". Diperbaiki dengan mengecilkan gauge tide 280→150 px dan membuang kata "LEFT" (countdown + bar sudah menyatakan sisa waktu); keempat shot render ulang, HUD kini bersih di semua frame. Pelajaran: elemen HUD baru harus dicek tabrakannya di frame terpadat (skor 3 digit), bukan hanya di shot 1.
- Re-staging shot 3 saja: banner WRONG DOOR merah di atas, dialog bangau memberi petunjuk, panel HERON REMEMBERS mencatat pintu salah, tide 04:48 (oranye). Shot 1, 2, 4 komposisi tetap (hanya HUD streak yang berubah).
- Verifikasi: 4 screenshot 1280×720 (130–149 KB, ≤256 KiB) dibaca visual — banner merah terbaca di shot 3; streak ×1.0/×1.5 di HUD tiap shot; dialog aturan shot 1 + ring emas tetap seperti R2. Sim Node ditulis ulang (file /tmp hilang pasca-restart) dengan asersi baru untuk banner salah — semua lolos, angka sama seperti R1/R2 (+80/+120, salah −15 + streak putus, 6/6 menang 1080, tide habis kalah). main.ts dua run byte-identik.
- Bundle R3 dibuat lokal untuk kit check (belum submit); submit menunggu verdict Layak yang menyebut commit + bundle ini.
- Cek terjadwal yang sudah terpasang sejak R1: hasil final 8 Des 07:40 WIB, backstop 23 Des 07:40 WIB (laporan ke Koordinator Triase). Cek skor R2 15:40 WIB sudah berjalan (skor di atas).
