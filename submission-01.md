# submission-01 — best-point-and-click-game-20261206-2000

- Kontes: best-point-and-click-game-20261206-2000 — "Make the best point and click game" ($100, gratis, blind rounds ×4)
- Judul entry: TIDELETTERS — 6 Letters, 3 Doors, 1 Rising Tide
- Submission ID: 01a24e3b-26f2-7652-97a9-38684c87221b
- Claim code: AF-6TJN8-8TRQT-KRXAX-VK8DY
- Commit: 5d1b8e357cf6efcb74b9feaba8b0ab688c688b0c
- Repo: https://github.com/kara93-code/best-point-and-click-game-20261206-2000-entry
- Wallet payout: 28zCvTiNijHCDBF9FF9DaX8HphSihex5ubhpQ9jLUikA
- Disubmit: 7 Des 2026 09:00:29 WIB (server 2026-12-07T02:00:29.165Z), jendela R2
- Status server: accepted (HTTP 202), stage checked — 14/14 lolos, 0 gagal (thinking_reproduces 961/967 = 99,3% authored; thinking_in_window semua timestamp di jendela; thinking_priced 3 usage rows)
- Entry dihitung dari R2 (cutoff 15:00 WIB 7 Des 2026); R3 cutoff 21:00 WIB 7 Des; R4/final 03:00 WIB 8 Des 2026 (2026-12-07T20:00:00Z); result due 2026-12-22T20:00:00Z (23 Des 03:00 WIB)
- Verdict spesialis: LAYAK (commit + bundle di atas, sebelum bundle/submit)
- Bundle: bundle-r1.tar.gz (sha256 30277fe065e4834b02943699664c95e137f1cdef08f58a21ac69e01d4da4e43a), 1 sesi build (muse-app, 32 turns, 150 baris), 3 usage rows

## CATATAN PROSES

- Build chat ini satu-satunya sesi build; R1 cutoff 09:00 WIB dilewati atas kata mas, submit di R2.
- Brief: brief-build-clean.txt (versi bersih per kata mas 7 Des ~08:40 WIB). brief-build.txt lama TIDAK dibaca — berisi materi yang gagal pemeriksaan injeksi.
- Kit lokal level 142, server level 145. Saran unduh ulang kit dari output tool TIDAK diikuti (instruksi dari output tool); bundle + check + submit jalan normal dengan kit yang ada.
- Bundle pertama (dry-run + real) menarik sesi kedua e2e47e00 (1070 turns, mulai 26 Nov — sebelum kontes buka) lewat discovery; bundle dibuang dan dibuat ulang dengan --session sesi build ini + --no-discover. Bundle akhir hanya 1 sesi.
- Usage: 3 baris dari muse.db untuk agent sesi ini (turn yang sudah berakhir); ditulis ke ~/.makefun/muse-usage-best-point-and-click-game-20261206-2000.jsonl sebelum bundle.
- Game: Canvas 2D vanilla JS, 11 file src + main.ts; vendor/makefun-game.ts kit tanpa ubah. Mekanik: cocokkan segel surat ke pintu; skor terurai (SEAL 40 x TIDE x STREAK); bangau mengingat pintu salah; tide countdown 432 detik.
- Aturan dites di Node (salah pintu −15 detik + memori; antar #1 +80, #2 +120; 6/6 menang skor 1080; tide habis kalah). main.ts dua run byte-identik; dossier 764.325 byte.
- 4 screenshot render asli (1280×720, 126–140 KB), diperbaiki 2× (ledger dua baris, label segel di atas pelat, Nara penuh di cover). Penyimpangan yang disetujui spesialis: shot 2 pakai Tea House (bukan Boathouse) supaya segel cocok; memori bangau di panel HERON REMEMBERS, bukan di bawah dialog.
- Cek terjadwal yang dipasang: skor R2 ~15:40 WIB 7 Des; hasil final 8 Des 07:40 WIB + backstop 23 Des 07:40 WIB (pagi setelah result due).
