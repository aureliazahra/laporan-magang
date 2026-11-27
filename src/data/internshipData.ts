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
    judulLaporan:
      "Laporan Praktik Kerja Lapangan (PKL) di 3PM-Solution",
    tagline:
      "Catatan perjalanan, proses belajar, dan hasil karya selama menjalani praktik kerja lapangan di dunia industri.",
    periode: {
      mulai: "2025-01-06",
      selesai: "2025-06-20",
      label: "Januari — Juni 2025",
    },
    namaLengkap: "Aisyah Putri Ramadhani",
    nisn: "3124567890",
    kelas: "XII RPL 1",
    highlight: [
      { label: "Durasi Magang", value: "120", hint: "hari kerja" },
      { label: "Proyek Selesai", value: "03", hint: "dari 3 target" },
      { label: "Teknologi Dipelajari", value: "12", hint: "tools & framework" },
    ],
  },

  biodata: {
    label: "Biodata Siswa",
    eyebrow: "Profil Peserta",
    namaLengkap: "Aisyah Putri Ramadhani",
    foto: {
      src: "/images/profile-placeholder.svg",
      alt: "Foto profil Aisyah Putri Ramadhani — placeholder geometris, akan diganti foto asli.",
    },
    fotoBadge: "[ FOTO SISWA // RPL ]",
    profilSingkat:
      "Siswa kelas XII jurusan Rekayasa Perangkat Lunak yang antusias mempelajari pengembangan antarmuka web. Selama magang, saya berfokus pada pembangunan komponen UI yang konsisten, mudah dipelihara, dan nyaman digunakan. Saya terbiasa bekerja dengan Git, memperhatikan detail desain, dan senang mendokumentasikan proses pengerjaan.",
    sekolah: {
      nama: "SMK Negeri 8 Jakarta",
      alamat: "Jl. Pendidikan No. 8, Jakarta Selatan, DKI Jakarta",
    },
    jurusan: "Rekayasa Perangkat Lunak (RPL)",
    kontak: {
      email: "aisyah.pr@example.com",
      telepon: "0812-3456-7890",
    },
    tautan: [
      {
        label: "GitHub",
        href: "https://github.com/username-contoh",
        icon: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/username-contoh",
        icon: "linkedin",
      },
      { label: "Email", href: "mailto:aisyah.pr@example.com", icon: "mail" },
    ],
  },

  iduka: {
    label: "Profil IDUKA",
    eyebrow: "Tempat Magang",
    namaPerusahaan: "PT Lumina Teknologi Indonesia",
    logo: {
      src: "/images/iduka/logo-placeholder.svg",
      alt: "Logo placeholder PT Lumina Teknologi Indonesia — akan diganti logo asli.",
    },
    bidangUsaha: "Pengembangan perangkat lunak & konsultasi transformasi digital",
    alamat:
      "Jl. Teknologi Raya No. 21, Kawasan Industri Kreatif, Jakarta Selatan, DKI Jakarta",
    deskripsiSingkat:
      "PT Lumina Teknologi Indonesia merupakan perusahaan teknologi yang membangun produk digital untuk kebutuhan operasional bisnis klien, mulai dari aplikasi internal hingga platform analitik. Perusahaan mengutamakan kode yang rapi, proses kolaboratif, dan pendekatan desain berbasis pengguna.",
    divisiPenempatan: "Divisi Front-End Engineering",
    struktur: [
      {
        peran: "Kepala Divisi Teknologi",
        keterangan: "Memimpin arsitektur teknis dan menetapkan standar pengembangan.",
      },
      {
        peran: "Pembimbing Lapangan",
        keterangan: "Software engineer yang mendampingi proses coding, review, dan debugging harian.",
      },
      {
        peran: "Tim Front-End",
        keterangan: "Tiga engineer yang bersama saya membangun antarmuka produk internal.",
      },
      {
        peran: "Tim QA & Desain",
        keterangan: "Menyediakan spesifikasi desain dan melakukan pengujian sebelum rilis.",
      },
    ],
    website: "https://example.com/lumina",
  },

  pendahuluan: {
    label: "Pendahuluan",
    eyebrow: "Latar & Tujuan",
    latarBelakang: [
      "Perkembangan teknologi informasi menuntut tenaga kerja yang tidak hanya memahami teori, tetapi juga mampu menerapkannya langsung dalam proses pengembangan perangkat lunak. Dunia industri memiliki alur kerja, standar kode, serta dinamika tim yang berbeda dengan lingkungan sekolah.",
      "Berdasarkan hal tersebut, praktik kerja lapangan menjadi sarana penting untuk menjembatani pembelajaran di kelas dengan kebutuhan dunia kerja. Melalui magang di PT Lumina Teknologi Indonesia, saya berkesempatan terlibat langsung dalam pengembangan produk digital sejak tahap perencanaan hingga evaluasi.",
      "Laporan ini disusun untuk mendokumentasikan seluruh proses magang, mulai dari profil IDUKA, pelaksanaan pekerjaan, proyek yang dihasilkan, hingga refleksi akhir berupa kesimpulan dan saran.",
    ],
    tujuanMagang: [
      "Menerapkan pengetahuan Rekayasa Perangkat Lunak dalam pengembangan aplikasi nyata.",
      "Memahami alur kerja tim engineering, mulai dari branch Git, code review, hingga deploy.",
      "Meningkatkan kemampuan komunikasi dan kolaborasi bersama rekan kerja serta pemangku kepentingan.",
      "Mengenalkan standar kualitas kode, pengujian, dan dokumentasi yang digunakan di industri.",
    ],
    manfaat: [
      "Bagi siswa: memperoleh pengalaman praktis, portofolio proyek, dan gambaran nyata budaya kerja teknologi.",
      "Bagi sekolah: mendapat masukan terkait kesiapan lulusan dan relevansi materi pembelajaran dengan kebutuhan industri.",
      "Bagi IDUKA: memperoleh dukungan tenaga kerja junior yang segar serta perspektif baru dari lingkungan pendidikan.",
    ],
  },

  projek: [
    {
      id: "dashboard-analitik",
      judul: "Dashboard Analitik Kinerja Tim",
      kategori: "Front-End / Data Visualization",
      status: "Selesai",
      ringkasan:
        "Antarmuka dashboard yang menyatukan metrik kinerja proyek ke dalam satu halaman real-time, menggantikan rekap manual berbasis spreadsheet.",
      masalah:
        "Data progres harian tersebar di beberapa spreadsheet dan pesan chat, sehingga manajer perlu waktu lama untuk menyusun laporan mingguan dan sering menemukan angka yang tidak konsisten.",
      solusi:
        "Saya membangun dashboard terpusat yang menarik data dari REST API, menyajikan kartu metrik, grafik tren, dan tabel detail yang dapat difilter berdasarkan rentang waktu serta diekspor ke CSV.",
      techStack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Recharts",
        "REST API",
      ],
      fiturUtama: [
        "Kartu metrik ringkas (progress, velocity, dan blocker)",
        "Filter rentang waktu dan grup tim",
        "Grafik tren mingguan interaktif",
        "Ekspor tabel ke format CSV",
        "Tampilan responsif dengan mode gelap",
      ],
      tautan: {
        demo: "https://example.com/demo/dashboard-analitik",
        repo: "https://github.com/username-contoh/dashboard-analitik",
      },
      screenshot: {
        src: "/images/projects/dashboard-analitik.svg",
        alt: "Placeholder tampilan dashboard analitik kinerja tim",
        caption: "Tampilan utama dashboard — placeholder, akan diganti screenshot asli.",
      },
    },
    {
      id: "portal-dokumentasi",
      judul: "Portal Dokumentasi Internal",
      kategori: "Front-End / Content",
      status: "Selesai",
      ringkasan:
        "Situs dokumentasi ringan untuk onboarding karyawan baru, berisi panduan proses, konvensi kode, dan FAQ yang mudah dicari.",
      masalah:
        "Dokumen onboarding tersimpan di folder bersama tanpa struktur yang jelas. Karyawan baru sering bertanya hal yang sama berulang kali kepada tim engineering.",
      solusi:
        "Dokumen dikonversi ke format MDX dan disajikan dalam situs statis dengan navigasi bertingkat, pencarian teks lokal, serta tautan langsung ke setiap bagian panduan.",
      techStack: ["Next.js", "MDX", "Tailwind CSS", "Fuse.js", "Git"],
      fiturUtama: [
        "Pencarian cepat di seluruh dokumentasi",
        "Sidebar navigasi bertingkat",
        "Komponen kode siap salin (copy button)",
        "Halaman FAQ yang dapat diperbarui tim",
        "Optimasi untuk pembaca mobile",
      ],
      tautan: {
        demo: "https://example.com/demo/portal-dokumentasi",
        repo: "https://github.com/username-contoh/portal-dokumentasi",
      },
      screenshot: {
        src: "/images/projects/portal-dokumentasi.svg",
        alt: "Placeholder tampilan portal dokumentasi internal",
        caption: "Halaman panduan — placeholder, akan diganti screenshot asli.",
      },
    },
    {
      id: "papan-tugas",
      judul: "Papan Tugas Kolaboratif",
      kategori: "Full-Stack / Productivitas",
      status: "Berjalan",
      ringkasan:
        "Aplikasi papan Kanban sederhana untuk melacak tugas harian tim dengan status, prioritas, dan penanggung jawab yang jelas.",
      masalah:
        "Koordinasi tugas masih dilakukan lewat chat, sehingga prioritas dan siapa yang mengerjakan sesuatu menjadi sulit dilacak dan mudah terlewat.",
      solusi:
        "Saya mengimplementasikan papan Kanban dengan pembaruan status instan, label prioritas, serta penyimpanan data terpusat agar seluruh tim melihat kondisi yang sama.",
      techStack: [
        "React",
        "TypeScript",
        "Zustand",
        "Node.js",
        "Express",
        "PostgreSQL",
      ],
      fiturUtama: [
        "Pemindahan kartu antar kolom (drag & drop)",
        "Label prioritas dan tenggat waktu",
        "Filter berdasarkan penanggung jawab",
        "Ringkasan beban kerja per anggota tim",
        "Penyimpanan data melalui API",
      ],
      tautan: {
        repo: "https://github.com/username-contoh/papan-tugas",
      },
      screenshot: {
        src: "/images/projects/papan-tugas.svg",
        alt: "Placeholder tampilan papan tugas kolaboratif",
        caption: "Board Kanban — placeholder, akan diganti screenshot asli.",
      },
    },
  ],

  dokumentasi: [
    {
      id: "orientasi-awal",
      judul: "Orientasi Awal di IDUKA",
      tanggal: "06 Januari 2025",
      kategori: "Orientasi",
      deskripsi:
        "Hari pertama magang dimulai dengan pengenalan kantor, struktur divisi, serta penjelasan alur kerja dan peraturan yang berlaku di lingkungan IDUKA.",
      foto: {
        src: "/images/docs/01-orientasi.svg",
        alt: "Ilustrasi placeholder orientasi awal magang di kantor IDUKA.",
      },
    },
    {
      id: "rapat-tim-pertama",
      judul: "Rapat Tim dan Pembagian Tugas",
      tanggal: "14 Januari 2025",
      kategori: "Kolaborasi",
      deskripsi:
        "Bersama tim front-end, saya mengikuti rapat mingguan untuk menentukan target sprint, membahas kebutuhan fitur, dan membagi tanggung jawab pengerjaan.",
      foto: {
        src: "/images/docs/02-rapat-tim.svg",
        alt: "Ilustrasi placeholder rapat tim dan pembagian tugas magang.",
      },
    },
    {
      id: "implementasi-ui",
      judul: "Sesi Implementasi Antarmuka",
      tanggal: "12 Februari 2025",
      kategori: "Pengembangan",
      deskripsi:
        "Foto dokumentasi saat menyusun komponen antarmuka, mulai dari struktur layout hingga penyesuaian detail tipografi dan warna sesuai desain.",
      foto: {
        src: "/images/docs/03-implementasi.svg",
        alt: "Ilustrasi placeholder sesi implementasi antarmuka di komputer kerja.",
      },
    },
    {
      id: "review-code",
      judul: "Code Review dan Pengujian",
      tanggal: "18 April 2025",
      kategori: "Kualitas",
      deskripsi:
        "Pembimbing lapangan meninjau kode yang saya buat, memberikan masukan terkait struktur komponen, lalu bersama kami menguji fitur sebelum dirilis.",
      foto: {
        src: "/images/docs/04-review.svg",
        alt: "Ilustrasi placeholder kegiatan code review dan pengujian fitur.",
      },
    },
    {
      id: "presentasi-akhir",
      judul: "Presentasi Hasil Magang",
      tanggal: "20 Juni 2025",
      kategori: "Presentasi",
      deskripsi:
        "Di akhir masa magang, saya mempresentasikan ketiga proyek yang dihasilkan, tantangan yang dihadapi, serta hal-hal yang dipelajari selama enam bulan.",
      foto: {
        src: "/images/docs/05-presentasi.svg",
        alt: "Ilustrasi placeholder presentasi hasil magang di depan tim.",
      },
    },
  ],

  skills: {
    label: "Tech Stack & Skills",
    eyebrow: "Kompetensi",
    hard: [
      { nama: "Next.js", grup: "Frontend", keterangan: "App Router & server components" },
      { nama: "React", grup: "Frontend", keterangan: "Komponen & state management" },
      { nama: "TypeScript", grup: "Frontend", keterangan: "Strong typing untuk UI" },
      { nama: "Tailwind CSS", grup: "Frontend", keterangan: "Design system berbasis utility" },
      { nama: "Framer Motion", grup: "Frontend", keterangan: "Animasi scroll ringan" },
      { nama: "JavaScript", grup: "Dasar", keterangan: "ES6+ & DOM API" },
      { nama: "REST API", grup: "Backend", keterangan: "Integrasi data client-server" },
      { nama: "PostgreSQL", grup: "Backend", keterangan: "Query dasar & relasi tabel" },
      { nama: "Node.js & Express", grup: "Backend", keterangan: "Endpoint sederhana" },
      { nama: "Git & GitHub", grup: "Tools", keterangan: "Branch, commit, pull request" },
      { nama: "Figma", grup: "Tools", keterangan: "Membaca desain & spacing" },
      { nama: "Vercel", grup: "Tools", keterangan: "Deploy & preview link" },
    ],
    soft: [
      { nama: "Komunikasi", keterangan: "Menyampaikan progres dan kendala dengan jelas" },
      { nama: "Kerja Tim", keterangan: "Berkolaborasi dalam review dan pair programming" },
      { nama: "Manajemen Waktu", keterangan: "Mengatur prioritas beberapa tugas sekaligus" },
      { nama: "Problem Solving", keterangan: "Mendekati bug secara sistematis" },
      { nama: "Adaptabilitas", keterangan: "Cepat menyesuaikan tooling dan alur kerja baru" },
      { nama: "Tanggung Jawab", keterangan: "Menuntaskan tugas sesuai target yang disepakati" },
      { nama: "Dokumentasi", keterangan: "Mencatat keputusan teknis agar mudah dilanjutkan" },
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
    catatan: "Laporan Magang PKL • Rekayasa Perangkat Lunak • SMK Negeri 8 Jakarta",
    tahun: "2025",
  },
} satisfies InternshipData;
