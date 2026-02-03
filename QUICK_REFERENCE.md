# 📱 ABSENSI FADAM SCHOOL - Quick Reference Card

## 🎯 Project At A Glance

### What is it?
A complete web application for managing school attendance with features for teachers and students.

### Tech Stack
**Backend**: Node.js + Express + MongoDB
**Frontend**: React + Axios
**Auth**: JWT Tokens

### Time Limits
- 👨‍🏫 Teachers: 06:50 - 07:30
- 👨‍🎓 Students: 07:00 - 08:00

---

## 🚀 Quick Start (5 Minutes)

### Step 1: Backend
```bash
cd backend
npm install
npm run dev
```
✅ Server running on http://localhost:5000

### Step 2: Frontend (New Terminal)
```bash
cd frontend
npm install
npm start
```
✅ App running on http://localhost:3000

### Step 3: Create Demo Data
```bash
cd backend
npm run seed
```
✅ Sample data created

### Step 4: Login
```
Guru: username@guru / password
Siswa: username@siswa / password
```

---

## 📁 File Structure

### Backend `/backend`
```
src/
├── server.js          ← Main entry
├── config/database.js ← MongoDB connection
├── controllers/       ← Business logic
├── middleware/auth.js ← Authentication
├── models/           ← Database schemas
└── routes/           ← API endpoints
```

### Frontend `/frontend`
```
src/
├── App.js            ← Root component
├── pages/            ← Full pages
├── components/       ← Reusable parts
├── context/          ← State management
├── services/         ← API calls
└── styles/index.css  ← Styling
```

---

## 🔐 Login Credentials

| Role | Username | Password | Access |
|------|----------|----------|--------|
| Guru | username@guru | password | Absensi, Jurnal, Nilai, Kehadiran |
| Siswa | username@siswa | password | Absensi, Kehadiran, Nilai (view) |

---

## 📊 Database

### Collections (4)
1. **Users** - Teachers & Students
2. **Attendance** - Mark present/absent
3. **Journal** - Teaching logs
4. **Grade** - Student scores

### Connection
```
Local: mongodb://localhost:27017/absensi_fadam_school
Cloud: mongodb+srv://user:pass@cluster.mongodb.net/absensi_fadam_school
```

---

## 🔗 API Endpoints (18)

### Auth
- POST `/auth/login` - Login
- POST `/auth/register` - Register
- GET `/auth/profile` - Get profile
- PUT `/auth/profile` - Update profile

### Attendance (4 endpoints)
- POST `/attendance/mark` - Mark attendance
- GET `/attendance/my` - My attendance
- GET `/attendance/class` - Class attendance
- PUT `/attendance/:id` - Update status

### Journal (4 endpoints)
- POST `/journal` - Create
- GET `/journal` - Get all
- PUT `/journal/:id` - Update
- DELETE `/journal/:id` - Delete

### Grade (6 endpoints)
- POST `/grade` - Create
- GET `/grade/my` - My grades
- GET `/grade/student/:id` - Student grades
- GET `/grade/class` - Class grades
- PUT `/grade/:id` - Update
- DELETE `/grade/:id` - Delete

---

## 💻 Important Commands

### Backend
```bash
npm install        # Install packages
npm run dev       # Start with auto-reload
npm start         # Start production
npm run seed      # Create demo data
```

### Frontend
```bash
npm install       # Install packages
npm start         # Start dev server
npm run build     # Build for production
```

---

## 🎨 UI Structure

```
┌─────────────────────────────────┐
│      NAVBAR (Blue Bar)          │
│  Logo | Welcome Message | Menu  │
├──────────────┬──────────────────┤
│   SIDEBAR    │    CONTENT       │
│  • Absensi   │   Main Page      │
│  • Jurnal    │   - Forms        │
│  • Nilai     │   - Tables       │
│  • Kehadiran │   - Info         │
└──────────────┴──────────────────┘
```

---

## 🔑 Key Features

### 👨‍🏫 Teachers Can
✅ Mark own attendance
✅ Write teaching journal
✅ Input student grades
✅ View class attendance
✅ Manage student records

### 👨‍🎓 Students Can
✅ Mark own attendance
✅ Submit absence reasons
✅ View attendance history
✅ Check grades
✅ Edit profile

---

## 📋 Status Types

| Status | Color | Meaning |
|--------|-------|---------|
| Hadir | 🟢 Green | Present |
| Izin | 🟡 Yellow | Permission/Leave |
| Sakit | 🔵 Blue | Sick |
| Alpa | 🔴 Red | Absent |

---

## 🔒 Security

- ✅ Password hashing (bcryptjs)
- ✅ JWT token auth
- ✅ Role-based access
- ✅ Input validation
- ✅ Error protection

---

## ⚡ Common Issues

### "MongoDB not connected"
→ Start MongoDB: `mongod`

### "Port 5000 in use"
→ Change PORT in `.env`

### "CORS error"
→ Ensure backend is running on port 5000

### "Can't login"
→ Run `npm run seed` to create demo data

### "API calls fail"
→ Check `REACT_APP_API_URL` in frontend `.env`

---

## 📚 Documentation

| File | What's Inside |
|------|---------------|
| README.md | Overview & features |
| QUICKSTART.md | Fast setup guide |
| INSTALLATION.md | Detailed setup |
| API_DOCUMENTATION.md | All endpoints |
| DEPLOYMENT.md | Go live guide |
| TROUBLESHOOTING.md | Fix issues |

---

## 🎯 Feature Checklist

### Implemented ✅
- [x] User authentication
- [x] Two user roles (Guru/Siswa)
- [x] Attendance marking
- [x] Time window validation
- [x] Journal management
- [x] Grade management
- [x] Responsive UI
- [x] API endpoints
- [x] Database models
- [x] Error handling

### Ready to Add
- [ ] Face recognition
- [ ] Geolocation verification
- [ ] Email notifications
- [ ] Mobile app
- [ ] Advanced analytics

---

## 🚀 Deployment Quick Links

| Provider | Guide |
|----------|-------|
| Heroku | See DEPLOYMENT.md |
| AWS EC2 | See DEPLOYMENT.md |
| DigitalOcean | See DEPLOYMENT.md |
| Vercel | See DEPLOYMENT.md |
| Netlify | See DEPLOYMENT.md |

---

## 📞 Need Help?

1. **Check Documentation**
   - README.md → Overview
   - API_DOCUMENTATION.md → API help
   - TROUBLESHOOTING.md → Common issues

2. **Check Logs**
   - Backend terminal for errors
   - Browser console (F12) for frontend errors

3. **Verify Setup**
   - MongoDB running? `mongosh`
   - Backend running? `http://localhost:5000/api/health`
   - Frontend running? `http://localhost:3000`

4. **Test Login**
   - Use demo credentials
   - Check if seed data created

---

## 🎓 Learn More

### Backend Concepts
- Express.js routing
- MongoDB aggregation
- JWT authentication
- Middleware design

### Frontend Concepts
- React hooks
- Context API
- Form handling
- API integration

### Database
- Schema design
- Indexing
- Relationships
- Queries

---

## ✨ Project Statistics

- **Files**: 30+
- **Code**: 5000+ lines
- **Endpoints**: 18
- **Collections**: 4
- **Components**: 10+
- **Pages**: 6

---

## 🏆 Quality Features

✅ Production-ready code
✅ Comprehensive documentation
✅ Security best practices
✅ Error handling
✅ Responsive design
✅ Modular architecture
✅ Easy customization
✅ Scalable foundation

---

## 💡 Pro Tips

1. **Always backup data**: `mongodump --out ./backup`
2. **Use strong secrets**: Change JWT_SECRET in production
3. **Monitor logs**: Check errors regularly
4. **Update dependencies**: `npm update` monthly
5. **Test before deploy**: Test all features locally first
6. **Version control**: Use Git for changes
7. **Document changes**: Keep notes of customizations
8. **Plan backups**: Daily backups recommended

---

## 🎉 Ready?

1. Extract files
2. Run setup commands
3. Create demo data
4. Login & explore
5. Read documentation
6. Customize as needed
7. Deploy to production

**Let's go! 🚀**

---

## 📅 Support Timeline

- **Week 1**: Setup & testing
- **Week 2**: Customization
- **Week 3**: Deployment
- **Week 4+**: Maintenance

---

## 🙏 Thank You!

For using ABSENSI FADAM SCHOOL

**Happy coding! 💻**

---

**Last Updated**: February 3, 2024
**Version**: 1.0.0
**Status**: ✅ Ready to Use
