# API Documentation - ABSENSI FADAM SCHOOL

## Base URL
```
http://localhost:5000/api
```

## Authentication
Semua endpoint kecuali `/auth/login` dan `/auth/register` memerlukan JWT token di header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

Request:
```json
{
  "username": "username@guru",
  "email": "user@fadam.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "guru"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "username": "username@guru",
    "email": "user@fadam.com",
    "role": "guru",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

### 2. Login
**POST** `/auth/login`

Request:
```json
{
  "username": "username@guru",
  "password": "password123"
}
```

Response (200):
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "username": "username@guru",
    "email": "user@fadam.com",
    "role": "guru",
    "firstName": "John",
    "lastName": "Doe",
    "photo": null
  }
}
```

### 3. Get Profile
**GET** `/auth/profile`

Response (200):
```json
{
  "_id": "user_id",
  "username": "username@guru",
  "email": "user@fadam.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "guru",
  "class": "10A",
  "subject": "Matematika",
  "nip": "12345678901234"
}
```

### 4. Update Profile
**PUT** `/auth/profile`

Request:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "newemail@fadam.com",
  "photo": "base64_image_or_url"
}
```

Response (200):
```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": "user_id",
    "username": "username@guru",
    "email": "newemail@fadam.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "guru",
    "photo": "base64_image_or_url"
  }
}
```

---

## Attendance Endpoints

### 1. Mark Attendance
**POST** `/attendance/mark`

Request:
```json
{
  "status": "hadir",
  "faceVerified": true,
  "permissionLetter": null,
  "description": null
}
```

Note: `status` dapat: `hadir`, `izin`, `sakit`

Response (201):
```json
{
  "message": "Attendance marked successfully",
  "attendance": {
    "_id": "attendance_id",
    "userId": "user_id",
    "date": "2024-02-03T00:00:00.000Z",
    "time": "07:15",
    "status": "hadir",
    "faceVerified": true,
    "createdAt": "2024-02-03T07:15:00.000Z"
  }
}
```

Possible Errors:
- 400: `"Attendance can only be marked between 06:50 and 07:30"`
- 400: `"Attendance already marked for today"`
- 400: `"Face verification required for present status"`

### 2. Get My Attendance
**GET** `/attendance/my?startDate=2024-01-01&endDate=2024-02-03`

Query Parameters:
- `startDate` (optional): Format YYYY-MM-DD
- `endDate` (optional): Format YYYY-MM-DD
- Default: Last 30 days

Response (200):
```json
[
  {
    "_id": "attendance_id",
    "userId": "user_id",
    "date": "2024-02-03T00:00:00.000Z",
    "time": "07:15",
    "status": "hadir",
    "faceVerified": true,
    "createdAt": "2024-02-03T07:15:00.000Z"
  }
]
```

### 3. Get Class Attendance (Guru Only)
**GET** `/attendance/class?class=10A&date=2024-02-03`

Query Parameters:
- `class` (required): Nama kelas
- `date` (optional): Format YYYY-MM-DD (default: hari ini)

Response (200):
```json
[
  {
    "userId": "student_id",
    "name": "Ahmad Rahman",
    "nisn": "0012345678901",
    "status": "hadir",
    "date": "2024-02-03T00:00:00.000Z"
  },
  {
    "userId": "student_id2",
    "name": "Siti Nurhaliza",
    "nisn": "0012345678902",
    "status": "alpa",
    "date": "2024-02-03T00:00:00.000Z"
  }
]
```

### 4. Update Attendance Status (Guru Only)
**PUT** `/attendance/{attendanceId}`

Request:
```json
{
  "status": "sakit",
  "description": "Demam tinggi"
}
```

Response (200):
```json
{
  "message": "Attendance updated successfully",
  "attendance": {
    "_id": "attendance_id",
    "userId": "user_id",
    "date": "2024-02-03T00:00:00.000Z",
    "time": "07:15",
    "status": "sakit",
    "description": "Demam tinggi"
  }
}
```

---

## Journal Endpoints (Guru Only)

### 1. Create Journal
**POST** `/journal`

Request:
```json
{
  "class": "10A",
  "time": "07:00 - 08:30",
  "location": "Ruang A1",
  "description": "Mengajar materi persamaan linear..."
}
```

Response (201):
```json
{
  "message": "Journal entry created successfully",
  "journal": {
    "_id": "journal_id",
    "teacherId": "guru_id",
    "class": "10A",
    "time": "07:00 - 08:30",
    "location": "Ruang A1",
    "description": "Mengajar materi persamaan linear...",
    "date": "2024-02-03T12:30:00.000Z",
    "createdAt": "2024-02-03T12:30:00.000Z"
  }
}
```

### 2. Get My Journals
**GET** `/journal?startDate=2024-01-01&endDate=2024-02-03`

Response (200):
```json
[
  {
    "_id": "journal_id",
    "teacherId": "guru_id",
    "class": "10A",
    "time": "07:00 - 08:30",
    "location": "Ruang A1",
    "description": "Mengajar materi persamaan linear...",
    "date": "2024-02-03T12:30:00.000Z",
    "createdAt": "2024-02-03T12:30:00.000Z"
  }
]
```

### 3. Update Journal
**PUT** `/journal/{journalId}`

Request:
```json
{
  "class": "10A",
  "time": "07:00 - 08:30",
  "location": "Ruang A2",
  "description": "Updated description..."
}
```

Response (200):
```json
{
  "message": "Journal updated successfully",
  "journal": { ... }
}
```

### 4. Delete Journal
**DELETE** `/journal/{journalId}`

Response (200):
```json
{
  "message": "Journal deleted successfully"
}
```

---

## Grade Endpoints

### 1. Create Grade (Guru Only)
**POST** `/grade`

Request:
```json
{
  "studentId": "student_id",
  "subject": "Matematika",
  "gradeType": "daily",
  "score": 85,
  "notes": "Bagus, aktif bertanya"
}
```

`gradeType` dapat: `daily`, `quiz`, `midterm`, `final`

Response (201):
```json
{
  "message": "Grade created successfully",
  "grade": {
    "_id": "grade_id",
    "studentId": "student_id",
    "teacherId": "guru_id",
    "subject": "Matematika",
    "gradeType": "daily",
    "score": 85,
    "notes": "Bagus, aktif bertanya",
    "date": "2024-02-03T12:30:00.000Z",
    "createdAt": "2024-02-03T12:30:00.000Z"
  }
}
```

### 2. Get Student Grades
**GET** `/grade/student/{studentId}`

Response (200):
```json
[
  {
    "_id": "grade_id",
    "studentId": "student_id",
    "teacherId": { "firstName": "John", "lastName": "Doe", "subject": "Matematika" },
    "subject": "Matematika",
    "gradeType": "daily",
    "score": 85,
    "notes": "Bagus, aktif bertanya",
    "date": "2024-02-03T12:30:00.000Z"
  }
]
```

### 3. Get Class Grades (Guru Only)
**GET** `/grade/class?class=10A`

Response (200):
```json
[
  {
    "_id": "grade_id",
    "studentId": { "firstName": "Ahmad", "lastName": "Rahman", "nisn": "001..." },
    "teacherId": { "firstName": "John", "lastName": "Doe" },
    "subject": "Matematika",
    "gradeType": "daily",
    "score": 85,
    "date": "2024-02-03T12:30:00.000Z"
  }
]
```

### 4. Get My Grades (Siswa Only)
**GET** `/grade/my`

Response (200):
```json
[
  {
    "_id": "grade_id",
    "studentId": "student_id",
    "teacherId": { "firstName": "John", "lastName": "Doe", "subject": "Matematika" },
    "subject": "Matematika",
    "gradeType": "daily",
    "score": 85,
    "notes": "Bagus, aktif bertanya",
    "date": "2024-02-03T12:30:00.000Z"
  }
]
```

### 5. Update Grade (Guru Only)
**PUT** `/grade/{gradeId}`

Request:
```json
{
  "score": 88,
  "notes": "Improved performance"
}
```

Response (200):
```json
{
  "message": "Grade updated successfully",
  "grade": { ... }
}
```

### 6. Delete Grade (Guru Only)
**DELETE** `/grade/{gradeId}`

Response (200):
```json
{
  "message": "Grade deleted successfully"
}
```

---

## Error Responses

### 401 - Unauthorized
```json
{
  "message": "Invalid or expired token"
}
```

### 403 - Forbidden
```json
{
  "message": "Access denied"
}
```

### 404 - Not Found
```json
{
  "message": "User not found"
}
```

### 400 - Bad Request
```json
{
  "message": "All fields are required"
}
```

### 500 - Server Error
```json
{
  "message": "Server error",
  "error": "Error details (development only)"
}
```

---

## Testing dengan Postman

1. **Register User**
   - POST `http://localhost:5000/api/auth/register`
   - Body: Raw JSON dengan data user baru

2. **Login**
   - POST `http://localhost:5000/api/auth/login`
   - Body: `{"username": "username@guru", "password": "password"}`
   - Copy token dari response

3. **Use Token**
   - Untuk setiap request setelah login:
   - Header: `Authorization: Bearer <token>`

4. **Test Attendance**
   - POST `http://localhost:5000/api/attendance/mark`
   - Headers: `Authorization: Bearer <token>`
   - Body: `{"status": "hadir", "faceVerified": true}`

---

## Rate Limiting & Best Practices

- Implementasikan rate limiting di production
- Validate semua input
- Sanitize data sebelum menyimpan
- Use HTTPS di production
- Rotate JWT secret secara berkala
- Log semua important actions

---

## Changelog

### v1.0.0 (Feb 2024)
- Initial release
- Attendance, Journal, Grade, Auth endpoints
- JWT authentication
- Role-based access control
