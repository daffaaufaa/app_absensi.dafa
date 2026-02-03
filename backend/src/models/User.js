const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['guru', 'siswa', 'admin'],
    required: true
  },
  photo: {
    type: String,
    default: null
  },
  faceData: {
    type: String,
    default: null // Base64 encoded face image for recognition
  },
  class: {
    type: String,
    default: null // Class/Grade (e.g., "10A", "11B")
  },
  nisn: { // Nomor Induk Siswa Nasional (for students)
    type: String,
    default: null
  },
  nip: { // Nomor Induk Pegawai (for teachers)
    type: String,
    default: null
  },
  subject: { // Subject/Mapel taught (for teachers)
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
