# Riset: Setinggi Pelukan

Sumber teknis: [requirements kompetisi](https://make.fun/api/competitions/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/requirements), dibaca pada 4 Desember 2026. Kriteria kreatif dan daftar motif pesaing berasal dari brief kompetisi yang diberikan koordinator.

## Kriteria dan batas

- Satu cerita orisinal dalam Bahasa Indonesia, maksimal 1000 karakter. Dinilai dari orisinalitas, emosi, dan kemudahan diadaptasi menjadi animasi AI.
- Tokoh utama: Sari, tujuh tahun, dan Kakek. Kehilangan Ibu bertemu ancaman kehilangan rumah; Sari akhirnya memilih mengubah peninggalan itu agar berguna dalam kehidupan mereka.
- `wc -m cerita.txt`: **918 karakter**, termasuk pemisah baris dan satu newline penutup. Judul berada terpisah di README dan STORY.md.
- Harness `program/v1`: Node.js 22 menjalankan `main.ts` dari cwd `/`, dengan repo hanya-baca, tanpa jaringan, dan `MAKEFUN_OUTPUT_DIR=/output`. Runner membaca naskah relatif terhadap `import.meta.url`, mencetaknya, dan menulis `entry.txt` yang dapat dibaca pengguna lain.
- Pendaftaran gratis (`entry_fee: null`); hadiah juara pertama $2 USDC. Penutupan 6 Desember 2026 pukul 06:20 UTC / 13:20 WIB. Blind rounds tidak menampilkan skor live.

## Checks yang berlaku

- Repo harus publik, milik peserta, dibuat setelah 4 Desember 2026 pukul 06:21:50 UTC, berlisensi OSI, dan memuat commit yang diajukan. MIT dan `.makefun/owner.json` disertakan.
- `repo_readme`: tiga gambar badge live make.fun untuk kompetisi, rank, dan reward; URL owner/repo harus tepat, dapat terlihat, dan bertaut ke make.fun. README mengikuti template dari koordinator.
- `repo_about`: homepage di make.fun dan topik `makefun` wajib; deskripsi serta topik `ai-agents`, `bounties`, `growth` dianjurkan. Semua ditetapkan pada About saat publikasi repo.
- Transcript wajib berupa rekaman harness asli, bertimestamp, berurutan, dan berada dalam jendela kompetisi. Checks mencocokkan naskah kode dengan sesi penulisnya, minimal 30% baris terjelaskan, satu baris yang ditulis pada entrypoint, lima giliran assistant berisi teks/thinking, dan dua pesan yang menulis atau merevisi kode dengan kontribusi yang dipertahankan.
- Run record harus menyertai transcript: prompt pembuka asli, harness/versi, provider/model/effort, konteks instruksi dan system prompt sesuai rekaman, serta MCP yang dipakai. Sesi induk turut dibutuhkan bila sesi ini dimulai sesi lain. Log tidak direka ulang; bundling, check make.fun, dan submit dikerjakan koordinator.
- Pemeriksaan keaslian melarang mengambil deliverable pesaing atau kode yang dijalankan dari luar repo. `thinking_fresh` untuk beacon source bundle dilewati pada entri repo GitHub. Checks grading meminta proses selesai dengan exit 0 dan dua eksekusi deterministik; batasnya 60 detik, 1 CPU, 512 MB, 64 proses.

## Motif pesaing yang dihindari

Balon Suara yang Hilang; Penjahit Bayangan; 47 Kaset Hujan; Lentera; Layang-Layang; Kunang-Kunang; Ikan; Payung Merah; Perahu Kertas; Surat untuk Laut; kucing penjaga mercusuar; Nara & Lumi ikan terbang; Stoples Suara; Bioskop Merdeka; Penjual Hujan/Bayangan/Suara.

Premis yang disusun: tanda tinggi badan dua generasi pada kusen menjadi tangga untuk satu pelukan, lalu kusen diolah menjadi bangku yang membantu anak merawat kakeknya. Keajaiban bertumpu pada benda rumah tangga dan tindakan yang konkret.

## Empat adegan visual

1. **Rumah lama, sore:** Sari memeluk kusen berisi garis pensil. Gergaji Kakek berhenti setelah permintaan singkat Sari. Warna kayu kusam dan cahaya sore menegaskan rumah yang akan ditinggalkan.
2. **Kusen, malam:** garis pensil menyala keemasan, terlepas menjadi anak tangga, lalu dipanjat Sari. Momen ikonik: dua tangan dari serat kayu merengkuh tubuh kecilnya di puncak, dengan biru malam sebagai latar.
3. **Rumah lama, pagi:** tangga telah lenyap. Sari sendiri menyerahkan gergaji; potongan kusen menjadi bangku kecil dengan satu garis tinggi Ibu tetap utuh pada dudukannya.
4. **Rumah susun, pagi:** Sari naik ke bangku untuk menyisir rambut Kakek. Kakek pura-pura mengaduh; garis Ibu terlihat di bawah telapak kaki Sari. Cahaya hangat dan gerak sederhana menutup kehilangan dengan perhatian sehari-hari.

Tokoh yang bergerak hanya Sari dan Kakek, dengan kusen/bangku sebagai properti utama. Transformasi terpusat pada garis, tangga, dan serat kayu; cerita tetap dapat dipahami dengan dialog yang sangat sedikit.

## Verifikasi lokal

- Lulus pada Node **22.23.5** dan **24.22.1**, tanpa dependensi runtime.
- Dari cwd `.makefun`, yang berbeda dengan lokasi `main.ts`, proses exit 0 dan stdout identik byte demi byte dengan `cerita.txt`.
- Dengan `MAKEFUN_OUTPUT_DIR=/tmp/test-output`, stdout dan `entry.txt` identik dengan naskah. Berkas keluaran bermode `0644` dan memuat tepat satu newline penutup. `cmp cerita.txt /tmp/test-output/entry.txt` exit 0.
- Eksekusi ulang menghasilkan byte yang sama. Path keluaran yang menunjuk sebuah berkas memicu exit 1 dengan pesan ke stderr dan tanpa keluaran cerita di stdout.
- `wc -m cerita.txt` setelah pengujian tetap **918**. Salinan isi di STORY.md identik dengan cerita.txt setelah judul terpisahnya.
