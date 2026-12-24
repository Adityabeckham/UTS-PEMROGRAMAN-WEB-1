# Project UTS — Recruiten.id (Portal Informasi Perusahaan & CRUD REST API)

Repository ini berisi **Project 1 (Frontend Website Portal Perusahaan & Karier)** dan **Project 2 (Backend CRUD REST API)** dalam satu repository sesuai ketentuan Ujian Tengah Semester (UTS).

---

## Struktur Repository

```text
├── project-1-frontend/                     # Project 1: Website Portal Informasi Perusahaan (Bootstrap 5 + JS)
│   ├── assets/
│   │   ├── *.png                           # Logo perusahaan (GoTo, traveloka, dst) & foto hero
│   │   └── screenshoot/                    # Screenshot halaman website & hasil uji API
│   ├── index.html                          # Halaman Utama Website (Hero Recruiten UI + Kumpulan Informasi Perusahaan)
│   ├── detail.html                         # Halaman Detail Informasi Perusahaan & Lowongan Kerja
│   ├── login.html                          # Halaman Login (Validasi Percabangan If JavaScript)
│   ├── register.html                       # Halaman Registrasi Akun
│   ├── dashboard.html                      # Halaman Menu Utama (Setelah Berhasil Login)
│   └── js/
│       ├── data.js                         # Data Dummy 6 Perusahaan & Lowongan
│       └── app.js                          # Fungsi Validasi Login, Registrasi, & Session Auth
├── project-2-backend-api/                  # Project 2: CRUD REST API (Node.js + Express)
│   ├── package.json
│   └── server.js                           # Endpoint CRUD API sesuai data dummy Project 1
├── UTS_Project2_Postman_Collection.json    # File Collection API Postman (Siap Import)
└── README.md                               # Dokumentasi & Screenshot Hasil Uji
```

---

## Cara Menjalankan Project

### 1. Project 1 (Website Frontend)
1. Buka folder `project-1-frontend/` lalu jalankan `index.html` di browser (atau gunakan extension **Live Server** di VS Code).
2. **Akun Demo Login:**
   - **Email:** `admin@recruiten.id`
   - **Password:** `admin123`
   *(Atau buat akun baru melalui halaman Registrasi).*

### 2. Project 2 (CRUD REST API)
1. Masuk ke folder `project-2-backend-api/`:
   ```bash
   cd project-2-backend-api
   npm install
   npm start
   ```
2. Server aktif di `http://localhost:3000`.
3. Import file `UTS_Project2_Postman_Collection.json` ke **Postman** untuk menguji endpoint `GET`, `POST`, `PUT`, dan `DELETE`.

---

## Deploy ke Vercel (1 Platform, 2 Project)

1. Push repository ini ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new), import repository yang sama **dua kali**:
   - **Project Frontend**: Root Directory = `project-1-frontend`, Framework Preset = **Other**, Build Command = kosong, Output Directory = `.`
   - **Project Backend API**: Root Directory = `project-2-backend-api`, Framework Preset = **Express** (terdeteksi otomatis)
3. Setelah deploy backend, uji endpoint publik, misalnya:
   - `GET https://<domain-backend>.vercel.app/`
   - `GET https://<domain-backend>.vercel.app/api/companies`
4. Import `UTS_Project2_Postman_Collection.json` ke Postman dan ganti `baseUrl` ke domain backend Vercel.

> Catatan: data API bersifat in-memory (serverless), sehingga perubahan data dapat kembali ke data dummy saat function cold start/restart.

---

## Catatan Konsistensi Project 1 ↔ Project 2

| Fitur CRUD | UI Dashboard (Project 1) | REST API (Project 2) |
|---|---|---|
| Create | Tombol **Tambah Perusahaan Baru** | `POST /api/companies` |
| Read | Tabel daftar + tombol **Detail** | `GET /api/companies` & `GET /api/companies/:id` |
| Update | Tombol **Edit** (modal Edit) | `PUT /api/companies/:id` |
| Delete | Tombol **Hapus** | `DELETE /api/companies/:id` |

- Data dummy 6 perusahaan (nama, kategori, tagline, lokasi, benefit, lowongan) **identik** antara `project-1-frontend/js/data.js` dan `project-2-backend-api/server.js`.
- Project 1 menyimpan data di `localStorage` (client-side), Project 2 menyimpan data in-memory di server — keduanya diuji sesuai ketentuan UTS (UI vs Postman).

---

## Screenshot Hasil Project 1 (Website)

1. **Halaman Utama Website**
   ![Halaman Utama](project-1-frontend/assets/screenshoot/ss-halaman-utama.png)
2. **Halaman Detail Informasi Perusahaan**
   ![Halaman Detail](project-1-frontend/assets/screenshoot/ss-halaman-detail-informasi-perusahaan.png)
3. **Halaman Registrasi**
   ![Halaman Registrasi](project-1-frontend/assets/screenshoot/ss-halaman-registrasi.png)
4. **Halaman Login**
   ![Halaman Login](project-1-frontend/assets/screenshoot/ss-halaman-login.png)
5. **Halaman Menu Utama (Dashboard)**
   ![Halaman Menu Utama](project-1-frontend/assets/screenshoot/ss-dashboard-admin-recruitment.png)

---

## Screenshot Hasil Uji Project 2 (Postman)

1. **Health Check (GET /)**
   ![Health Check](project-1-frontend/assets/screenshoot/ss-api-health-check-get.png)
2. **GET All Companies**
   ![GET All](project-1-frontend/assets/screenshoot/ss-api-getAll-companies.png)
3. **GET Company by ID**
   ![GET Detail](project-1-frontend/assets/screenshoot/ss-api-getCompanyByid-1.png)
4. **POST Create Company**
   ![POST Create](project-1-frontend/assets/screenshoot/ss-api-post-createnew-company.png)
5. **PUT Update Company**
   ![PUT Update](project-1-frontend/assets/screenshoot/ss-api-put-company.png)
6. **DELETE Company**
   ![DELETE](project-1-frontend/assets/screenshoot/ss-api-delete-companyByid-6.png)
