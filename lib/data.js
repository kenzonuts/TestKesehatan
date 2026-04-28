export const user = {
  name: "Andi",
  role: "orang_tua",
  email: "andi@example.com",
  avatar: "👨‍👦",
};

export const child = {
  name: "Budi",
  age: 10,
  grade: "Kelas 4 SD",
  avatar: "🧒",
};

export const growthData = [
  { date: "Jan", height: 120, weight: 25 },
  { date: "Feb", height: 121, weight: 25.4 },
  { date: "Mar", height: 122, weight: 26 },
  { date: "Apr", height: 122.5, weight: 26.3 },
  { date: "Mei", height: 123, weight: 26.8 },
  { date: "Jun", height: 124, weight: 27.2 },
];

export const modules = [
  {
    id: 1,
    title: "Sarapan Juara",
    description:
      "Pelajari kenapa sarapan adalah kunci konsentrasi & energi sepanjang hari di sekolah.",
    progress: 80,
    duration: "8 menit",
    level: "Pemula",
    emoji: "🍳",
    color: "from-primary-100 to-primary-50",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    points: 10,
  },
  {
    id: 2,
    title: "Musuh GGL (Gula, Garam, Lemak)",
    description:
      "Kenali musuh tersembunyi di jajanan favoritmu. Hindari berlebihan agar tetap bugar!",
    progress: 30,
    duration: "10 menit",
    level: "Menengah",
    emoji: "🍩",
    color: "from-secondary-100 to-secondary-50",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    points: 10,
  },
  {
    id: 3,
    title: "Tulang Kuat",
    description:
      "Susu, ikan, dan sinar matahari pagi — rahasia tinggi optimal & tulang sehat.",
    progress: 0,
    duration: "7 menit",
    level: "Pemula",
    emoji: "🦴",
    color: "from-blue-100 to-blue-50",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    points: 10,
  },
  {
    id: 4,
    title: "Pahlawan Protein",
    description:
      "Telur, tempe, ayam — temukan kekuatan super protein untuk pertumbuhan otot & otak.",
    progress: 0,
    duration: "9 menit",
    level: "Pemula",
    emoji: "🥚",
    color: "from-yellow-100 to-yellow-50",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    points: 10,
  },
  {
    id: 5,
    title: "Air Putih Ajaib",
    description:
      "Cukup minum air putih bikin fokus & nggak gampang lelah. Berapa banyak idealnya?",
    progress: 0,
    duration: "5 menit",
    level: "Pemula",
    emoji: "💧",
    color: "from-sky-100 to-sky-50",
    points: 10,
  },
  {
    id: 6,
    title: "Sayur & Buah Pelangi",
    description:
      "Setiap warna sayur & buah punya manfaat berbeda. Kombinasikan untuk perlindungan maksimal!",
    progress: 0,
    duration: "8 menit",
    level: "Menengah",
    emoji: "🥗",
    color: "from-pink-100 to-pink-50",
    points: 10,
  },
];

export const initialBadges = ["Pahlawan Protein", "Detektif Gizi"];

export const allBadges = [
  { name: "Pahlawan Protein", emoji: "🥚", desc: "Selesaikan modul protein" },
  { name: "Detektif Gizi", emoji: "🔍", desc: "Cek gizi pertama kali" },
  { name: "Sarapan Juara", emoji: "🍳", desc: "Selesaikan modul sarapan" },
  { name: "Penjaga Tulang", emoji: "🦴", desc: "Selesaikan modul tulang" },
  { name: "Pahlawan Air", emoji: "💧", desc: "Selesaikan modul air putih" },
  { name: "Master Pelangi", emoji: "🌈", desc: "Selesaikan modul sayur & buah" },
];

export const kantinFoods = [
  {
    id: 1,
    name: "Nasi Telur Tempe",
    desc: "Karbo + protein lengkap. Bekal favorit untuk hari sekolah panjang.",
    price: "Rp 8.000",
    tags: ["protein", "murah"],
    emoji: "🍱",
  },
  {
    id: 2,
    name: "Bubur Kacang Hijau",
    desc: "Hangat, manis pas, kaya serat dan zat besi. Cocok untuk sarapan.",
    price: "Rp 5.000",
    tags: ["murah", "cepat"],
    emoji: "🥣",
  },
  {
    id: 3,
    name: "Sandwich Telur Sayur",
    desc: "Roti gandum + telur + selada. Praktis & mengenyangkan.",
    price: "Rp 10.000",
    tags: ["protein", "cepat"],
    emoji: "🥪",
  },
  {
    id: 4,
    name: "Susu UHT Cokelat",
    desc: "Sumber kalsium pilihan. Nikmat dingin di tengah jam istirahat.",
    price: "Rp 6.000",
    tags: ["kalsium", "cepat"],
    emoji: "🥛",
  },
  {
    id: 5,
    name: "Pisang & Kurma",
    desc: "Snack alami, kaya kalium dan energi cepat sebelum olahraga.",
    price: "Rp 4.000",
    tags: ["murah", "cepat"],
    emoji: "🍌",
  },
  {
    id: 6,
    name: "Sop Ayam Bening",
    desc: "Kuah hangat, ayam suwir, wortel & buncis. Komplit & tidak berminyak.",
    price: "Rp 12.000",
    tags: ["protein"],
    emoji: "🍲",
  },
];

export const communityPosts = [
  {
    id: 1,
    title: "Tips bikin Budi suka makan sayur",
    content:
      "Aku coba bentuk sayur jadi karakter lucu di piring. Sekarang dia request brokoli sendiri! Ada yang punya tips lain?",
    username: "Bunda Andi",
    role: "Orang Tua",
    likes: 24,
    comments: 8,
    avatar: "👩",
    time: "2 jam lalu",
  },
  {
    id: 2,
    title: "Modul Sarapan Juara bagus banget!",
    content:
      "Murid-murid jadi semangat sarapan setelah nonton video di modul ini. Recommended buat ortu lain.",
    username: "Bu Sinta",
    role: "Guru",
    likes: 41,
    comments: 12,
    avatar: "👩‍🏫",
    time: "5 jam lalu",
  },
  {
    id: 3,
    title: "Ide bekal anti bosan",
    content:
      "Senin nasi tempe, Selasa sandwich, Rabu nasi goreng sayur. Variasi bikin anak nggak bosen!",
    username: "Pak Roni",
    role: "Orang Tua",
    likes: 17,
    comments: 4,
    avatar: "👨",
    time: "1 hari lalu",
  },
  {
    id: 4,
    title: "Stunting itu bisa dicegah!",
    content:
      "1000 hari pertama itu emas. Yuk fokus protein, sayur, buah & susu setiap hari. Kita cegah bareng!",
    username: "Dr. Maya",
    role: "Ahli Gizi",
    likes: 88,
    comments: 23,
    avatar: "👩‍⚕️",
    time: "2 hari lalu",
  },
];

export const features = [
  {
    title: "Learning Hub",
    desc: "Modul interaktif gizi & stunting dengan video dan kuis.",
    href: "/learning",
    emoji: "📚",
    color: "bg-primary-50 text-primary-600",
  },
  {
    title: "Cek Gizi",
    desc: "Cek BMI dan status gizi anak dengan satu ketukan.",
    href: "/cek-gizi",
    emoji: "📊",
    color: "bg-secondary-50 text-secondary-500",
  },
  {
    title: "Kantin Virtual",
    desc: "Inspirasi menu sehat, murah, dan praktis untuk sekolah.",
    href: "/kantin",
    emoji: "🍱",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    title: "Komunitas",
    desc: "Diskusi bareng orang tua, guru, dan ahli gizi.",
    href: "/community",
    emoji: "💬",
    color: "bg-blue-50 text-blue-600",
  },
];
