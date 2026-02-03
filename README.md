# ABSENSI FADAM SCHOOL - Sistem Manajemen Absensi Sekolah

Aplikasi web modern untuk manajemen absensi sekolah dengan fitur-fitur lengkap untuk guru dan siswa.

## 🎯 Fitur Utama

### Untuk Guru (Pengajar)
- ✅ Absensi dengan verifikasi wajah
- 📓 Jurnal mengajar (tanpa batasan waktu)
- 📊 Input dan kelola nilai siswa
- 📋 Lihat tabel kehadiran kelas
- ⏰ Absensi terbatas: 06:50 - 07:30

### Untuk Siswa (Pelajar)
- ✅ Absensi hadir (dengan pemindaian wajah)
- 📝 Izin atau sakit (dengan keterangan)
- 📋 Lihat tabel kehadiran pribadi
- 📊 Lihat nilai-nilai mata pelajaran
- ⏰ Absensi terbatas: 07:00 - 08:00

## 🏗️ Struktur Proyek

```
ABSENSI_FADAM_SCHOOL/
├── backend/                 # Server Node.js/Express
│   ├── src/
│   │   ├── config/         # Konfigurasi database
│   │   ├── controllers/    # Logic bisnis
│   │   ├── middleware/     # Middleware auth
│   │   ├── models/         # Schema MongoDB
│   │   ├── routes/         # API routes
│   │   └── server.js       # Entry point server
│   ├── package.json
│   └── .env                # Environment variables
│
└── frontend/               # Aplikasi React
    ├── src/
    │   ├── components/     # Komponen reusable
    │   ├── context/        # Context API (Auth)
    │   ├── pages/          # Halaman aplikasi
    │   ├── services/       # API client
    │   ├── styles/         # CSS global
    │   ├── App.js          # Root component
    │   └── index.js        # Entry point
    ├── public/
    │   └── index.html
    ├── package.json
    └── .env                # Environment variables
```

## 📋 Schema Database

### Users Collection
```javascript
{
  username: String,          // Unik, lowercase
  email: String,            // Unik
  password: String,         // Hashed bcrypt
  firstName: String,
  lastName: String,
  role: 'guru' | 'siswa',
  photo: String,           // URL foto profil
  faceData: String,        // Base64 encoded untuk face recognition
  class: String,           // Kelas/Grade (10A, 11B, dll)
  nisn: String,            // Nomor Induk Siswa (untuk siswa)
  nip: String,             // Nomor Induk Pegawai (untuk guru)
  subject: String,         // Mata pelajaran yang diajar
}
```

### Attendance Collection
```javascript
{
  userId: ObjectId,
  date: Date,
  time: String,           // Format HH:mm
  status: 'hadir' | 'izin' | 'sakit' | 'alpa',
  location: {
    latitude: Number,
    longitude: Number
  },
  faceVerified: Boolean,
  permissionLetter: String,
  description: String,
}
```

### Journal Collection
```javascript
{
  teacherId: ObjectId,
  class: String,
  time: String,          // Format: HH:mm - HH:mm
  location: String,
  description: String,
  date: Date,
}
```

### Grade Collection
```javascript
{
  studentId: ObjectId,
  teacherId: ObjectId,
  subject: String,
  gradeType: 'daily' | 'quiz' | 'midterm' | 'final',
  score: Number,        // 0-100
  notes: String,
  date: Date,
}
```

## 🚀 Instalasi & Setup

### Prerequisites
- Node.js v14+
- MongoDB (local atau cloud)
- npm atau yarn

### Backend Setup

1. **Masuk ke direktori backend**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Konfigurasi environment**
Edit file `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/absensi_fadam_school
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

4. **Jalankan server**
```bash
# Development (dengan auto-reload)
npm run dev

# Production
npm start
```

Server akan berjalan di `http://localhost:5000`

### Frontend Setup

1. **Masuk ke direktori frontend**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Konfigurasi environment**
File `.env` sudah ada:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. **Jalankan aplikasi**
```bash
npm start
```

Aplikasi akan buka di `http://localhost:3000`

## 🔐 Autentikasi

### Login
- **Endpoint**: `POST /api/auth/login`
- **Body**: 
```json
{
  "username": "username@guru",
  "password": "password"
}
```

### Response
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "username": "username@guru",
    "firstName": "John",
    "lastName": "Doe",
    "role": "guru"
  }
}
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profil user (requires token)
- `PUT /api/auth/profile` - Update profil (requires token)

### Attendance
- `POST /api/attendance/mark` - Tandai absensi
- `GET /api/attendance/my` - Get absensi pribadi
- `GET /api/attendance/class` - Get absensi kelas (guru only)
- `PUT /api/attendance/:id` - Update status absensi (guru only)

### Journal
- `POST /api/journal` - Buat jurnal baru (guru only)
- `GET /api/journal` - Get jurnal guru (guru only)
- `PUT /api/journal/:id` - Update jurnal (guru only)
- `DELETE /api/journal/:id` - Hapus jurnal (guru only)

### Grades
- `POST /api/grade` - Buat nilai baru (guru only)
- `GET /api/grade/student/:id` - Get nilai siswa
- `GET /api/grade/class` - Get nilai kelas (guru only)
- `GET /api/grade/my` - Get nilai pribadi (siswa only)
- `PUT /api/grade/:id` - Update nilai (guru only)
- `DELETE /api/grade/:id` - Hapus nilai (guru only)

## 👥 Demo Credentials

### Guru
- Username: `username@guru`
- Password: `password`

### Siswa
- Username: `username@siswa`
- Password: `password`

## 🎨 Teknologi & Library

### Backend
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Token authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests
- **Express-validator** - Input validation
- **Multer** - File upload

### Frontend
- **React 18** - UI library
- **React Router v6** - Client routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **CSS3** - Styling

## 📝 Fitur Khusus

### Batasan Waktu Absensi
- **Guru**: 06:50 - 07:30 (40 menit)
- **Siswa**: 07:00 - 08:00 (60 menit)
- Sistem akan otomatis menutup absensi setelah jam yang ditentukan

### Sistem Status Absensi
- **Hadir**: Hadir dengan verifikasi wajah
- **Izin**: Tidak hadir dengan alasan izin
- **Sakit**: Tidak hadir karena sakit
- **Alpa**: Tidak hadir tanpa izin (default jika tidak ada data)

### Fitur Keamanan
- Password hashing dengan bcryptjs
- JWT token authentication
- Role-based access control (RBAC)
- Input validation dan sanitization
- CORS protection

## 🔮 Fitur Masa Depan

- [ ] Face recognition API integration
- [ ] Geolocation verification
- [ ] SMS/Email notifications
- [ ] Mobile app (React Native)
- [ ] Parent/Guardian portal
- [ ] Advanced analytics & reports
- [ ] Multi-language support
- [ ] Offline mode

## 📞 Support & Contact

Untuk pertanyaan atau feedback, silakan hubungi:
- Email: info@fadam-school.com
- Website: fadam-school.com

## 📄 Lisensi

MIT License - Bebas untuk digunakan dan dimodifikasi

---

**Dibuat dengan ❤️ untuk FADAM SCHOOL**
