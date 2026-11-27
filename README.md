# Project UTS — Recruiten.id (Portal Informasi Perusahaan & CRUD REST API)

Repository ini berisi **Project 1 (Frontend Website Portal Perusahaan & Karier)** dan **Project 2 (Backend CRUD REST API)** dalam satu repository sesuai ketentuan Ujian Tengah Semester (UTS).

---

## Struktur Repository

```text
├── project-1-frontend/                      # Project 1: Website Portal Informasi Perusahaan (Bootstrap 5 + JS)
|   ├── assets/
│       ├── screenshoot
│   ├── index.html                       # Halaman Utama Website (Hero Recruiten UI + Kumpulan Informasi Perusahaan)
│   ├── detail.html                      # Halaman Detail Informasi Perusahaan & Lowongan Kerja
│   ├── login.html                       # Halaman Login (Validasi Percabangan If JavaScript)
│   ├── register.html                    # Halaman Registrasi Akun
│   ├── dashboard.html                   # Halaman Menu Utama (Setelah Berhasil Login)
│   └── js/
│       ├── data.js                      # Data Dummy 6 Perusahaan & Lowongan
│       └── app.js                       # Fungsi Validasi Login, Registrasi, & Session Auth
├── project-2-api/                       # Project 2: CRUD REST API (Node.js + Express)
│   ├── package.json
│   └── server.js                        # Endpoint CRUD API sesuai data dummy Project 1
├── UTS_Project2_Postman_Collection.json # File Collection API Postman (Siap Import)
└── README.md                            # Dokumentasi & Screenshot Hasil Uji
```

---

## Cara Menjalankan Project

### 1. Project 1 (Website Frontend)
1. Buka folder `project-1-web/` lalu jalankan `index.html` di browser (atau gunakan extension **Live Server** di VS Code).
2. **Akun Demo Login:**
   - **Email:** `admin@recruiten.id`
   - **Password:** `admin123`
   *(Atau buat akun baru melalui halaman Registrasi).*

> **Penting:** Ganti teks `@Copyright by 24552011066_ADITYA BECKHAM_TIF RP 24B CID` pada bagian footer di seluruh file `.html` dengan identitas Anda sebelum dikumpulkan.

### 2. Project 2 (CRUD REST API)
1. Masuk ke folder `project-2-api/`:
   ```bash
   cd project-2-api
   npm install
   npm start
   ```
2. Server aktif di `http://localhost:3000`.
3. Import file `UTS_Project2_Postman_Collection.json` ke **Postman** untuk menguji endpoint `GET`, `POST`, `PUT`, dan `DELETE`.

---

## Screenshot Hasil Project 1 (Website)

1. **Halaman Utama Website**
   ![Halaman Utama](screenshots/01-halaman-utama.png)
2. **Halaman Detail Informasi Perusahaan**
   ![Halaman Detail](screenshots/02-halaman-detail.png)
3. **Halaman Registrasi**
   ![Halaman Registrasi](screenshots/03-halaman-registrasi.png)
4. **Halaman Login**
   ![Halaman Login](screenshots/04-halaman-login.png)
5. **Halaman Menu Utama (Dashboard)**
   ![Halaman Menu Utama](screenshots/05-menu-utama.png)

---

## Screenshot Hasil Uji Project 2 (Postman)

1. **GET All Companies**
   ![GET All](screenshots/api-01-get-all.png)
2. **GET Company by ID**
   ![GET Detail](screenshots/api-02-get-id.png)
3. **POST Create Company**
   ![POST Create](screenshots/api-03-post.png)
4. **PUT Update Company**
   ![PUT Update](screenshots/api-04-put.png)
5. **DELETE Company**
   ![DELETE](screenshots/api-05-delete.png)
