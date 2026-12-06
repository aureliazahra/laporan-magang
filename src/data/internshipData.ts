/**
 * SUMBER TUNGGAL KONTEN (single source of truth).
 *
 * Aturan menjaga coupling tetap rendah:
 * - File ini ONLY berisi tipe dan data. Tidak ada JSX, Tailwind class,
 *   import React/Next, atau referensi komponen.
 * - Identitas ikon disimpan sebagai string (`IconKey`) dan diterjemahkan
 *   menjadi komponen lucide di satu tempat: src/components/ui/Icon.tsx.
 * - Semua teks yang terlihat (termasuk label navigasi dan section) ada di sini.
 *   Komponen hanya menentukan layout, bukan menulis ulang kata-kata.
 *
 * Untuk mengganti konten: edit nilai di bawah, lalu simpan. Tidak perlu
 * menyentuh file komponen apa pun.
 */

/* -------------------------------------------------------------------------- */
/* Tipe                                                                        */
/* -------------------------------------------------------------------------- */

export type IconKey = "github" | "linkedin" | "mail" | "globe" | "instagram";

export interface SocialLink {
  label: string;
  href: string;
  icon: IconKey;
}

export interface Metric {
  label: string;
  value: string;
  hint?: string;
}

/** Pasangan sumber gambar + teks alternatif. Dipakai ulang oleh semua section. */
export interface Foto {
  src: string;
  alt: string;
}

export interface DokumentasiItem {
  id: string;
  judul: string;
  /** Teks tanggal siap tampil, mis. "12 Februari 2025". */
  tanggal: string;
  kategori: string;
  deskripsi: string;
  foto: Foto;
}

export interface HeroSection {
  judulLaporan: string;
  tagline: string;
  periode: {
    mulai: string;
    selesai: string;
    label: string;
  };
  namaLengkap: string;
  nisn: string;
  kelas: string;
  highlight: Metric[];
}

export interface BiodataSection {
  label: string;
  eyebrow: string;
  namaLengkap: string;
  foto: Foto;
  /** Teks badge floating di sudut foto utama, mis. "[ FOTO SISWA // RPL ]". */
  fotoBadge: string;
  profilSingkat: string;
  sekolah: {
    nama: string;
    alamat: string;
  };
  jurusan: string;
  kontak: {
    email: string;
    telepon: string;
  };
  tautan: SocialLink[];
}

export interface IdukaSection {
  label: string;
  eyebrow: string;
  namaPerusahaan: string;
  /** Logo IDUKA dipakai kartu dengan rotating glow border. */
  logo: Foto;
  bidangUsaha: string;
  alamat: string;
  deskripsiSingkat: string;
  misi: string[];
  divisiPenempatan: string;
  struktur: {
    peran: string;
    keterangan: string;
  }[];
  website: string;
}

export interface PendahuluanSection {
  label: string;
  eyebrow: string;
  latarBelakang: string[];
  tujuanMagang: string[];
  manfaat: string[];
}

export type ProjectStatus = "Selesai" | "Berjalan";

export interface Project {
  id: string;
  judul: string;
  kategori: string;
  status: ProjectStatus;
  ringkasan: string;
  masalah: string;
  solusi: string;
  techStack: string[];
  fiturUtama: string[];
  tautan: {
    demo?: string;
    repo?: string;
  };
  screenshot: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface Skill {
  nama: string;
  grup?: string;
  keterangan?: string;
}

export interface SkillsSection {
  label: string;
  eyebrow: string;
  hard: Skill[];
  soft: Skill[];
}

export interface PenutupanSection {
  label: string;
  eyebrow: string;
  kesimpulan: string[];
  saran: {
    untuk: "Sekolah" | "IDUKA";
    poin: string[];
  }[];
}

/** Label UI yang tetap dianggap sebagai konten, jadi ikut terpusat di sini. */
export interface UiLabels {
  merek: string;
  lihatProyek: string;
  profilSiswa: string;
  demo: string;
  repo: string;
  masalah: string;
  solusi: string;
  fiturUtama: string;
  hardSkills: string;
  softSkills: string;
  kesimpulan: string;
  saran: string;
  alamat: string;
  website: string;
  nama: string;
  nisn: string;
  kelas: string;
  kontak: string;
  periodeMagang: string;
  proyek: string;
  dokumentasi: string;
  dokumentasiEyebrow: string;
  lihatFoto: string;
  tutup: string;
  tanggalKegiatan: string;
  latarBelakang: string;
  tujuanMagang: string;
  manfaat: string;
}

export interface FooterData {
  catatan: string;
  tahun: string;
}

export interface InternshipData {
  nav: { id: string; label: string }[];
  labels: UiLabels;
  hero: HeroSection;
  biodata: BiodataSection;
  iduka: IdukaSection;
  pendahuluan: PendahuluanSection;
  projek: Project[];
  dokumentasi: DokumentasiItem[];
  skills: SkillsSection;
  penutupan: PenutupanSection;
  footer: FooterData;
}

/* -------------------------------------------------------------------------- */
/* Konten placeholder (Bahasa Indonesia)                                       */
/* -------------------------------------------------------------------------- */

export const internshipData = {
  nav: [
    { id: "beranda", label: "Beranda" },
    { id: "biodata", label: "Biodata" },
    { id: "iduka", label: "IDUKA" },
    { id: "pendahuluan", label: "Pendahuluan" },
    { id: "keahlian", label: "Keahlian" },
    { id: "proyek", label: "Proyek" },
    { id: "dokumentasi", label: "Dokumentasi" },
    { id: "penutupan", label: "Penutupan" },
  ],

  labels: {
    merek: "Laporan Magang",
    lihatProyek: "Lihat Proyek",
    profilSiswa: "Profil Siswa",
    demo: "Demo",
    repo: "Repo",
    masalah: "Masalah",
    solusi: "Solusi",
    fiturUtama: "Fitur Utama",
    hardSkills: "Hard Skills",
    softSkills: "Soft Skills",
    kesimpulan: "Kesimpulan",
    saran: "Saran untuk",
    alamat: "Alamat",
    website: "Website",
    nama: "Nama",
    nisn: "NISN",
    kelas: "Kelas",
    kontak: "Kontak",
    periodeMagang: "Periode Magang",
    proyek: "Proyek yang Dikerjakan",
    dokumentasi: "Dokumentasi Magang",
    dokumentasiEyebrow: "Galeri Kegiatan",
    lihatFoto: "Lihat foto",
    tutup: "Tutup",
    tanggalKegiatan: "Tanggal kegiatan",
    latarBelakang: "Latar Belakang",
    tujuanMagang: "Tujuan Magang",
    manfaat: "Manfaat",
  },

  hero: {
    judulLaporan: "Laporan Praktik Kerja Lapangan (PKL) di 3PM-Solution",
    tagline:
      "Catatan perjalanan, proses belajar, dan hasil karya selama menjalani praktik kerja lapangan di dunia industri.",
    periode: {
      mulai: "13-07-2026",
      selesai: "23-12-2026",
      label: "Juli G�� Desember 2026",
    },
    namaLengkap: "Aurelia Zahra",
    nisn: "0106419069",
    kelas: "XII RPL C",
    highlight: [
      { label: "Durasi Magang", value: "116", hint: "hari kerja" },
      { label: "Proyek Selesai", value: "03", hint: "dari 3 target" },
      { label: "Teknologi Dipelajari", value: "12", hint: "tools & framework" },
    ],
  },

  biodata: {
    label: "Biodata Siswa",
    eyebrow: "Profil Peserta",
    namaLengkap: "Aurelia Zahra",
    foto: {
      src: "/images/profile.jpeg",
      alt: "Foto profil Aurelia Zahra G�� placeholder geometris, akan diganti foto asli.",
    },
    fotoBadge: "[ FOTO SISWA // RPL ]",
    profilSingkat:
      "Siswa kelas XII RPL C yang antusias mempelajari pengembangan perangkat lunak. Selama magang, saya berfokus menyajikan antarmuka pengguna yang interaktif dan mudah digunakan. Bersemangat untuk menerapkan teori yang dipelajari di sekolah ke dalam proyek nyata, sambil terus belajar praktik terbaik industri.",
    sekolah: {
      nama: "SMK Negeri 8 Malang",
      alamat:
        "Jl. Teluk Pacitan No. 54, Arjosari, Kec. Blimbing, Kota Malang, Jawa Timur 65126",
    },
    jurusan: "Rekayasa Perangkat Lunak (RPL)",
    kontak: {
      email: "aurelaurelzr@gmail.com",
      telepon: "089699522320",
    },
    tautan: [
      {
        label: "GitHub",
        href: "https://github.com/aureliazahra",
        icon: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/aurelia-zr",
        icon: "linkedin",
      },
      { label: "Email", href: "mailto:aurelaurelzr@gmail.com", icon: "mail" },
    ],
  },

  iduka: {
    label: "Profil IDUKA",
    eyebrow: "Tempat Magang",
    namaPerusahaan: "Software House",
    logo: {
      src: "/images/iduka/logo.jpg",
      alt: "Logo iduka",
    },
    bidangUsaha: "3PM-Solution",
    alamat:
      "Jl. Lkr. Blimbing Indah No.47, Pandanwangi, Kec. Blimbing, Kota Malang, Jawa Timur 65126",
    deskripsiSingkat:
      "3PM Solution adalah software house dan konsultan TI yang berlokasi di Kota Malang, Jawa Timur. Perusahaan ini berdiri sejak tahun 2009 dan berfokus pada pengembangan perangkat lunak kustom serta solusi sistem informasi untuk bisnis maupun instansi.",
    misi: [
      "Menciptakan aplikasi yang bermanfaat untuk mendukung kinerja manusia.",
      "Mengembangkan sumber daya manusia yang kreatif dan andal.",
    ],
    divisiPenempatan: "Divisi Front-End Engineering",
    struktur: [
      {
        peran: "Owner",
        keterangan:
          "Memimpin pengembangan proyek, menentukan arah produk, serta mengawasi keseluruhan proses dan pengambilan keputusan.",
      },
      {
        peran: "Developer",
        keterangan:
          "Mengembangkan dan memelihara sistem, menulis kode, serta menangani debugging dan perbaikan teknis.",
      },
      {
        peran: "System Analyst",
        keterangan:
          "Menganalisis kebutuhan sistem, menyusun alur kerja, serta merancang spesifikasi dan solusi teknis.",
      },
      {
        peran: "Programmer",
        keterangan:
          "Mengimplementasikan rancangan sistem ke dalam kode program serta memastikan fungsionalitas berjalan sesuai kebutuhan.",
      },
      {
        peran: "Ui Designer",
        keterangan:
          "Merancang tampilan dan antarmuka aplikasi dengan memperhatikan konsistensi visual, kemudahan penggunaan, dan pengalaman pengguna.",
      },
      {
        peran: "Designer",
        keterangan:
          "Menciptakan konsep dan elemen visual untuk mendukung identitas, kebutuhan, serta komunikasi produk.",
      },
      {
        peran: "Ilustrator",
        keterangan:
          "Membuat ilustrasi dan aset grafis yang mendukung tampilan visual serta karakteristik desain produk.",
      },
    ],
    website: "https://www.3pm-solution.com/",
  },

  pendahuluan: {
    label: "Pendahuluan",
    eyebrow: "Latar & Tujuan",
    latarBelakang: [
      "Perkembangan teknologi informasi menuntut tenaga kerja yang tidak hanya memahami teori, tetapi juga mampu menerapkannya langsung dalam proses pengembangan perangkat lunak. Dunia industri memiliki alur kerja, serta dinamika tim yang berbeda dengan lingkungan sekolah.",
      "Berdasarkan hal tersebut, praktik kerja lapangan menjadi sarana penting untuk menjembatani pembelajaran di kelas dengan kebutuhan dunia kerja. Melalui magang di 3PM-Solution, saya berkesempatan terlibat langsung dalam pengembangan produk digital sejak tahap perencanaan hingga evaluasi.",
      "Laporan ini disusun untuk mendokumentasikan seluruh proses magang, mulai dari profil IDUKA, pelaksanaan pekerjaan, proyek yang dihasilkan, hingga refleksi akhir berupa kesimpulan dan saran.",
    ],
    tujuanMagang: [
      "Menerapkan pengetahuan Rekayasa Perangkat Lunak dalam pengembangan aplikasi nyata.",
      "Memahami alur kerja tim engineering, mulai dari branch Git, code review, hingga deploy.",
      "Meningkatkan kemampuan komunikasi dan kolaborasi bersama rekan kerja.",
    ],
    manfaat: [
      "Bagi siswa: memperoleh pengalaman praktis, portofolio proyek, dan gambaran nyata budaya kerja teknologi.",
      "Bagi sekolah: mendapat masukan terkait kesiapan lulusan dan relevansi materi pembelajaran dengan kebutuhan industri.",
      "Bagi IDUKA: memperoleh dukungan tenaga kerja junior yang segar serta perspektif baru dari lingkungan pendidikan.",
    ],
  },

  projek: [
    {
      id: "dotbeauty",
      judul: "DotBeauty - Ticketing & Booking System",
      kategori: "Front-End",
      status: "Selesai",
      ringkasan:
        "Website untuk memudahkan proses peminjaman barang dan pelaporan kerusakan dalam satu platform, serta membantu admin memantau lokasi pengguna.",
      masalah:
        "Proses peminjaman barang dan pelaporan kerusakan membutuhkan komunikasi antara pengguna dan admin. Jika tidak dikelola dengan baik, permintaan peminjaman maupun laporan kerusakan bisa sulit dipantau.",
      solusi:
        "Saya mengembangkan website yang memungkinkan pengguna mengajukan peminjaman barang dan melaporkan kerusakan melalui sistem tiket. Admin dapat mengelola data barang, memeriksa permintaan, memperbarui status tiket, serta melihat lokasi pengguna melalui Google Maps.",
      techStack: ["Angular", "TypeScript", "Google Maps API", "REST API"],
      fiturUtama: [
        "Pengajuan peminjaman barang",
        "Pelaporan kerusakan atau kendala barang",
        "Pemantauan status tiket peminjaman dan laporan",
        "Riwayat permintaan pengguna",
        "Peta lokasi pengguna dan admin",
        "Pengelolaan data barang dan pengguna",
        "Pengaturan peran dan hak akses pengguna",
      ],
      tautan: {
        // demo: "https://example.com/demo/dashboard-analitik",
        repo: "https://gitlab.com/aurelaurelzr/dotbeauty-ng",
      },
      screenshot: {
        src: "/images/docs/13.jpeg",
        alt: "Tampilan website DotBeauty",
        caption: "Dashboard dan fitur pengelolaan peminjaman barang.",
      },
    },
    {
      id: "brinzamas",
      judul: "Katalog Minuman Herbal Instan Brinzamas",
      kategori: "Front-End",
      status: "Selesai",
      ringkasan:
        "Website katalog untuk menampilkan berbagai produk minuman herbal Brinzamas, lengkap dengan informasi harga dan promo yang dapat dilihat oleh calon pembeli.",
      masalah:
        "Informasi produk, harga, dan promo belum tersedia dalam satu tempat yang mudah diakses. Calon pembeli perlu menghubungi penjual terlebih dahulu untuk mengetahui detail produk yang tersedia.",
      solusi:
        "Saya membuat website katalog yang menampilkan daftar produk, harga, dan informasi promo Brinzamas. Website ini juga menyediakan tombol pemesanan yang langsung mengarahkan pengunjung ke WhatsApp untuk menghubungi penjual.",
      techStack: ["Angular", "TypeScript", "Supabase", "Tailwind CSS"],
      fiturUtama: [
        "Daftar produk minuman herbal beserta deskripsinya",
        "Informasi harga setiap produk",
        "Tampilan informasi promo dan penawaran",
        "Halaman detail produk",
        "Tombol pemesanan langsung melalui WhatsApp",
        "Halaman admin untuk mengelola produk",
      ],
      tautan: {
        demo: "",
        repo: "https://gitlab.com/aurelaurelzr/brinza-herb",
      },
      screenshot: {
        src: "/images/docs/18.jpeg",
        alt: "Tampilan katalog produk Brinzamas",
        caption: "Halaman katalog produk minuman herbal Brinzamas.",
      },
    },
    {
      id: "aplikasi-kas-bendahara",
      judul: "Aplikasi Kas Bendahara",
      kategori: "Front-End / Produktivitas",
      status: "Berjalan",
      ringkasan:
        "Aplikasi untuk membantu bendahara mencatat pemasukan dan pengeluaran kas, mengelola anggaran, serta melihat kondisi keuangan organisasi dengan lebih mudah.",
      masalah:
        "Pencatatan uang kas secara manual dapat membuat data transaksi sulit dikelola dan berisiko terjadi kesalahan dalam perhitungan. Selain itu, bendahara juga membutuhkan waktu lebih untuk memeriksa jumlah pemasukan, pengeluaran, dan sisa saldo.",
      solusi:
        "Saya mengembangkan aplikasi yang memudahkan bendahara dalam mencatat setiap transaksi pemasukan dan pengeluaran, mengelola data keuangan, serta melihat laporan kas dalam satu tempat. Dengan begitu, pencatatan dan pemantauan keuangan menjadi lebih teratur.",
      techStack: ["Flutter", "Dart", "ASP.NET Core", "PostgreSQL"],
      fiturUtama: [
        "Pencatatan pemasukan dan pengeluaran kas",
        "Pengelolaan data transaksi",
        "Pemantauan saldo kas",
        "Laporan keuangan",
        "Pengelolaan anggaran",
      ],
      tautan: {
        repo: "https://github.com/rryoukou/Front-end-aplikasi-bendahara",
      },
      screenshot: {
        src: "/images/iduka/bendahara.png",
        alt: "Tampilan aplikasi kas bendahara",
        caption: "Halaman utama aplikasi pengelolaan kas bendahara.",
      },
    },
  ],

  dokumentasi: [
    {
      id: "orientasi-awal",
      judul: "Orientasi Awal di IDUKA",
      tanggal: "13 Juli 2026",
      kategori: "Orientasi",
      deskripsi:
        "Mengikuti kegiatan pengenalan lingkungan kerja di IDUKA, mulai dari mengenal area kantor, struktur tim, hingga memahami aturan dan alur kerja yang diterapkan selama kegiatan magang.",
      foto: {
        src: "/images/docs/orientasi.jpeg",
        alt: "Kegiatan orientasi awal magang di kantor IDUKA.",
      },
    },
    {
      id: "rapat-tim-pertama",
      judul: "Rapat dan Pembahasan Aplikasi",
      tanggal: "18 September 2026",
      kategori: "Kolaborasi",
      deskripsi:
        "Mengikuti rapat bersama tim untuk membahas aplikasi yang sedang dikembangkan, mulai dari fungsi aplikasi, kebutuhan fitur, hingga rencana pengerjaan selanjutnya.",
      foto: {
        src: "/images/docs/6.jpeg",
        alt: "Kegiatan rapat bersama tim membahas pengembangan aplikasi.",
      },
    },
    {
      id: "implementasi-ui",
      judul: "Perancangan dan Desain Aplikasi",
      tanggal: "20 September 2026",
      kategori: "Perancangan",
      deskripsi:
        "Melakukan perancangan tampilan aplikasi, mulai dari menyusun layout, menentukan warna dan tipografi, hingga merancang tampilan setiap halaman agar mudah digunakan dan sesuai dengan kebutuhan aplikasi.",
      foto: {
        src: "/images/docs/11.jpeg",
        alt: "Kegiatan merancang dan mendesain tampilan aplikasi.",
      },
    },
    {
      id: "review-code",
      judul: "Pengembangan Aplikasi",
      tanggal: "10 Oktober 2026",
      kategori: "Pengembangan",
      deskripsi:
        "Melakukan proses pembangunan dan pengembangan aplikasi dengan mulai menerapkan desain ke dalam kode program, membuat fitur sesuai kebutuhan, serta menyesuaikan tampilan dan fungsi aplikasi agar dapat berjalan dengan baik.",
      foto: {
        src: "/images/docs/10.jpeg",
        alt: "Kegiatan membangun dan mengembangkan aplikasi.",
      },
    },
    {
      id: "momen-bersama",
      judul: "Random Moments with Friends",
      tanggal: "28 Agustus 2026",
      kategori: "Kebersamaan",
      deskripsi:
        "Beberapa momen spontan bersama teman-teman selama kegiatan magang. Mulai dari menghabiskan waktu bersama hingga mengabadikan keseruan kecil di sela-sela kegiatan.",
      foto: {
        src: "/images/docs/7.jpeg",
        alt: "Foto bersama teman-teman selama kegiatan magang.",
      },
    },
    {
      id: "presentasi-akhir",
      judul: "Revisi dan Pengembangan Aplikasi",
      tanggal: "19 Oktober 2026",
      kategori: "Pengembangan",
      deskripsi:
        "Melakukan revisi dan pengembangan aplikasi berdasarkan hasil evaluasi dan masukan yang diberikan. Kegiatan ini meliputi perbaikan fitur, penyesuaian tampilan, serta penyempurnaan fungsi aplikasi agar berjalan lebih baik.",
      foto: {
        src: "/images/docs/3.jpeg",
        alt: "Kegiatan revisi dan pengembangan aplikasi selama magang.",
      },
    },
    {
      id: "web-pertama",
      judul: "Proyek Web Pertama",
      tanggal: "24 Juli 2026",
      kategori: "Pengembangan",
      deskripsi:
        "Dokumentasi proses pengerjaan web pertama selama magang. Menjadi salah satu pengalaman awal dalam mengenal proses pembuatan website, mulai dari perancangan tampilan hingga penerapan fitur ke dalam aplikasi.",
      foto: {
        src: "/images/docs/13.jpeg",
        alt: "Dokumentasi pengerjaan proyek web pertama selama magang.",
      },
    },
    {
      id: "sticky-notes-todo",
      judul: "Daily To-Do List",
      tanggal: "14 November 2026",
      kategori: "Produktivitas",
      deskripsi:
        "Mencatat daftar tugas dan pekerjaan yang perlu diselesaikan menggunakan sticky notes. Cara sederhana untuk mengatur kegiatan harian, mengingat pekerjaan yang belum selesai, dan menjaga pekerjaan tetap terarah.",
      foto: {
        src: "/images/docs/16.jpeg",
        alt: "Dokumentasi daftar tugas harian yang ditulis pada sticky notes.",
      },
    },
    {
      id: "outing-budug-asu",
      judul: "Office Outing to Budug Asu",
      tanggal: "10 September 2026",
      kategori: "Kebersamaan",
      deskripsi:
        "Mengikuti kegiatan outing bersama rekan kerja ke Budug Asu. Menjadi kesempatan untuk melepas penat, menikmati suasana alam, dan menghabiskan waktu bersama di luar lingkungan kantor.",
      foto: {
        src: "/images/docs/budugasu.jpeg",
        alt: "Dokumentasi kegiatan outing kantor ke Budug Asu.",
      },
    },
    {
      id: "teman-seperjalanan",
      judul: "People Along the Way",
      tanggal: "5 Agustus 2026",
      kategori: "Kebersamaan",
      deskripsi:
        "Orang-orang yang menjadi bagian dari perjalanan magang selama enam bulan. Berbagi pengalaman, belajar bersama, dan menciptakan banyak kenangan yang membuat perjalanan ini terasa lebih berarti.",
      foto: {
        src: "/images/docs/pren.jpeg",
        alt: "Dokumentasi bersama teman-teman selaa masa magang.",
      },
    },
  ],

  skills: {
    label: "Tech Stack & Skills",
    eyebrow: "Kompetensi",
    hard: [
      {
        nama: "Angular",
        grup: "Frontend",
        keterangan: "Komponen & state management",
      },
      {
        nama: "TypeScript",
        grup: "Frontend",
        keterangan: "Strong typing untuk UI",
      },
      {
        nama: "Tailwind CSS",
        grup: "Frontend",
        keterangan: "Design system berbasis utility",
      },
      {
        nama: "REST API",
        grup: "Backend",
        keterangan: "Integrasi data client-server",
      },
      {
        nama: "Node.js & Express",
        grup: "Backend",
        keterangan: "Endpoint sederhana",
      },
      {
        nama: "Git & GitHub",
        grup: "Tools",
        keterangan: "Branch, commit, pull request",
      },
      { nama: "Figma", grup: "Tools", keterangan: "Membaca desain & spacing" },
      { nama: "Flutter", grup: "Tools", keterangan: "Deploy & preview link" },
    ],
    soft: [
      {
        nama: "Komunikasi",
        keterangan: "Menyampaikan progres dan kendala dengan jelas",
      },
      {
        nama: "Kerja Tim",
        keterangan: "Berkolaborasi dalam review dan pair programming",
      },
      {
        nama: "Manajemen Waktu",
        keterangan: "Mengatur prioritas beberapa tugas sekaligus",
      },
      {
        nama: "Problem Solving",
        keterangan: "Mendekati bug secara sistematis",
      },
      {
        nama: "Adaptabilitas",
        keterangan: "Cepat menyesuaikan tooling dan alur kerja baru",
      },
      {
        nama: "Tanggung Jawab",
        keterangan: "Menuntaskan tugas sesuai target yang disepakati",
      },
      {
        nama: "Dokumentasi",
        keterangan: "Mencatat keputusan teknis agar mudah dilanjutkan",
      },
    ],
  },

  penutupan: {
    label: "Penutupan",
    eyebrow: "Refleksi Akhir",
    kesimpulan: [
      "Selama enam bulan magang, saya memperoleh gambaran nyata tentang proses pengembangan perangkat lunak di industri. Teori yang dipelajari di sekolah menjadi jauh lebih bermakna ketika saya harus menerapkannya pada proyek yang benar-benar digunakan tim.",
      "Tiga proyek yang saya kerjakan membantu saya memahami pentingnya struktur kode yang rapi, konsistensi desain, dan komunikasi yang terbuka. Tantangan terbesar bukan hanya menulis kode, tetapi memastikan solusi yang dibuat mudah dipelihara oleh orang lain.",
      "Secara keseluruhan, magang ini meningkatkan kepercayaan diri saya sebagai calon developer sekaligus menunjukkan area yang masih perlu terus saya latih, terutama pengujian otomatis dan optimasi performa.",
    ],
    saran: [
      {
        untuk: "Sekolah",
        poin: [
          "Menambahkan latihan penyusunan portofolio dan dokumentasi proyek sejak kelas XI.",
          "Mengintegrasikan mini-proyek berbasis Git agar siswa terbiasa dengan alur review.",
          "Meningkatkan jam praktik penggunaan framework modern yang relevan dengan industri.",
        ],
      },
      {
        untuk: "IDUKA",
        poin: [
          "Memberikan sesi feedback dua mingguan yang terstruktur bagi peserta magang.",
          "Menyiapkan titik masuk tugas kecil yang jelas agar peserta lebih cepat berkontribusi.",
          "Melanjutkan praktik code review karena sangat membantu percepatan belajar pemula.",
        ],
      },
    ],
  },

  footer: {
    catatan:
      "Laporan Magang PKL G�� Rekayasa Perangkat Lunak G�� SMK Negeri 8 Jakarta",
    tahun: "2025",
  },
} satisfies InternshipData;
