export const phone = '+62 898-0087-123';
export const whatsapp = 'https://wa.me/628980087123';
export const email = 'medhaarchitecture@gmail.com';

export const offices = [
  {
    city: 'Bojonegoro',
    address: 'Jl. Panglima Polim, Perumda Blok D No. 19, Kel. Sumbang, Kec. Bojonegoro, Kab. Bojonegoro 62115',
    map: 'https://maps.app.goo.gl/z82q38PKdor5mcXW6',
  },
  {
    city: 'Kota Batu',
    address: 'Jl. Dr. Moch. Hatta Pendem No. 178, Desa Pendem, Kec. Junrejo, Kota Batu 65324',
    map: 'https://maps.app.goo.gl/Xt2Mcz9LnpqtJpUQ6',
  },
];

export const navigation = [
  { title: 'Home', href: '#home' },
  { title: 'Tentang Kami', href: '#tentang-kami' },
  { title: 'Layanan', href: '#layanan' },
  { title: 'Portofolio', href: '#portofolio' },
  { title: 'Tim', href: '#tim' },
  { title: 'Kontak', href: '#kontak' },
];

export const services = [
  { title: 'Perencanaan Gedung', description: 'Perencanaan gedung yang berfokus pada solusi kreatif dan fungsional, dengan memastikan setiap rancangan menghadirkan nilai estetika, kenyamanan, serta standar keamanan yang optimal.' },
  { title: 'Perencanaan Jalan dan Jembatan', description: 'Perencanaan jalan dan jembatan yang mengutamakan ketelitian dan keandalan, demi menjamin kualitas, ketahanan, serta keamanan setiap konstruksi.' },
  { title: 'Pengurusan Izin PBG & SLF', description: 'Layanan profesional dalam pengurusan Persetujuan Bangunan Gedung (PBG) dan Sertifikat Laik Fungsi (SLF).' },
  { title: 'Perencanaan Wilayah', description: 'Perencanaan wilayah dalam upaya sistematis untuk mengatur dan memanfaatkan ruang untuk kegiatan permukiman.' },
  { title: 'Perencanaan Sumber Daya Air', description: 'Perencanaan sumber daya air merupakan proses strategis dalam mengelola ketersediaan, pemanfaatan, serta konservasi air secara terpadu.' },
  { title: 'Manajemen Proyek', description: 'Pendekatan sistematis dalam merencanakan, mengorganisasikan, melaksanakan, serta mengendalikan sumber daya secara efektif dan efisien.' },
  { title: 'Jasa Konstruksi Bangunan', description: 'Layanan yang mencakup perencanaan, pembangunan, dan pengawasan berbagai jenis bangunan dengan fokus pada kualitas, efisiensi, dan keselamatan.' },
] as const;

export const processSteps = [
  { title: 'Visit Project', description: 'Melakukan survei lapangan untuk memperoleh data dan memahami kondisi awal proyek.' },
  { title: 'Planning Design', description: 'Menyusun konsep serta rencana desain sesuai kebutuhan dan tujuan proyek.' },
  { title: 'Project Sketch', description: 'Membuat sketsa awal sebagai acuan visual sebelum tahap perancangan detail.' },
  { title: 'Start Working', description: 'Melaksanakan pekerjaan proyek sesuai rencana dan standar yang telah ditetapkan.' },
] as const;

export const projects = [
  { title: 'Pujasera Telogowaru Malang', image: 'pujasera-telogowaru.webp' },
  { title: 'UniTAG Gadget Dieng Malang', image: 'unitag-dieng.webp' },
  { title: 'Rumah Kost Tulusrejo Malang', image: 'kost-tulusrejo.webp' },
  { title: 'Rumah Salon Bandulan Malang', image: 'salon-bandulan.webp' },
  { title: 'Sport Center Gadang Malang', image: 'sport-center-gadang.webp' },
  { title: 'Rumah Dinoyo Malang', image: 'rumah-dinoyo.webp' },
  { title: 'Rumah Kost Griya Santha Malang', image: 'griya-santha.webp' },
  { title: 'Stand Eco Green Park Kota Batu', image: 'eco-green-park.webp' },
  { title: 'Rumah Kost Mendut Kota Malang', image: 'kost-mendut.webp' },
  { title: 'Mushola Sukorejo Pasuruan', image: 'mushola-sukorejo.webp' },
  { title: 'Rumah Watumujur II Malang', image: 'rumah-watumujur.webp' },
];

export const teamSocialPlatforms = [
  { key: 'facebook', name: 'Facebook', icon: 'fa-facebook-f' },
  { key: 'x', name: 'X', icon: null },
  { key: 'instagram', name: 'Instagram', icon: 'fa-instagram' },
  { key: 'linkedin', name: 'LinkedIn', icon: 'fa-linkedin-in' },
] as const;

type TeamMember = {
  name: string;
  role: string;
  image: string;
  socials?: Partial<Record<typeof teamSocialPlatforms[number]['key'], string>>;
};

export const director: TeamMember = { name: 'Ar. Nikko Medha, S. Ars, IAI', role: 'Director', image: 'avatar-3.webp' };

export const team: TeamMember[] = [
  { name: 'Bayu Rachmanda, S.T.', role: 'Civil & Structure Engineer', image: 'avatar-3.webp' },
  { name: 'Rahmad Aziz Saputra, S.T.', role: 'Water Resource Engineer', image: 'avatar-3.webp' },
  { name: 'Aisza I Setyaramadhan, S. Ars., M. Ars', role: 'Lead Architect & Interior Design', image: 'avatar-2.webp' },
  { name: 'Arga Leona', role: 'Drafter', image: 'avatar-3.webp' },
  { name: 'Hafid Waliyudin', role: 'Drafter', image: 'avatar-3.webp' },
  { name: 'Yusril Ihza M, S.T.', role: 'Civil & Structure Engineer', image: 'avatar-3.webp' },
  { name: 'Zainuri Abidin, S.T.', role: 'Mechanical & Electrical Engineer', image: 'avatar-3.webp' },
  { name: 'Anam Alfarizi', role: 'Drafter', image: 'avatar-3.webp' },
  { name: 'M. Rezky', role: 'Drafter', image: 'avatar-3.webp' },
];
