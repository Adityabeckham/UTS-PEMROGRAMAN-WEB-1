const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Data Dummy Informasi Perusahaan & Lowongan (Identik dengan Project 1 - Recruiten.id)
let companies = [
    {
        id: 1,
        name: "GoTo Financial (PT Dompet Karya Anak Bangsa)",
        category: "FinTech & Payments",
        tagline: "Membangun Ekosistem Keuangan Digital Terbesar di Asia Tenggara",
        location: "Jakarta Selatan, DKI Jakarta",
        workMode: "Hybrid",
        founded: "2015",
        employees: "1.000+ Karyawan",
        website: "https://www.gotocompany.com",
        email: "careers@gotofinancial.id",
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
        tagline: "Platform Perjalanan & Gaya Hidup Terdepan di Asia Tenggara",
        location: "BSD City, Tangerang",
        workMode: "Hybrid",
        founded: "2012",
        employees: "1.500+ Karyawan",
        website: "https://www.traveloka.com",
        email: "recruitment@traveloka.com",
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
        tagline: "Pemerataan Ekonomi Secara Digital untuk Seluruh Penjuru Negeri",
        location: "Kuningan, Jakarta Selatan",
        workMode: "Onsite / Hybrid",
        founded: "2009",
        employees: "2.000+ Karyawan",
        website: "https://www.tokopedia.com",
        email: "talent@tokopedia.com",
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
        tagline: "Revolusi Akses Pendidikan Berkualitas Berbasis Teknologi",
        location: "Tebet, Jakarta Selatan",
        workMode: "Remote Friendly",
        founded: "2014",
        employees: "800+ Karyawan",
        website: "https://www.ruangguru.com",
        email: "jobs@ruangguru.com",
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
        tagline: "Infrastruktur Pembayaran Modern untuk Bisnis Digital",
        location: "SCBD, Jakarta Selatan",
        workMode: "Hybrid",
        founded: "2015",
        employees: "650+ Karyawan",
        website: "https://www.xendit.co",
        email: "hiring@xendit.co",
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
        tagline: "Studio Pengembang Game Terbesar di Indonesia",
        location: "Bandung, Jawa Barat",
        workMode: "Onsite / Hybrid",
        founded: "2009",
        employees: "300+ Karyawan",
        website: "https://agate.id",
        email: "career@agate.id",
        summary: "Menciptakan game berkualitas dunia serta solusi gamifikasi interaktif untuk berbagai industri kreatif.",
        description: "Berbasis di Bandung, PT Agate International telah merilis puluhan judul game ke pasar global di platform PC, Konsol, dan Mobile. Kami mencari programmer, game designer, dan 3D artist yang memiliki passion tinggi di industri game.",
        benefits: ["Game Room & Konsol di Kantor", "Komunitas Hobi & Esports Internal", "Asuransi Kesehatan", "Fleksibilitas Jam Kerja Kreatif"],
        openJobs: [
            { title: "Unity Game Programmer (C#)", type: "Full-time", salary: "Rp 9.500.000 - Rp 16.000.000", exp: "1-3 Tahun" },
            { title: "3D Environment & Character Artist", type: "Full-time", salary: "Rp 8.500.000 - Rp 14.000.000", exp: "1-3 Tahun" }
        ]
    }
];

app.get('/', (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Welcome to Recruiten.id CRUD API (Project 2 UTS)",
        endpoints: {
            getAll: "GET /api/companies",
            getById: "GET /api/companies/:id",
            create: "POST /api/companies",
            update: "PUT /api/companies/:id",
            delete: "DELETE /api/companies/:id"
        }
    });
});

// 1. READ ALL
app.get('/api/companies', (req, res) => {
    const { category, search } = req.query;
    let result = [...companies];

    if (category) {
        result = result.filter(c => c.category.toLowerCase().includes(category.toLowerCase()));
    }
    if (search) {
        result = result.filter(c =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.location.toLowerCase().includes(search.toLowerCase())
        );
    }

    res.status(200).json({
        status: "success",
        total: result.length,
        data: result
    });
});

// 2. READ BY ID
app.get('/api/companies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const company = companies.find(c => c.id === id);

    if (!company) {
        return res.status(404).json({
            status: "error",
            message: `Perusahaan dengan ID ${id} tidak ditemukan.`
        });
    }

    res.status(200).json({
        status: "success",
        data: company
    });
});

// 3. CREATE
app.post('/api/companies', (req, res) => {
    const { name, category, tagline, location, workMode, founded, employees, website, email, summary, description, benefits, openJobs } = req.body;

    if (!name || !category || !location || !email) {
        return res.status(400).json({
            status: "error",
            message: "Field wajib (name, category, location, email) harus diisi!"
        });
    }

    const newId = companies.length > 0 ? Math.max(...companies.map(c => c.id)) + 1 : 1;
    const newCompany = {
        id: newId,
        name,
        category,
        tagline: tagline || "Membangun Solusi Inovatif untuk Masa Depan",
        location,
        workMode: workMode || "Hybrid",
        founded: founded || "2024",
        employees: employees || "100+ Karyawan",
        website: website || "https://example.co.id",
        email,
        summary: summary || description || "Ringkasan profil perusahaan.",
        description: description || summary || "Deskripsi lengkap profil dan budaya kerja perusahaan.",
        benefits: Array.isArray(benefits) ? benefits : ["Asuransi Kesehatan", "Hybrid Working"],
        openJobs: Array.isArray(openJobs) ? openJobs : [
            { title: "Software Engineer", type: "Full-time", salary: "Rp 12.000.000 - Rp 18.000.000", exp: "1-3 Tahun" }
        ]
    };

    companies.push(newCompany);

    res.status(201).json({
        status: "success",
        message: "Data perusahaan berhasil ditambahkan.",
        data: newCompany
    });
});

// 4. UPDATE
app.put('/api/companies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = companies.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: "error",
            message: `Perusahaan dengan ID ${id} tidak ditemukan.`
        });
    }

    companies[index] = {
        ...companies[index],
        ...req.body,
        id: id
    };

    res.status(200).json({
        status: "success",
        message: "Data perusahaan berhasil diperbarui.",
        data: companies[index]
    });
});

// 5. DELETE
app.delete('/api/companies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = companies.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: "error",
            message: `Perusahaan dengan ID ${id} tidak ditemukan.`
        });
    }

    const deletedCompany = companies.splice(index, 1)[0];

    res.status(200).json({
        status: "success",
        message: `Perusahaan '${deletedCompany.name}' berhasil dihapus.`,
        data: deletedCompany
    });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server Recruiten.id CRUD API berjalan di http://localhost:${PORT}`);
    });
}

module.exports = app;
