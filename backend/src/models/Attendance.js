const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String, // Format: HH:mm
    required: true
  },
  status: {
    type: String,
    enum: ['hadir', 'izin', 'sakit', 'alpa'],
    required: true
  },
  location: {
    latitude: Number,
    longitude: Number
  },
  faceVerified: {
    type: Boolean,
    default: false
  },
  permissionLetter: {
    type: String,
    default: null // Path to permission letter file
  },
  description: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Attendance', attendanceSchema);
