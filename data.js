/* kredit-maliki: Template oleh Maliki Saputra (@malikisaputra) — https://malikisaputra.biz.id. Lisensi Nonkomersial Maliki Studio: wajib kredit, dilarang dijual (lihat LICENSE). */
/* GAMBAR — SATU tempat untuk semua logo & foto. Ganti = timpa berkas di img/ (nama sama) atau ubah path di sini.
   Kosongkan ('') untuk menyembunyikan. Bila gagal dimuat, otomatis kembali ke ikon/inisial. */
window.GAMBAR = {
  logo: 'img/logo.png',                 // logo ASPANNI DPW Jateng: simpan berkasnya sebagai img/logo.png. Header + kop surat + KTA (persegi, mis. 256×256)
  hero: '',                             // foto kegiatan di beranda (1600×1000). Kosong = ilustrasi bawaan
  pengurus: ['img/pengurus-1.svg', 'img/pengurus-2.svg', 'img/pengurus-3.svg', 'img/pengurus-4.svg'], // urut sesuai daftar pengurus (1:1, 400×400)
  galeri: [                             // galeri kegiatan (4:3, 800×600)
    { src: 'img/galeri-1.svg', ket: 'Santunan anak panti' },
    { src: 'img/galeri-2.svg', ket: 'Pelatihan pengasuh' },
    { src: 'img/galeri-3.svg', ket: 'Rapat koordinasi wilayah' },
    { src: 'img/galeri-4.svg', ket: 'Cek kesehatan anak asuh' }
  ]
};

/* 35 kabupaten/kota di Jawa Tengah (untuk pilihan wilayah anggota). */
window.WILAYAH = ['Kab. Banjarnegara', 'Kab. Banyumas', 'Kab. Batang', 'Kab. Blora', 'Kab. Boyolali', 'Kab. Brebes', 'Kab. Cilacap', 'Kab. Demak', 'Kab. Grobogan', 'Kab. Jepara', 'Kab. Karanganyar', 'Kab. Kebumen', 'Kab. Kendal', 'Kab. Klaten', 'Kab. Kudus', 'Kab. Magelang', 'Kab. Pati', 'Kab. Pekalongan', 'Kab. Pemalang', 'Kab. Purbalingga', 'Kab. Purworejo', 'Kab. Rembang', 'Kab. Semarang', 'Kab. Sragen', 'Kab. Sukoharjo', 'Kab. Tegal', 'Kab. Temanggung', 'Kab. Wonogiri', 'Kab. Wonosobo', 'Kota Magelang', 'Kota Pekalongan', 'Kota Salatiga', 'Kota Semarang', 'Kota Surakarta', 'Kota Tegal'];

/* Data contoh ASPANNI Jawa Tengah.
   Semua nama panti, pengelola, nomor izin, dan nomor HP di sini FIKTIF. Dibuat relatif ke bulan berjalan
   supaya iuran & kas selalu terlihat "hidup" saat dicoba. */
window.buatDataContoh = function () {
  var kini = new Date();
  function bk(offset) { var d = new Date(kini.getFullYear(), kini.getMonth() + offset, 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
  function tgl(offsetBulan, hari) { var d = new Date(kini.getFullYear(), kini.getMonth() + offsetBulan, hari); if (d > kini) d = new Date(kini); return d.toISOString().slice(0, 10); }
  function depan(hari) { var d = new Date(kini); d.setDate(d.getDate() + hari); return d.toISOString().slice(0, 10); }

  // [nama panti, yayasan, pengelola, jk pengelola, kab/kota, alamat, anak L, anak P, pengasuh, layanan, status]
  var panti = [
    ['Panti Asuhan Kasih Bunda', 'Yayasan Kasih Bunda Sejahtera', 'Siti Rahmawati', 'P', 'Kota Semarang', 'Jl. Melati No. 12, Tembalang', 18, 22, 6, 'Dalam panti', 'aktif'],
    ['Panti Asuhan Nurul Iman', 'Yayasan Nurul Iman', 'H. Ahmad Fauzi', 'L', 'Kota Semarang', 'Jl. Kenanga Raya No. 4, Banyumanik', 25, 14, 5, 'Dalam & luar panti', 'aktif'],
    ['PA Tunas Harapan', 'Yayasan Tunas Harapan Bangsa', 'Bambang Sugiarto', 'L', 'Kab. Semarang', 'Jl. Diponegoro No. 88, Ungaran', 12, 10, 4, 'Dalam panti', 'aktif'],
    ['Panti Asuhan Darul Falah', 'Yayasan Darul Falah', 'Ust. Mahfud Hidayat', 'L', 'Kab. Demak', 'Ds. Karangsari RT 02/03, Karangtengah', 30, 0, 5, 'Dalam panti', 'aktif'],
    ['PA Putri Aisyah', 'Yayasan Aisyah Mulia', 'Hj. Nur Khasanah', 'P', 'Kab. Kudus', 'Jl. Sunan Muria No. 21, Jati', 0, 28, 5, 'Dalam panti', 'aktif'],
    ['Panti Asuhan Bina Insani', 'Yayasan Bina Insani', 'Dwi Kurniasih', 'P', 'Kota Surakarta', 'Jl. Slamet Riyadi Gg. 7, Laweyan', 15, 17, 6, 'Dalam & luar panti', 'aktif'],
    ['PA Cahaya Hati', 'Yayasan Cahaya Hati Nusantara', 'Yohanes Setiawan', 'L', 'Kota Salatiga', 'Jl. Kartini No. 3, Sidorejo', 9, 11, 3, 'Dalam panti', 'aktif'],
    ['Panti Asuhan Al-Ikhlas', 'Yayasan Al-Ikhlas', 'Sri Wahyuni', 'P', 'Kab. Banyumas', 'Jl. Gerilya No. 45, Purwokerto Selatan', 20, 16, 5, 'Dalam panti', 'aktif'],
    ['PA Mekar Sari', 'Yayasan Mekar Sari', 'Teguh Prasetyo', 'L', 'Kab. Cilacap', 'Jl. Gatot Subroto No. 9, Cilacap Tengah', 11, 9, 3, 'Luar panti', 'aktif'],
    ['Panti Asuhan Pelita Bangsa', 'Yayasan Pelita Bangsa', 'Eko Wibowo', 'L', 'Kab. Klaten', 'Ds. Jonggrangan, Klaten Utara', 14, 12, 4, 'Dalam panti', 'aktif'],
    ['PA Baitul Yatim', 'Yayasan Baitul Yatim', 'KH. Masruri', 'L', 'Kab. Pati', 'Jl. Pemuda No. 17, Pati Kota', 26, 18, 6, 'Dalam panti', 'aktif'],
    ['Panti Asuhan Harapan Kita', 'Yayasan Harapan Kita', 'Lestari Handayani', 'P', 'Kota Tegal', 'Jl. Kapten Sudibyo No. 30, Tegal Barat', 10, 13, 4, 'Dalam panti', 'aktif'],
    ['PA Siti Hajar', 'Yayasan Siti Hajar', 'Hj. Umi Kulsum', 'P', 'Kab. Brebes', 'Ds. Pebatan, Wanasari', 0, 21, 4, 'Dalam panti', 'aktif'],
    ['Panti Asuhan Budi Luhur', 'Yayasan Budi Luhur', 'Agus Riyanto', 'L', 'Kab. Magelang', 'Jl. Raya Mertoyudan No. 5', 13, 11, 4, 'Dalam & luar panti', 'aktif'],
    ['PA Mutiara Hati', 'Yayasan Mutiara Hati', 'Rina Susanti', 'P', 'Kota Pekalongan', 'Jl. Hayam Wuruk No. 14, Pekalongan Timur', 8, 12, 3, 'Dalam panti', 'aktif'],
    ['Panti Asuhan Sabilul Huda', 'Yayasan Sabilul Huda', 'Mukhlisin', 'L', 'Kab. Jepara', 'Ds. Bandengan, Jepara', 17, 9, 4, 'Dalam panti', 'aktif'],
    ['PA Kasih Sayang Ibu', 'Yayasan Kasih Sayang Ibu', 'Endang Purwanti', 'P', 'Kab. Wonogiri', 'Jl. Ahmad Yani No. 60, Wonogiri', 6, 8, 2, 'Luar panti', 'nonaktif'],
    ['Panti Asuhan Insan Mulia', 'Yayasan Insan Mulia', 'Fajar Nugroho', 'L', 'Kab. Kendal', 'Jl. Soekarno-Hatta No. 22, Kendal', 12, 12, 4, 'Dalam panti', 'aktif']
  ];

  var anggota = panti.map(function (p, i) {
    var th = 2015 + (i % 9);
    return {
      id: 'pa' + (i + 1), noAnggota: 'JTG-' + String(i + 1).padStart(4, '0'), nama: p[0], yayasan: p[1], pengelola: p[2], jk: p[3], kota: p[4], alamat: p[5],
      anakL: p[6], anakP: p[7], pengasuh: p[8], layanan: p[9], status: p[10],
      izin: '460/' + String(100 + i * 13) + '/DINSOS/' + th, akreditasi: ['A', 'B', 'B', 'C', 'Belum'][i % 5],
      wa: '6281300' + String(2100 + i * 11), email: '', dibuat: tgl(-8, 1)
    };
  });

  // Iuran 6 bulan terakhir. Beberapa panti sengaja menunggak supaya fitur pengingat terlihat.
  var iuran = {}, nominal = 50000;
  var penunggak = { pa4: 3, pa9: 2, pa12: 1, pa16: 4 };
  for (var o = -5; o <= 0; o++) {
    var b = bk(o); iuran[b] = {};
    anggota.forEach(function (x, i) {
      if (x.status !== 'aktif') return;
      var nunggak = penunggak[x.id] || 0;
      if (o > -nunggak) return;
      if (o === 0 && i % 3 === 0) return;
      iuran[b][x.id] = tgl(o, 2 + ((i * 3) % 20));
    });
  }

  var kas = [], n = 1;
  Object.keys(iuran).forEach(function (b) {
    Object.keys(iuran[b]).forEach(function (id) {
      var x = anggota.filter(function (k) { return k.id === id; })[0];
      kas.push({ id: 'ks' + (n++), tgl: iuran[b][id], jenis: 'masuk', kategori: 'Iuran anggota', ket: 'Iuran ' + b + ' — ' + x.nama, jumlah: nominal, ref: 'iuran:' + b + ':' + id });
    });
  });
  for (var m = -5; m <= 0; m++) {
    kas.push({ id: 'ks' + (n++), tgl: tgl(m, 5), jenis: 'keluar', kategori: 'Sekretariat', ket: 'Sewa & listrik sekretariat', jumlah: 250000 });
    kas.push({ id: 'ks' + (n++), tgl: tgl(m, 15), jenis: 'keluar', kategori: 'Rapat & koordinasi', ket: 'Konsumsi rapat pengurus wilayah', jumlah: 150000 + (m + 6) * 10000 });
  }
  kas.push({ id: 'ks' + (n++), tgl: tgl(-5, 1), jenis: 'masuk', kategori: 'Saldo awal', ket: 'Saldo kas periode sebelumnya', jumlah: 6500000 });
  kas.push({ id: 'ks' + (n++), tgl: tgl(-4, 10), jenis: 'masuk', kategori: 'Hibah / CSR', ket: 'CSR mitra untuk program beasiswa', jumlah: 7500000 });
  kas.push({ id: 'ks' + (n++), tgl: tgl(-3, 12), jenis: 'keluar', kategori: 'Program', ket: 'Pelatihan pengasuh angkatan 1', jumlah: 3200000, program: 'pr2' });
  kas.push({ id: 'ks' + (n++), tgl: tgl(-2, 6), jenis: 'masuk', kategori: 'Donasi', ket: 'Donasi masyarakat untuk santunan', jumlah: 4250000 });
  kas.push({ id: 'ks' + (n++), tgl: tgl(-2, 20), jenis: 'keluar', kategori: 'Bantuan panti', ket: 'Santunan sembako 6 panti anggota', jumlah: 3600000, program: 'pr3' });
  kas.push({ id: 'ks' + (n++), tgl: tgl(-1, 8), jenis: 'keluar', kategori: 'Program', ket: 'Beasiswa anak asuh tahap 1 (15 anak)', jumlah: 4500000, program: 'pr1' });

  var program = [
    { id: 'pr1', nama: 'Beasiswa pendidikan anak asuh', bidang: 'Pendidikan', status: 'berjalan', mulai: tgl(-4, 1), selesai: depan(120), anggaran: 15000000, pj: 'Bidang Pendidikan', sasaran: '50 anak SMP–SMA dari panti anggota', ket: 'Bantuan biaya sekolah per semester, dibayar langsung ke sekolah.', peserta: ['pa1', 'pa2', 'pa4', 'pa8', 'pa11', 'pa14'], publik: true },
    { id: 'pr2', nama: 'Pelatihan pengasuh profesional', bidang: 'Peningkatan SDM', status: 'berjalan', mulai: tgl(-3, 12), selesai: depan(45), anggaran: 6000000, pj: 'Sekretaris', sasaran: '2 pengasuh per panti', ket: 'Pengasuhan berbasis hak anak, P3K, dan pencatatan administrasi LKSA.', peserta: ['pa1', 'pa3', 'pa6', 'pa7', 'pa10', 'pa13'], publik: true },
    { id: 'pr3', nama: 'Santunan & sembako bulanan', bidang: 'Sosial', status: 'berjalan', mulai: tgl(-5, 1), selesai: '', anggaran: 12000000, pj: 'Bendahara', sasaran: 'Panti anggota dengan kebutuhan mendesak', ket: 'Disalurkan bergiliran tiap bulan.', peserta: ['pa4', 'pa5', 'pa9', 'pa12', 'pa13', 'pa16'], publik: true },
    { id: 'pr4', nama: 'Pendampingan akreditasi LKSA', bidang: 'Kelembagaan', status: 'rencana', mulai: depan(30), selesai: depan(180), anggaran: 4000000, pj: 'Ketua', sasaran: 'Panti yang belum terakreditasi', ket: 'Klinik dokumen dan simulasi visitasi bersama Dinas Sosial.', peserta: ['pa5', 'pa10', 'pa15'], publik: true },
    { id: 'pr5', nama: 'Cek kesehatan & gizi anak', bidang: 'Kesehatan', status: 'selesai', mulai: tgl(-6, 5), selesai: tgl(-5, 20), anggaran: 3000000, pj: 'Bidang Program', sasaran: 'Seluruh anak asuh se-Kota Semarang', ket: 'Bekerja sama dengan puskesmas setempat.', peserta: ['pa1', 'pa2'], publik: true }
  ];

  var info = [
    { id: 'in1', jenis: 'pengumuman', judul: 'Pendaftaran beasiswa anak asuh dibuka', isi: 'Pengelola panti anggota dapat mengusulkan maksimal 3 anak (SMP–SMA). Kirim berkas ke Sekretariat paling lambat akhir bulan.', tgl: tgl(0, 1), sematkan: true },
    { id: 'in2', jenis: 'agenda', judul: 'Rapat koordinasi pengurus wilayah', isi: 'Evaluasi program semester ini dan rencana kegiatan tahun depan. Perwakilan tiap kab/kota diharapkan hadir.', tgl: depan(5), jam: '09:00', tempat: 'Sekretariat ASPANNI Jateng, Semarang' },
    { id: 'in3', jenis: 'agenda', judul: 'Pelatihan pengasuh angkatan 2', isi: 'Materi: pengasuhan berbasis hak anak dan pertolongan pertama. Setiap panti mengirim 2 pengasuh.', tgl: depan(12), jam: '08:00', tempat: 'Aula Panti Asuhan Bina Insani, Surakarta' },
    { id: 'in4', jenis: 'pengumuman', judul: 'Pembaruan data anggota', isi: 'Mohon setiap panti memperbarui jumlah anak asuh, pengasuh, dan nomor izin operasional terbaru melalui pengurus kab/kota.', tgl: tgl(-1, 20) },
    { id: 'in5', jenis: 'agenda', judul: 'Santunan bersama mitra CSR', isi: 'Penyerahan bantuan perlengkapan sekolah untuk panti anggota wilayah Pantura.', tgl: depan(19), jam: '13:00', tempat: 'Panti Asuhan Baitul Yatim, Pati' },
    { id: 'in6', jenis: 'pengumuman', judul: 'Iuran anggota bisa via transfer', isi: 'Iuran anggota Rp50.000 per bulan dapat ditransfer. Kirim bukti ke WA Bendahara.', tgl: tgl(-1, 25) }
  ];

  return {
    versi: 2,
    pengaturan: {
      singkatan: 'ASPANNI', namaLengkap: 'Asosiasi Panti Asuhan Anak Indonesia', tingkat: 'Dewan Pengurus Wilayah (DPW)', wilayah: 'Jawa Tengah', kodeSurat: 'ASPANNI-JTG', kotaTtd: 'Semarang',
      alamat: 'Jl. Pahlawan No. 1, Semarang (contoh)', email: '',
      iuran: nominal, iuranMulai: bk(-5),
      caraBayar: 'Transfer ke BRI 0000-01-000000-00-0 a.n. ASPANNI Jateng (contoh) atau tunai ke Bendahara',
      pin: '1234'
    },
    pengurus: [
      { jabatan: 'Ketua', nama: 'Dr. Hadi Santoso', wa: '6281300001100' },
      { jabatan: 'Sekretaris', nama: 'Ani Puspitasari', wa: '6281300001107' },
      { jabatan: 'Bendahara', nama: 'Yuliana Kartika', wa: '6281300001128' },
      { jabatan: 'Bidang Program', nama: 'Rudi Hartono', wa: '6281300001170' }
    ],
    anggota: anggota, iuran: iuran, kas: kas, info: info, program: program,
    surat: [],
    nomorSurat: { tahun: kini.getFullYear(), urut: 0 }
  };
};
