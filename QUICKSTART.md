# ABSENSI FADAM SCHOOL - Quick Start Guide

## 🚀 Memulai dalam 5 Menit

### 1. Pastikan MongoDB Berjalan
```bash
# Jika menggunakan MongoDB local
mongod

# Atau gunakan MongoDB Atlas (cloud)
# Edit .env di backend dengan connection string Anda
```

### 2. Setup Backend
```bash
cd backend
npm install
npm run dev
```

Server akan start di `http://localhost:5000`

### 3. Setup Frontend (Terminal Baru)
```bash
cd frontend
npm install
npm start
```

Aplikasi akan buka di `http://localhost:3000`

### 4. Login Menggunakan Demo Credentials
```
Guru:
- Username: username@guru
- Password: password

Siswa:
- Username: username@siswa
- Password: password
```

## 📋 Checklist Setup

- [ ] MongoDB berjalan
- [ ] Backend dependencies terinstall
- [ ] Frontend dependencies terinstall
- [ ] Backend running di port 5000
- [ ] Frontend running di port 3000
- [ ] Bisa login dengan demo credentials

## 🛠️ Troubleshooting

### Backend Error: Cannot connect to MongoDB
```bash
# Pastikan MongoDB sudah running
mongod

# Atau ubah MONGODB_URI di .env ke MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/absensi_fadam_school
```

### Frontend Error: CORS Error
```bash
# Backend sudah menjalankan CORS
# Pastikan REACT_APP_API_URL di frontend/.env benar:
REACT_APP_API_URL=http://localhost:5000/api
```

### Port Sudah Digunakan
```bash
# Ganti port di backend/.env
PORT=5001

# Ganti port di frontend (di terminal)
PORT=3001 npm start
```

## 📚 Struktur File Penting

### Backend
- `src/server.js` - Entry point
- `src/routes/` - API endpoints
- `src/controllers/` - Business logic
- `src/models/` - Database schemas

### Frontend
- `src/App.js` - Root component
- `src/pages/` - Page components
- `src/components/` - Reusable components
- `src/services/` - API calls

## 🔄 Workflow Pengembangan

1. **Edit code** di `src/` folder
2. **Backend auto-reload** dengan nodemon
3. **Frontend auto-reload** dengan React dev server
4. **Refresh browser** untuk melihat perubahan

## 💡 Tips

- Gunakan browser DevTools untuk debug
- Check backend console untuk error logs
- Check MongoDB untuk verify data tersimpan
- Gunakan Postman untuk test API directly

## 📞 Next Steps

1. Buat dummy data di MongoDB
2. Explore API menggunakan Postman
3. Customisasi style sesuai kebutuhan
4. Integrasikan face recognition API
5. Deploy ke production

Happy coding! 🎉
