# Troubleshooting & FAQ - ABSENSI FADAM SCHOOL

## 🔧 Common Issues & Solutions

### Installation Issues

#### Problem: "npm command not found"
**Causes**: Node.js not installed or not in PATH

**Solutions**:
```bash
# Check if Node is installed
node --version
npm --version

# If not installed:
# 1. Download from https://nodejs.org/
# 2. Run installer
# 3. Restart terminal/computer
# 4. Try again
```

#### Problem: "Dependencies installation takes too long"
**Causes**: Slow internet, npm registry issues

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Use different registry
npm install --registry https://registry.npmjs.org/

# Install with --legacy-peer-deps if needed
npm install --legacy-peer-deps
```

#### Problem: "Cannot find module 'mongoose'" after npm install
**Causes**: Installation incomplete or node_modules corrupted

**Solutions**:
```bash
# Delete node_modules and reinstall
rm -r node_modules
npm install

# On Windows PowerShell:
Remove-Item -Recurse -Force node_modules
npm install
```

---

### Backend Issues

#### Problem: "MongoDB connection failed"
**Causes**: MongoDB not running, wrong URI, or network issue

**Solutions**:
```bash
# Check if MongoDB is running
mongosh

# If connection refused:
# Windows: Start MongoDB service
# MongoDB should auto-start after installation

# For MongoDB Atlas, verify:
1. Connection string is correct
2. IP whitelist includes your IP
3. Database user credentials are correct
4. Network connection is stable
```

**Update .env**:
```env
# Local
MONGODB_URI=mongodb://localhost:27017/absensi_fadam_school

# Cloud (MongoDB Atlas)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/absensi_fadam_school
```

#### Problem: "Port 5000 already in use"
**Causes**: Another service using port 5000

**Solutions**:
```bash
# Find process using port 5000
# Windows:
netstat -ano | findstr :5000

# Kill process (change PID)
taskkill /PID <PID> /F

# Or use different port in .env
PORT=5001
```

#### Problem: "Cannot start server - EADDRINUSE"
**Causes**: Previous server still running

**Solutions**:
```bash
# Kill all Node processes
# Windows:
taskkill /F /IM node.exe

# Then restart
npm run dev
```

#### Problem: "JWT token error" after login
**Causes**: JWT_SECRET not set or token expired

**Solutions**:
```bash
# Check .env has JWT_SECRET
echo $JWT_SECRET

# Generate new secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Clear browser localStorage
# Open DevTools > Application > LocalStorage > Clear All
```

#### Problem: "Seed script fails"
**Causes**: Database not running, MongoDB issues

**Solutions**:
```bash
# Ensure MongoDB is running first
mongosh

# Then run seed in new terminal
npm run seed

# If fails, check:
1. MongoDB connection
2. Database permissions
3. Seed script syntax
```

---

### Frontend Issues

#### Problem: "Port 3000 already in use"
**Causes**: Another React app running

**Solutions**:
```bash
# Use different port
PORT=3001 npm start

# Or kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

#### Problem: "API call fails / CORS error"
**Causes**: Backend not running, wrong API URL

**Solutions**:
```bash
# 1. Check backend is running on port 5000
# 2. Verify .env has correct API URL:
REACT_APP_API_URL=http://localhost:5000/api

# 3. Check browser console for exact error
# 4. If using HTTPS, backend must also be HTTPS
```

#### Problem: "Cannot GET /login"
**Causes**: React Router not configured

**Solutions**:
```bash
# Ensure you're accessing http://localhost:3000
# Not http://localhost:3000/login directly

# Clear browser cache
# Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)

# Check App.js routing is correct
```

#### Problem: "CSS not loading / styling broken"
**Causes**: CSS file not imported, incorrect paths

**Solutions**:
```javascript
// In App.js, ensure:
import './styles/index.css';

// Check file path is correct
// frontend/src/styles/index.css should exist

// Hard refresh browser
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

#### Problem: "axios is not defined"
**Causes**: axios not installed

**Solutions**:
```bash
# Install axios
cd frontend
npm install axios

# Or if using npm v7+
npm install --save axios
```

---

### Authentication Issues

#### Problem: "Login fails with valid credentials"
**Causes**: Backend not running, database empty, wrong password

**Solutions**:
```bash
# 1. Check backend is running
# 2. Create demo data:
npm run seed

# 3. Verify credentials:
username: username@guru OR username@siswa
password: password

# 4. Check mongosh for users:
mongosh
> use absensi_fadam_school
> db.users.find()
```

#### Problem: "Token expired immediately"
**Causes**: Time skew, JWT_SECRET changed

**Solutions**:
```bash
# Check system time is correct
# Restart both backend and frontend
# Clear localStorage:
# DevTools > Application > Storage > Clear Site Data

# Re-login
```

#### Problem: "Cannot access protected routes"
**Causes**: Token not in localStorage, token invalid

**Solutions**:
```javascript
// In browser DevTools:
// Application > LocalStorage > http://localhost:3000
// Check if 'token' and 'user' exist

// If missing, login again

// If present but not working, check:
// 1. Token is valid (not expired)
// 2. Backend can verify token
// 3. User has correct role
```

---

### Data Issues

#### Problem: "Attendance can't be marked outside time window"
**Expected behavior** - This is intentional!

**Solutions**:
```
Teachers: Can mark 06:50-07:30 only
Students: Can mark 07:00-08:00 only

To test outside hours:
- Modify date/time in attendance check (dev only)
- Or wait for the actual time window
```

#### Problem: "Attendance marked twice for same day"
**Causes**: Database allows multiple entries

**Solutions**:
```bash
# Check database:
mongosh
> db.attendance.find({ userId: ObjectId("...") })

# Delete duplicate:
> db.attendance.deleteMany({ _id: ObjectId("...") })
```

#### Problem: "Grades not showing for student"
**Causes**: Grades not created, student ID mismatch

**Solutions**:
```bash
# As teacher, create grade for student:
1. Go to Nilai (Grades)
2. Click Tambah Nilai
3. Enter student ID (can get from Users collection)
4. Fill form and save

# Check in MongoDB:
mongosh
> db.grades.find({ studentId: ObjectId("...") })
```

---

## ❓ Frequently Asked Questions

### Q: How do I reset/clear all data?
**A**: 
```bash
# Connect to MongoDB
mongosh

# Delete database
> use absensi_fadam_school
> db.dropDatabase()

# Then recreate with seed
npm run seed
```

### Q: Can I change the port?
**A**: Yes
```env
# backend/.env
PORT=5001

# frontend .env (or command line)
PORT=3001 npm start
```

### Q: How do I backup database?
**A**:
```bash
# MongoDB backup
mongodump --out ./backup

# MongoDB restore
mongorestore ./backup
```

### Q: Can multiple users login simultaneously?
**A**: Yes, each gets their own JWT token

### Q: How do I add new users?
**A**:
```bash
# Option 1: Use register endpoint
POST /api/auth/register

# Option 2: Modify seed.js and run npm run seed

# Option 3: Direct MongoDB insert
mongosh
> db.users.insertOne({ ... })
```

### Q: Is the face recognition integrated?
**A**: No, it's a placeholder ready for integration. Current implementation accepts any hadir status.

### Q: How do I modify time windows?
**A**:
```javascript
// In attendanceController.js, find getAttendanceTimeWindow()
const getAttendanceTimeWindow = (role) => {
  if (role === 'guru') {
    return { start: '06:50', end: '07:30' };  // Change these
  } else if (role === 'siswa') {
    return { start: '07:00', end: '08:00' };  // Change these
  }
};
```

### Q: Can I change the color scheme?
**A**: Yes, edit `/src/styles/index.css`
```css
:root {
  --primary-color: #2563eb;      /* Change here */
  --secondary-color: #10b981;    /* Change here */
  /* ... more colors */
}
```

### Q: How do I add more roles (admin, staff)?
**A**:
```javascript
// 1. In User.js model, add to enum:
role: {
  type: String,
  enum: ['guru', 'siswa', 'admin', 'staff'],  // Add roles
  required: true
}

// 2. In auth middleware:
const authorizeRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

// 3. In routes, use:
router.get('/', authenticateToken, authorizeRole('guru', 'admin'), controller);
```

### Q: How do I export data to Excel?
**A**: Integrate a library like `xlsx`
```bash
npm install xlsx

// Then use:
const XLSX = require('xlsx');
const ws = XLSX.utils.json_to_sheet(data);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
XLSX.writeFile(wb, "export.xlsx");
```

### Q: Is the system production-ready?
**A**: For a school/institution scale yes, with considerations:
- Use HTTPS in production
- Secure all environment variables
- Setup proper backup strategy
- Configure monitoring/alerts
- Follow security best practices

### Q: What if I forget admin password?
**A**: There's no admin role by default. You can:
1. Reset via database
2. Create new admin user
3. Hash new password using bcryptjs

```bash
node -e "const bcrypt = require('bcryptjs'); const salt = bcrypt.genSaltSync(10); console.log(bcrypt.hashSync('newpassword', salt));"
```

---

## ✅ Pre-Launch Checklist

### Environment Setup
- [ ] Node.js v14+ installed
- [ ] MongoDB running (local or Atlas)
- [ ] All npm packages installed
- [ ] .env files configured correctly

### Backend
- [ ] Backend running on port 5000
- [ ] Database connected
- [ ] Demo data seeded
- [ ] All routes accessible

### Frontend
- [ ] Frontend running on port 3000
- [ ] API URL correct in .env
- [ ] Login working
- [ ] All pages accessible

### Features
- [ ] Guru can login
- [ ] Guru can mark attendance
- [ ] Guru can input journal
- [ ] Guru can manage grades
- [ ] Siswa can login
- [ ] Siswa can mark attendance
- [ ] Siswa can view grades
- [ ] Time windows respected

### Security
- [ ] Passwords hashed
- [ ] JWT tokens working
- [ ] Role-based access enforced
- [ ] No sensitive data in console logs

### Documentation
- [ ] README reviewed
- [ ] API_DOCUMENTATION read
- [ ] INSTALLATION guide followed
- [ ] FEATURES understood

### Data
- [ ] Demo users created
- [ ] Sample data present
- [ ] No test data in production

---

## 🐛 Reporting a Bug

### How to Report
1. **Describe the issue clearly**
   - What happened?
   - What should have happened?
   - When did it occur?

2. **Provide reproduction steps**
   - Step 1
   - Step 2
   - Step 3

3. **Include error details**
   - Browser console errors
   - Backend logs
   - Screenshots if applicable

4. **System information**
   - OS (Windows/Mac/Linux)
   - Node version
   - Browser version

### Example Bug Report
```
Title: Attendance mark fails after 8:00 AM

Description:
- Tried to mark attendance at 8:05 AM as student
- Error message appeared but is unclear
- Expected: Clear message about time window

Steps:
1. Login as student (username@siswa)
2. Go to Absensi page
3. Attempt to mark attendance after 8:00 AM
4. See error

Error: "Waktu absensi telah berakhir. Absensi Siswa: 07:00 - 08:00"

Environment: Windows 10, Node v16.14.0, Chrome 119
```

---

## 📞 Getting Help

### Resources
1. **Read Documentation**: INSTALLATION.md, API_DOCUMENTATION.md
2. **Check FAQ**: This file
3. **Search Issues**: GitHub issues, Stack Overflow
4. **Check Logs**: Browser console, backend terminal
5. **Community**: Stack Overflow, Reddit r/reactjs, r/node

### Before Asking for Help
1. Try the troubleshooting steps above
2. Check if MongoDB is running
3. Clear browser cache
4. Restart servers
5. Check .env files
6. Review the documentation

---

**Remember: Most issues have simple solutions. Take your time to debug! 🎯**
