// ============================================================
// STUDENT DATA
// ============================================================
export const STUDENT = {
  name: 'Tasya Rabbina Mayrizka Putri',
  nameShort: 'Tasya R. M. Putri',
  nim: '23050649',
  university: 'Universitas Yatsi Madani',
  faculty: 'Fakultas Teknologi Informasi',
  prodi: 'Teknik Informatika',
  status: 'Mahasiswa Aktif',
  semester: 'Semester 5',
  address: 'Jl. Pasar Kemis, Tangerang, Banten',
  email: 'tasya.rabbina@student.uym.ac.id',
  phone: '+62 812-3456-7890',
  bio: 'Mahasiswa Teknik Informatika yang antusias dalam bidang pengembangan aplikasi mobile dan web. Memiliki minat besar pada UI/UX Design dan teknologi modern. Aktif dalam organisasi kampus dan terus belajar mengembangkan skill di bidang pemrograman.',
  initials: 'TR',
  skills: ['React Native', 'JavaScript', 'UI/UX Design', 'Node.js', 'Figma'],
  linkedin: 'https://www.linkedin.com/in/tasya-rabbina-mayrizka-putri-83301728b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  github: 'tasyarmp03',
  instagram: 'https://www.instagram.com/tsyarbbinaaa_?igsh=d25kZjcxeHBkcGZm',
};

// ============================================================
// EDUCATION HISTORY (RIWAYAT PENDIDIKAN)
// ============================================================
export interface Education {
  id: string;
  level: string;
  institution: string;
  location: string;
  year: string;
  description: string;
  icon: string;
}

export const EDUCATION_HISTORY: Education[] = [
  {
    id: '1',
    level: 'Sekolah Dasar (SD)',
    institution: 'SDN Pasar Kemis 1',
    location: 'Tangerang, Banten',
    year: '2009 – 2015',
    description: 'Menyelesaikan pendidikan dasar dengan prestasi akademik yang baik dan aktif dalam kegiatan pramuka.',
    icon: 'school-outline',
  },
  {
    id: '2',
    level: 'Sekolah Menengah Pertama (SMP)',
    institution: 'SMPN 1 Pasar Kemis',
    location: 'Tangerang, Banten',
    year: '2015 – 2018',
    description: 'Aktif dalam ekstrakurikuler OSIS dan seni. Meraih nilai ujian nasional di atas rata-rata sekolah.',
    icon: 'book-outline',
  },
  {
    id: '3',
    level: 'Sekolah Menengah Atas (SMA)',
    institution: 'SMAN 2 Pasar Kemis',
    location: 'Tangerang, Banten',
    year: '2018 – 2021',
    description: 'Jurusan IPA. Mengikuti program olimpiade sains tingkat kabupaten. Aktif dalam kegiatan PMR dan paskibra.',
    icon: 'library-outline',
  },
  {
    id: '4',
    level: 'Perguruan Tinggi (S1)',
    institution: 'Universitas Yatsi Madani',
    location: 'Tangerang, Banten',
    year: '2023 – Sekarang',
    description: 'Program Studi Teknik Informatika, Fakultas Teknologi Informasi. Fokus pada pengembangan aplikasi mobile dan desain sistem informasi.',
    icon: 'business-outline',
  },
];

// ============================================================
// DAILY ACTIVITIES (AKTIVITAS HARIAN)
// ============================================================
export interface Activity {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  category: 'kuliah' | 'kerja' | 'organisasi' | 'hobby';
  icon: string;
  done?: boolean;
  day?: string;
}

export const ACTIVITIES: Activity[] = [
  // KULIAH
  {
    id: 'k1',
    time: '07.30 – 09.10',
    title: 'Pemrograman Mobile',
    subtitle: 'Ruang Lab Komputer – Dosen: Bpk. Andi Prasetyo, M.Kom',
    category: 'kuliah',
    icon: 'phone-portrait-outline',
    done: true,
    day: 'Senin',
  },
  {
    id: 'k2',
    time: '09.30 – 11.10',
    title: 'Basis Data Lanjut',
    subtitle: 'Ruang 301 – Dosen: Ibu Sari Dewi, M.Kom',
    category: 'kuliah',
    icon: 'server-outline',
    done: true,
    day: 'Senin',
  },
  {
    id: 'k3',
    time: '13.00 – 14.40',
    title: 'Rekayasa Perangkat Lunak',
    subtitle: 'Ruang 201 – Dosen: Bpk. Rahman, M.T',
    category: 'kuliah',
    icon: 'construct-outline',
    done: false,
    day: 'Selasa',
  },
  {
    id: 'k4',
    time: '15.00 – 16.40',
    title: 'Jaringan Komputer',
    subtitle: 'Ruang Lab Jaringan – Dosen: Bpk. Hendra, M.T',
    category: 'kuliah',
    icon: 'wifi-outline',
    done: false,
    day: 'Rabu',
  },

  // KERJA / MAGANG
  {
    id: 'w1',
    time: '08.00 – 17.00',
    title: 'Magang — Frontend Developer',
    subtitle: 'PT. Digital Nusantara, Tangerang Selatan',
    category: 'kerja',
    icon: 'briefcase-outline',
    done: true,
    day: 'Kamis & Jumat',
  },
  {
    id: 'w2',
    time: '19.00 – 21.00',
    title: 'Freelance — UI Design',
    subtitle: 'Proyek desain landing page UMKM lokal',
    category: 'kerja',
    icon: 'color-palette-outline',
    done: false,
    day: 'Sabtu',
  },

  // ORGANISASI
  {
    id: 'o1',
    time: '16.00 – 17.30',
    title: 'Rapat HMTI (Himpunan Mahasiswa)',
    subtitle: 'Gedung Serbaguna UYM – Div. Media & Komunikasi',
    category: 'organisasi',
    icon: 'people-outline',
    done: true,
    day: 'Selasa',
  },
  {
    id: 'o2',
    time: '10.00 – 12.00',
    title: 'Workshop Pemrograman',
    subtitle: 'Panitia acara — "Code & Create" Batch 3',
    category: 'organisasi',
    icon: 'megaphone-outline',
    done: false,
    day: 'Sabtu',
  },

  // HOBBY
  {
    id: 'h1',
    time: '06.00 – 07.00',
    title: 'Lari Pagi',
    subtitle: 'Taman Kota Tangerang, 5 km/hari',
    category: 'hobby',
    icon: 'fitness-outline',
    done: true,
    day: 'Setiap Hari',
  },
  {
    id: 'h2',
    time: '20.00 – 22.00',
    title: 'Belajar Desain UI/UX',
    subtitle: 'Platform: YouTube, Udemy, Figma Community',
    category: 'hobby',
    icon: 'easel-outline',
    done: false,
    day: 'Setiap Malam',
  },
  {
    id: 'h3',
    time: '14.00 – 16.00',
    title: 'Membaca Buku',
    subtitle: 'Genre: Self-development & Tech Innovation',
    category: 'hobby',
    icon: 'book-outline',
    done: false,
    day: 'Minggu',
  },
];
