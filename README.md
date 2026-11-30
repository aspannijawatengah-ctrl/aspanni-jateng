# Website ASPANNI DPW Jawa Tengah

Aplikasi web untuk **Asosiasi Panti Asuhan Anak Indonesia (ASPANNI) Dewan Pengurus Wilayah Jawa Tengah**. Ada halaman publik (kabar, agenda, program, kontak pengurus, sebaran anggota) dan panel pengurus berkunci PIN untuk mengelola panti anggota, program kerja, iuran, kas, KTA, dan surat.

Semuanya murni HTML, CSS, dan JavaScript. Tidak perlu server, database, atau langganan. Data tersimpan di browser perangkat yang dipakai.

Diadaptasi dari template *Website RT/RW* karya Maliki Saputra (lihat Kredit & Lisensi).

## Fitur

- **Halaman publik**: hero dengan hitung mundur agenda terdekat, papan pengumuman, agenda, **program kami**, statistik jaringan (panti, anak asuh, kab/kota), **sebaran anggota per kab/kota**, kontak pengurus dengan tombol WhatsApp, ajakan "Daftarkan panti Anda".
- **Panel pengurus** dikunci PIN lokal (contoh: **1234**).
- **Ringkas**: jumlah panti aktif, anak asuh (L/P) dan pengasuh, persentase iuran bulan ini, saldo kas, grafik kas 6 bulan, panti yang perlu diingatkan, program berjalan, agenda.
- **Data anggota (panti asuhan)**: nama panti/LKSA, no. anggota, yayasan, pengelola, kab/kota (35 kab/kota Jateng), alamat, izin operasional, akreditasi, jenis layanan, jumlah anak L/P, pengasuh, status aktif/nonaktif. Cari, saring per kab/kota, dan **rekap per kab/kota**.
- **Program kerja**: bidang, status (rencana/berjalan/selesai), periode, anggaran, penanggung jawab, sasaran, panti yang terlibat. Realisasi dihitung otomatis dari pengeluaran kas yang ditautkan ke program. Bisa tampil di halaman publik & dibagikan ke WA.
- **Iuran anggota per panti**: tandai lunas sekali ketuk (otomatis masuk kas), tunggakan, rekap 6 bulan, pengingat WhatsApp ke pengelola, salin daftar belum bayar.
- **Kas organisasi**: pemasukan (iuran, donasi, hibah/CSR, bantuan pemerintah) & pengeluaran per kategori, bisa ditautkan ke program.
- **KTA & surat**: Kartu Tanda Anggota (2 sisi ukuran kartu, siap cetak), Surat Keterangan Anggota, dan Surat Rekomendasi dengan kop organisasi dan nomor otomatis (`001/SKA/ASPANNI-JTG/XI/2026`).
- **Ekspor/impor**: CSV anggota, program, kas, iuran; cadangan & pulihkan JSON.
- **Tampilan**: warna biru tua & emas sesuai logo, mode terang/gelap, bisa diatur dari Pengaturan. PWA & responsif (sidebar di laptop, nav bawah di HP).

## Logo

Logo ASPANNI DPW Jateng ada di **`img/logo.jpg`** (persegi). Ganti dengan menimpa berkas itu. Logo dipakai di header, kop surat, dan KTA. Kalau berkas tidak ada, aplikasi memakai ikon bawaan.

## Cara menjalankan

1. Klik ganda `index.html`. Halaman publik langsung tampil dengan **data contoh fiktif**.
2. Klik **Pengurus** di kanan atas, masukkan PIN **1234**. (Atau buka `index.html?demo` untuk mode demo yang tidak mengubah data.)
3. Untuk dipakai sungguhan: unggah semua berkas ke hosting statis HTTPS (GitHub Pages, Netlify, Vercel, Cloudflare Pages), lalu di **Pengaturan**: isi identitas organisasi & pengurus, ganti PIN, klik **Kosongkan semua data**, lalu isi data anggota (atau impor CSV).
4. Rutin klik **Unduh cadangan JSON**. Data hanya ada di perangkat itu.

> Catatan: halaman publik menampilkan data dari perangkat yang membukanya. Untuk menyebarkan kabar ke anggota, pakai tombol **Bagikan ke WA**. PIN hanya kunci tampilan di perangkat itu, bukan pengamanan server.

## Ubah brand & warna

- **Nama RT di judul & kop surat**: ubah `nama` di `tema.js`, atau lewat Pengaturan › Tampilan.
- **Warna, huruf, sudut**: ubah `tema.css`. Seluruh warna lain diturunkan otomatis dari `--tema-utama` dan `--tema-aksen`.
- **Warna per bagian**: `--tema-latar`, `--tema-panel`, `--tema-nav`, `--tema-teks`.
- **Kontras**: teks di atas warna utama dihitung otomatis hitam atau putih. Tetap pilih warna utama yang cukup gelap (misal hijau tua, biru tua, ungu) supaya tombol enak dibaca. Warna terlalu terang seperti kuning muda akan membuat teks berubah hitam.
- Pengguna juga bisa mengatur tampilan langsung dari **Pengaturan › Tampilan** tanpa menyentuh kode.

## Ubah pakai Claude

Paket ini sudah membawa skill `ubah-website-rt` supaya Claude paham struktur aplikasinya.

- **Claude Code / Claude Desktop**: buka folder paket ini. Skill di `.claude/skills/` terbaca otomatis. Coba minta: "tambah kolom golongan darah di data warga" atau "ganti warna jadi hijau tosca".
- **claude.ai**: unduh ZIP skill (tombol **Unduh Skill** di malikisaputra.biz.id/kode), lalu di claude.ai buka **Customize › Skills › tombol "+" › Create skill › Upload a skill** dan pilih ZIP tersebut (folder skill sebagai akar ZIP). Syarat: **Code execution and file creation** aktif di **Settings › Capabilities** (paket Free/Pro/Max); di Team/Enterprise diatur Owner. Sumber: support.claude.com/en/articles/12512180 (dicek 6 Nov 2026).
- Agen lain (Cursor, Copilot, Codex) bisa membaca `AGENTS.md`.

## Mau hasil lebih maksimal?

Pasang dua skill desain ini di Claude agar perubahan tampilan tetap rapi:

- **impeccable**: https://github.com/pbakaus/impeccable (Apache-2.0, dicek 6 Nov 2026)
- **ui-ux-pro-max**: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (MIT menurut GitHub API, dicek 6 Nov 2026)

Lalu minta Claude mengikuti `DESIGN.md` saat mengubah tampilan.

## Lisensi

Lisensi Nonkomersial Maliki Studio (lihat `LICENSE`): gratis dipakai untuk usaha/organisasi sendiri dan boleh diubah, **wajib mencantumkan kreator** (Template oleh Maliki Saputra, @malikisaputra), dan **tidak boleh diperjualbelikan** tanpa izin. Mau menjual atau kerja sama? Diskusikan dulu dengan kreatornya.

---

Dibuat oleh **Maliki Studio** — malikisaputra.biz.id, follow TikTok/IG **@malikisaputra**

---

<!-- kredit-maliki -->
**Kredit:** Template oleh Maliki Saputra (@malikisaputra) — https://malikisaputra.biz.id. Kredit di footer & kepala berkas wajib dipertahankan (lihat LICENSE).

## Ganti logo & foto

Semua path gambar ada di **satu tempat**: objek `window.GAMBAR` di bagian atas `data.js`. Cara termudah: timpa berkas di folder `img/` dengan nama yang sama.

| Berkas | Tampil di | Ukuran disarankan |
|---|---|---|
| `img/logo.jpg` | header, kop surat & KTA | persegi (JPG/PNG/SVG) |
| `img/hero-lingkungan.svg` | foto besar di beranda (aktifkan: isi `hero: 'img/hero-lingkungan.jpg'`) | 1600×1000 |
| `img/pengurus-1..4.svg` | foto di Kontak pengurus (urut sesuai daftar pengurus) | 400×400 (1:1) |
| `img/galeri-1..4.svg` | Galeri kegiatan di beranda (`ket` = keterangan foto) | 800×600 (4:3) |

- Pakai JPG/PNG? Ubah ekstensinya di `window.GAMBAR` (mis. `'img/logo.png'`). Tambah foto galeri = tambah baris `{ src, ket }`.
- Kosongkan path (`''`) untuk menyembunyikan. Bila gambar gagal dimuat, otomatis kembali ke ikon rumah atau inisial nama.
- Setelah mengganti berkas di situs online, naikkan `CACHE` di `sw.js` (mis. `website-rt-v3`) agar HP warga memuat gambar baru.
- Placeholder bawaan hanya bingkai berlabel, bukan foto orang asli.

<!-- panduan-ai-maliki -->
## Ubah sendiri sesuai kebutuhanmu pakai AI

Kamu tidak perlu jago coding. Template ini sudah disiapkan supaya mudah diubah AI: ada **AGENTS.md** (aturan proyek untuk AI), **DESIGN.md** (gaya desain), dan skill Claude di folder `.claude/skills/`. Pilih salah satu cara di bawah.

### Cara 1: ChatGPT, Claude, atau Gemini di browser (paling gampang, gratis)
1. Unduh ZIP template ini, lalu ekstrak.
2. Buka chatgpt.com, claude.ai, atau gemini.google.com.
3. Unggah berkas yang mau diubah (biasanya `index.html`, `style.css`, `app.js`, atau berkas data). Unggah juga `AGENTS.md` dan `DESIGN.md` (kalau ada) biar AI paham aturannya. ChatGPT juga bisa menerima ZIP utuh.
4. Tulis permintaanmu (contoh di bawah), lalu minta: "Kirim ulang berkas yang diubah secara utuh."
5. Ganti berkas lama dengan hasil dari AI, lalu buka `index.html` di browser untuk cek.

### Cara 2: Claude Code (paling rapi untuk perubahan besar)
1. Pasang Claude Code (lihat claude.com/claude-code), atau pakai aplikasi Claude Desktop tab Code.
2. Buka folder template ini, lalu jalankan `claude` di terminal folder itu.
3. Tulis permintaanmu. Kalau ada folder `.claude/skills/ubah-…`, Claude Code otomatis memakainya, jadi hasilnya tetap mengikuti desain aslinya.

### Cara 3: Codex (OpenAI)
1. Pasang Codex CLI atau pakai Codex di aplikasi ChatGPT.
2. Buka folder template, jalankan `codex`. Codex otomatis membaca `AGENTS.md`.
3. Tulis permintaanmu, cek perubahannya, lalu setujui.

### Cara 4: Google Antigravity atau Gemini CLI (gratis)
1. Antigravity: buka aplikasinya, pilih **Open Folder** ke folder template ini, lalu tulis permintaan di panel agen.
2. Gemini CLI: jalankan `gemini` di folder template.
3. Di awal, tulis: "Baca AGENTS.md dan DESIGN.md dulu sebelum mengubah apa pun."

### Contoh permintaan yang bisa langsung kamu pakai
- "Ganti nama, logo teks, dan warna utama jadi hijau tua sesuai usahaku: [nama usaha]."
- "Tambahkan kolom [nama kolom] di formulir dan tampilkan di daftar."
- "Ubah semua data contoh jadi data usahaku: [tempel datanya]."
- "Tambahkan halaman/menu baru untuk [kebutuhan], gaya desainnya sama dengan yang sudah ada."
- "Jelaskan dulu cara kerja aplikasi ini dengan bahasa sederhana, baru ubah [bagian]."

### Tips biar hasilnya bagus
- Satu permintaan = satu perubahan. Cek dulu hasilnya, baru minta yang berikutnya.
- Simpan salinan folder asli sebelum mengubah, jadi bisa balik kalau ada yang rusak.
- Kalau ada error, salin pesan errornya (klik kanan > Inspect > Console) lalu tempel ke AI.
- Data aplikasi tersimpan di browser (localStorage). Backup dulu sebelum ganti versi.
- Jangan hapus kredit "Template oleh @malikisaputra", dan template ini **tidak boleh diperjualbelikan** tanpa izin. Mau menjual atau kerja sama? Diskusikan dulu dengan kreatornya (@malikisaputra).

Masih bingung? Komen di TikTok/IG **@malikisaputra**, nanti aku bantu.
