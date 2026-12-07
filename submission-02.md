# submission-02 — best-point-and-click-game-20261206-2000 (R2)

- Kontes: best-point-and-click-game-20261206-2000 — "Make the best point and click game" ($100, gratis, blind rounds ×4)
- Judul entry: TIDELETTERS — 6 Letters, 3 Doors, 1 Rising Tide
- Submit #2 dari 3 (R3 nanti submit #3 terakhir; R4 tanpa cadangan submit)
- Kandidat commit: 6ac9a8b55d899d34bc7f2f7a8f7ce0ea551f4c46 (sudah push)
- Repo: https://github.com/kara93-code/best-point-and-click-game-20261206-2000-entry
- Wallet payout: 28zCvTiNijHCDBF9FF9DaX8HphSihex5ubhpQ9jLUikA
- Submission ID: 01a24e46-81d3-75b1-88a2-ddb1452d3edf
- Claim code: AF-WKWZY-HDN4J-ZWZ0B-FH0BD
- Rencana submit: sebelum cutoff R2 7 Des 2026 15:00 WIB, setelah verdict Layak spesialis
- R1: entry 01a24e3b, commit 5d1b8e3, diterima 09:00:29 WIB, dihitung dari R2
- Bundle: bundle-r2.tar.gz (sha256 d45a40d2ffc69cdb118319672811276b3aa44e5ca078494a340fa41a9307d373), 1 sesi build (muse-app, chat yang sama), 5 usage rows
- Kit check: 14/14 lolos, 0 gagal (thinking_reproduces 999/1007 = 99,2%; in-window 182 timestamp; turns 63; priced 5 records)

## CATATAN PROSES

- Diagnosis R2 dari MAIN DINGIN + cek FULL (tanpa skor R1): funnel langkah 1 tersandung — aturan inti "cocokkan segel ke pintunya" tidak pernah dinyatakan dengan kata-kata; dialog bangau shot 1 hanya flavor. Langkah 2–6 lancar; FULL bukan masalah (4 shot sudah penuh).
- Perbaikan (tanpa sistem baru): (1) dialog bangau shot 1 jadi "Match the wax seal to its door, Nara — the tide waits for no letter." (2) sorot emas: segel surat yang dibawa di inventory + pelat segel pintu yang cocok sama-sama ber-ring emas statis, terlihat di semua shot.
- Tangkap saat QC: sapaan awal ternyata literal di state.js baris 22, bukan konstanta HERON_GREETING — shot 1 pertama masih menampilkan teks lama. Diperbaiki (state.js impor HERON_GREETING), render ulang, shot 1 kini menampilkan aturan. Pelajaran: satu string yang hidup di dua tempat akan lolos dari edit pertama.
- Verifikasi: 4 screenshot 1280×720 (126–141 KB, ≤256 KiB) dibaca visual — dialog aturan di shot 1 satu baris penuh; ring emas di pintu yang benar tiap shot (Boathouse #1, Tea House #2, Lantern Loft #3) + ring di segel inventory; staging shot 2–4 tidak diubah (ukuran file 2–4 identik dengan R1). Sim Node sama seperti R1 (antar benar +80/+120, salah −15 detik + streak putus, 6/6 menang 1080, tide habis kalah). main.ts dua run byte-identik.
- Bundle R2 dibuat lokal untuk kit check (belum submit); submit menunggu verdict Layak yang menyebut commit + bundle ini.
- Cek terjadwal yang sudah terpasang sejak R1: skor R2 7 Des 15:40 WIB, hasil final 8 Des 07:40 WIB, backstop 23 Des 07:40 WIB (laporan ke Koordinator Triase).
