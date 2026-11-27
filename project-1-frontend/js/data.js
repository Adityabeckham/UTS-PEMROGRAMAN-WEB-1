// Data Dummy Informasi Perusahaan & Lowongan Rekrutmen (Recruiten.id)
const defaultCompanies = [
    {
        id: 1,
        name: "GoTo Financial (PT Dompet Karya Anak Bangsa)",
        category: "FinTech & Payments",
        badgeColor: "#4F46E5",
        badgeBg: "#EEF2FF",
        logoText: "GT",
        logo: "assets/goto-logo.png",
        tagline: "Membangun Ekosistem Keuangan Digital Terbesar di Asia Tenggara",
        location: "Jakarta Selatan, DKI Jakarta",
        workMode: "Hybrid",
        founded: "2015",
        employees: "1.000+ Karyawan",
        website: "https://www.gotocompany.com",
        email: "careers@gotofinancial.id",
        bannerImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
        hrAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
        hrName: "Nadia Kusuma",
        hrRole: "Tech Talent Acquisition Lead",
        summary: "Perusahaan teknologi finansial di balik GoPay & Midtrans yang memberdayakan jutaan merchant dan konsumen di Indonesia.",
        description: "GoTo Financial menghadirkan layanan pembayaran digital, pengelolaan kasir POS, serta solusi permodalan usaha yang inklusif. Kami mencari talenta teknologi terbaik untuk berinovasi dalam skala jutaan transaksi per detik dengan budaya kerja kolaboratif dan fleksibel.",
        benefits: ["Asuransi Kesehatan Keluarga", "Hybrid Working & Flexible Hours", "Tunjangan Laptop & WFH", "Budget Pengembangan Diri Tahunan"],
        openJobs: [
            { title: "Frontend Engineer (React / TypeScript)", type: "Full-time", salary: "Rp 14.000.000 - Rp 22.000.000", exp: "2-4 Tahun" },
            { title: "Backend Software Engineer (Go)", type: "Full-time", salary: "Rp 16.000.000 - Rp 25.000.000", exp: "3-5 Tahun" },
            { title: "UI/UX Product Designer", type: "Full-time", salary: "Rp 12.000.000 - Rp 18.000.000", exp: "1-3 Tahun" }
        ]
    },
    {
        id: 2,
        name: "PT Traveloka Indonesia",
        category: "Travel & Lifestyle Tech",
        badgeColor: "#0284C7",
        badgeBg: "#E0F2FE",
        logoText: "TV",
        logo: "assets/traveloka-logo.png",
        tagline: "Platform Perjalanan & Gaya Hidup Terdepan di Asia Tenggara",
        location: "BSD City, Tangerang",
        workMode: "Hybrid",
        founded: "2012",
        employees: "1.500+ Karyawan",
        website: "https://www.traveloka.com",
        email: "recruitment@traveloka.com",
        bannerImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80",
        hrAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80",
        hrName: "Rizky Pratama",
        hrRole: "Senior Engineering Recruiter",
        summary: "Menghubungkan jutaan pengguna dengan tiket penerbangan, hotel, atraksi wisata, dan layanan finansial perjalanan.",
        description: "PT Traveloka Indonesia membangun infrastruktur teknologi berskala global yang melayani lebih dari 100 juta unduhan aplikasi di Asia Tenggara. Tim engineering dan data kami terus berinovasi menggunakan AI dan cloud computing untuk pengalaman pemesanan yang mulus.",
        benefits: ["Voucher Liburan Tahunan", "Kantor Modern & Gym Fasilitas", "Asuransi Rawat Inap & Gigi", "Mentorship Global Tech Lead"],
        openJobs: [
            { title: "Fullstack Web Developer (Node.js & Next.js)", type: "Full-time", salary: "Rp 15.000.000 - Rp 23.000.000", exp: "2-4 Tahun" },
            { title: "Data Analyst - Growth Marketing", type: "Full-time", salary: "Rp 11.000.000 - Rp 16.500.000", exp: "1-3 Tahun" }
        ]
    },
    {
        id: 3,
        name: "PT Tokopedia Nusantara",
        category: "E-Commerce & Logistics",
        badgeColor: "#16A34A",
        badgeBg: "#DCFCE7",
        logoText: "TP",
        logo: "assets/tokopedia-logo.png",
        tagline: "Pemerataan Ekonomi Secara Digital untuk Seluruh Penjuru Negeri",
        location: "Kuningan, Jakarta Selatan",
        workMode: "Onsite / Hybrid",
        founded: "2009",
        employees: "2.000+ Karyawan",
        website: "https://www.tokopedia.com",
        email: "talent@tokopedia.com",
        bannerImage: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80",
        hrAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
        hrName: "Clarissa Wijaya",
        hrRole: "People Partner Specialist",
        summary: "Marketplace digital yang memberdayakan lebih dari 14 juta penjual lokal dan UMKM di seluruh Indonesia.",
        description: "PT Tokopedia Nusantara terus bertransformasi membangun ekosistem perdagangan digital dan pemenuhan logistik cerdas. Kami mengundang para kreator, engineer, dan analis bisnis yang memiliki semangat bertumbuh bersama untuk menciptakan dampak nyata bagi ekonomi digital.",
        benefits: ["Program Kepemilikan Saham", "Makan Siang & Snack Kantor", "Asuransi Kesehatan Lengkap", "Pelatihan Kepemimpinan"],
        openJobs: [
            { title: "Software Engineer - Mobile Android", type: "Full-time", salary: "Rp 14.500.000 - Rp 21.000.000", exp: "2+ Tahun" },
            { title: "Product Manager - Seller Experience", type: "Full-time", salary: "Rp 18.000.000 - Rp 28.000.000", exp: "3+ Tahun" }
        ]
    },
    {
        id: 4,
        name: "PT Ruangguru Raya Indonesia",
        category: "EdTech & AI Learning",
        badgeColor: "#7C3AED",
        badgeBg: "#F3E8FF",
        logoText: "RG",
        logo: "assets/ruangguru-logo.png",
        tagline: "Revolusi Akses Pendidikan Berkualitas Berbasis Teknologi",
        location: "Tebet, Jakarta Selatan",
        workMode: "Remote Friendly",
        founded: "2014",
        employees: "800+ Karyawan",
        website: "https://www.ruangguru.com",
        email: "jobs@ruangguru.com",
        bannerImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
        hrAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
        hrName: "Dimas Saputra",
        hrRole: "HR Business Partner",
        summary: "Perusahaan teknologi pendidikan terbesar di Indonesia dengan lebih dari 40 juta pengguna pelajar dan profesional.",
        description: "PT Ruangguru Raya Indonesia menggabungkan konten pendidikan interaktif, live teaching, dan tutor berbasis kecerdasan buatan (AI). Kami membuka kesempatan berkarier bagi talenta muda yang antusias membangun masa depan pendidikan Indonesia.",
        benefits: ["Akses Gratis Seluruh Kursus Skill Academy", "Remote Working Allowance", "Asuransi Jiwa & Kesehatan", "Cuti Ulang Tahun"],
        openJobs: [
            { title: "AI & Machine Learning Engineer", type: "Full-time", salary: "Rp 16.000.000 - Rp 26.000.000", exp: "2-4 Tahun" },
            { title: "Junior Frontend Developer (Vue / React)", type: "Full-time", salary: "Rp 8.500.000 - Rp 12.500.000", exp: "Fresh Graduate / 1 Tahun" }
        ]
    },
    {
        id: 5,
        name: "PT Xendit Digital Payment",
        category: "Financial Infrastructure",
        badgeColor: "#EA580C",
        badgeBg: "#FFEDD5",
        logoText: "XN",
        logo: "assets/xendit-logo.png",
        tagline: "Infrastruktur Pembayaran Modern untuk Bisnis Digital",
        location: "SCBD, Jakarta Selatan",
        workMode: "Hybrid",
        founded: "2015",
        employees: "650+ Karyawan",
        website: "https://www.xendit.co",
        email: "hiring@xendit.co",
        bannerImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80",
        hrAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
        hrName: "Amanda Putri",
        hrRole: "Regional Talent Lead",
        summary: "Menyediakan API payment gateway yang andal, aman, dan mudah diintegrasikan untuk startup hingga enterprise.",
        description: "PT Xendit Digital Payment memproses jutaan transaksi pembayaran setiap hari di Indonesia, Filipina, dan Asia Tenggara. Kami menjunjung tinggi budaya engineering excellence, dokumentasi API yang bersih, serta otonomi tim.",
        benefits: ["Kompensasi Kompetitif Standar Global", "MacBook Pro Terbaru", "Wellness & Mental Health Stipend", "Retreat Tahunan Tim"],
        openJobs: [
            { title: "API Integration & Solutions Engineer", type: "Full-time", salary: "Rp 15.000.000 - Rp 22.000.000", exp: "2-4 Tahun" },
            { title: "DevOps & Cloud Security Specialist", type: "Full-time", salary: "Rp 18.000.000 - Rp 27.000.000", exp: "3+ Tahun" }
        ]
    },
    {
        id: 6,
        name: "PT Agate International Studio",
        category: "Game & Interactive Media",
        badgeColor: "#DB2777",
        badgeBg: "#FCE7F3",
        logoText: "AG",
        logo: "assets/agate-logo.png",
        tagline: "Studio Pengembang Game Terbesar di Indonesia",
        location: "Bandung, Jawa Barat",
        workMode: "Onsite / Hybrid",
        founded: "2009",
        employees: "300+ Karyawan",
        website: "https://agate.id",
        email: "career@agate.id",
        bannerImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80",
        hrAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
        hrName: "Fajar Nugraha",
        hrRole: "Creative Talent Recruiter",
        summary: "Menciptakan game berkualitas dunia serta solusi gamifikasi interaktif untuk berbagai industri kreatif.",
        description: "Berbasis di Bandung, PT Agate International telah merilis puluhan judul game ke pasar global di platform PC, Konsol, dan Mobile. Kami mencari programmer, game designer, dan 3D artist yang memiliki passion tinggi di industri game.",
        benefits: ["Game Room & Konsol di Kantor", "Komunitas Hobi & Esports Internal", "Asuransi Kesehatan", "Fleksibilitas Jam Kerja Kreatif"],
        openJobs: [
            { title: "Unity Game Programmer (C#)", type: "Full-time", salary: "Rp 9.500.000 - Rp 16.000.000", exp: "1-3 Tahun" },
            { title: "3D Environment & Character Artist", type: "Full-time", salary: "Rp 8.500.000 - Rp 14.000.000", exp: "1-3 Tahun" }
        ]
    }
];

function getCompanies() {
    const stored = localStorage.getItem('recruiten_companies');
    if (!stored) {
        localStorage.setItem('recruiten_companies', JSON.stringify(defaultCompanies));
        return defaultCompanies;
    }
    // Sinkronkan field logo dari data default untuk data lama di localStorage
    return JSON.parse(stored).map(c => {
        const def = defaultCompanies.find(d => d.id === c.id);
        return def && !c.logo ? { ...c, logo: def.logo } : c;
    });
}

function saveCompanies(companies) {
    localStorage.setItem('recruiten_companies', JSON.stringify(companies));
}
