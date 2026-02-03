# Installation Guide - ABSENSI FADAM SCHOOL

## Prerequisites

Sebelum memulai, pastikan Anda telah menginstall:

### Windows
1. **Node.js** (v14+)
   - Download dari https://nodejs.org/
   - Pilih LTS version
   - Install dengan default options
   - Verify: Buka Command Prompt/PowerShell, ketik: `node --version` & `npm --version`

2. **MongoDB**
   - **Option A: Local MongoDB**
     - Download Community Edition dari https://www.mongodb.com/try/download/community
     - Install dengan default options
     - Start service: MongoDB akan auto-start setelah install
   
   - **Option B: MongoDB Atlas (Cloud)**
     - Go to https://www.mongodb.com/cloud/atlas
     - Create free account
     - Create cluster
     - Get connection string
     - Update MONGODB_URI di backend/.env

3. **Git** (Optional)
   - Download dari https://git-scm.com/
   - Install dengan default options

4. **Code Editor** (Visual Studio Code recommended)
   - Download dari https://code.visualstudio.com/
   - Install

---

## Step-by-Step Installation

### Step 1: Extract Project Files

1. Extract `ABSENSI_FADAM_SCHOOL.zip` ke lokasi yang diinginkan
2. Navigate ke folder: `cd ABSENSI_FADAM_SCHOOL`

### Step 2: Setup Backend

1. **Open Terminal/PowerShell in Backend Folder**
   ```bash
   cd backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   (Ini akan mengunduh semua packages yang diperlukan - tunggu 2-5 menit)

3. **Verify .env File**
   ```
   backend/.env harus berisi:
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/absensi_fadam_school
   JWT_SECRET=your_jwt_secret_key_change_this_in_production
   NODE_ENV=development
   ```

4. **Start Backend Server**
   ```bash
   npm run dev
   ```
   
   Output yang diharapkan:
   ```
   MongoDB Connected: localhost
   Server running on port 5000
   Environment: development
   ```

   **Keep this terminal open!** Backend harus terus berjalan.

### Step 3: Setup Frontend (Open NEW Terminal)

1. **Open Terminal/PowerShell in Frontend Folder**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   (Tunggu 3-5 menit)

3. **Verify .env File**
   ```
   frontend/.env harus berisi:
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start Frontend Server**
   ```bash
   npm start
   ```
   
   Browser akan otomatis membuka http://localhost:3000
   
   Tunggu hingga Anda melihat:
   ```
   Compiled successfully!
   ```

### Step 4: Seed Database (Create Demo Data)

1. **Open NEW Terminal** in backend folder
   ```bash
   cd backend
   npm run seed
   ```
   
   Output:
   ```
   ✓ Created sample users
   ✓ Created sample attendance
   ✓ Created sample journal
   ✓ Created sample grades
   ✅ Database seeded successfully!
   
   Demo Credentials:
   Guru:
     Username: username@guru
     Password: password
   
   Siswa:
     Username: username@siswa
     Password: password
   ```

### Step 5: Login ke Aplikasi

1. Browser sudah menampilkan login page di http://localhost:3000
2. Login dengan credentials:
   - **Guru**: username@guru / password
   - **Siswa**: username@siswa / password
3. Anda sekarang bisa menggunakan aplikasi!

---

## Troubleshooting

### Problem: "npm command not found"
**Solution**: Node.js belum terinstall atau belum di-restart
```bash
# Verify installation
node --version
npm --version

# Jika tidak tampil, reinstall Node.js dan restart computer
```

### Problem: "Cannot connect to MongoDB"
**Solution**: MongoDB belum running
```bash
# Windows - MongoDB service harus auto-start
# Jika tidak, buka Services dan start MongoDB

# Atau gunakan MongoDB Atlas (cloud)
# Edit backend/.env:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/absensi_fadam_school
```

### Problem: "Port 5000 already in use"
**Solution**: Ubah port di backend/.env
```bash
# backend/.env
PORT=5001

# Restart npm run dev
```

### Problem: "Port 3000 already in use"
**Solution**: Start frontend dengan port berbeda
```bash
# Di frontend folder
PORT=3001 npm start
```

### Problem: "CORS error in browser console"
**Solution**: Pastikan backend running dan REACT_APP_API_URL benar
```
# frontend/.env
REACT_APP_API_URL=http://localhost:5000/api
```

### Problem: Dependencies error saat npm install
**Solution**: Clear cache dan reinstall
```bash
# Di folder yang error (backend atau frontend)
npm cache clean --force
rm -r node_modules
npm install
```

### Problem: "Cannot find module" error
**Solution**: Dependencies tidak terinstall dengan benar
```bash
# Reinstall semua dependencies
npm install

# Atau install specific package
npm install [package-name]
```

---

## Cara Menggunakan

### 1. Sebagai Guru

1. Login dengan: **username@guru** / **password**
2. Anda akan melihat:
   - ✅ Absensi (dengan fitur wajah scan)
   - 📓 Jurnal (input pembelajaran harian)
   - 📊 Tabel Nilai (input dan kelola nilai siswa)
   - 📋 Tabel Kehadiran (lihat absensi siswa)

3. **Absensi Guru**: Bisa absen jam 06:50 - 07:30
4. **Input Jurnal**: Bisa kapan saja (tanpa batasan)
5. **Input Nilai**: Pilih siswa, mata pelajaran, tipe penilaian, nilai

### 2. Sebagai Siswa

1. Login dengan: **username@siswa** / **password**
2. Anda akan melihat:
   - ✅ Absensi (hadir/izin/sakit)
   - 📋 Tabel Kehadiran (histori absensi)
   - 📊 Nilai (melihat nilai yang diberikan guru)

3. **Absensi Siswa**: Bisa absen jam 07:00 - 08:00
4. **Status**: Pilih Hadir (wajah scan), Izin, atau Sakit
5. **Lihat Nilai**: Akses menu Nilai untuk melihat semua nilai

---

## Folder Structure

```
ABSENSI_FADAM_SCHOOL/
├── backend/                 # Server Node.js
│   ├── src/
│   │   ├── config/         # Database config
│   │   ├── controllers/    # Business logic
│   │   ├── middleware/     # Auth middleware
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API routes
│   │   └── server.js       # Main server
│   ├── package.json
│   ├── .env               # Configuration
│   └── seed.js            # Demo data
│
└── frontend/              # React app
    ├── src/
    │   ├── components/   # React components
    │   ├── context/      # Auth context
    │   ├── pages/        # Page components
    │   ├── services/     # API calls
    │   ├── styles/       # CSS
    │   ├── App.js        # Root component
    │   └── index.js      # Entry point
    ├── public/
    │   └── index.html
    ├── package.json
    └── .env             # Config
```

---

## Terminal Commands Summary

```bash
# Backend
cd backend
npm install              # Install dependencies
npm run dev             # Start development server
npm run seed            # Create demo data
npm start               # Production start

# Frontend
cd frontend
npm install              # Install dependencies
npm start               # Start dev server
npm run build           # Build for production

# Root level
npm run backend         # Start backend only
npm run frontend        # Start frontend only
npm run seed           # Create demo data
```

---

## Next Steps

1. ✅ Selesai dengan setup
2. 🎯 Explore semua fitur
3. 📚 Baca API_DOCUMENTATION.md untuk detail API
4. 🔧 Customize sesuai kebutuhan
5. 🚀 Deploy ke production

---

## Support

Jika ada masalah:
1. Check terminal error messages
2. Verify MongoDB running
3. Clear npm cache: `npm cache clean --force`
4. Restart terminal dan servers

---

**Happy coding! 🎉**
