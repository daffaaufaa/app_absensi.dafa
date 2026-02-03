// Database seed file - Run this to create demo data
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./src/models/User');
const Attendance = require('./src/models/Attendance');
const Journal = require('./src/models/Journal');
const Grade = require('./src/models/Grade');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Attendance.deleteMany({});
    await Journal.deleteMany({});
    await Grade.deleteMany({});
    
    console.log('Cleared existing data');

    // Create sample users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password', salt);

    // Sample Guru
    const guru = new User({
      username: 'username@guru',
      email: 'guru@fadam.com',
      password: hashedPassword,
      firstName: 'Mr',
      lastName: 'Budi',
      role: 'guru',
      subject: 'Matematika',
      nip: '12345678901234',
      class: '10A'
    });

    // Sample Siswa
    const siswa1 = new User({
      username: 'username@siswa',
      email: 'siswa1@fadam.com',
      password: hashedPassword,
      firstName: 'Ahmad',
      lastName: 'Rahman',
      role: 'siswa',
      class: '10A',
      nisn: '0012345678901'
    });

    const siswa2 = new User({
      username: 'siswa2@siswa',
      email: 'siswa2@fadam.com',
      password: hashedPassword,
      firstName: 'Siti',
      lastName: 'Nurhaliza',
      role: 'siswa',
      class: '10A',
      nisn: '0012345678902'
    });

    const siswa3 = new User({
      username: 'siswa3@siswa',
      email: 'siswa3@fadam.com',
      password: hashedPassword,
      firstName: 'Rini',
      lastName: 'Suryani',
      role: 'siswa',
      class: '10A',
      nisn: '0012345678903'
    });

    await User.insertMany([guru, siswa1, siswa2, siswa3]);
    console.log('✓ Created sample users');

    // Create sample attendance
    const today = new Date();
    const attendance = [
      new Attendance({
        userId: siswa1._id,
        date: today,
        time: '07:15',
        status: 'hadir',
        faceVerified: true
      }),
      new Attendance({
        userId: siswa2._id,
        date: today,
        time: '07:30',
        status: 'hadir',
        faceVerified: true
      }),
      new Attendance({
        userId: siswa3._id,
        date: today,
        time: '08:15',
        status: 'izin',
        description: 'Sakit perut'
      })
    ];

    await Attendance.insertMany(attendance);
    console.log('✓ Created sample attendance');

    // Create sample journal
    const journal = new Journal({
      teacherId: guru._id,
      class: '10A',
      time: '07:00 - 08:30',
      location: 'Ruang A1',
      description: 'Mengajar materi persamaan linear, siswa diberikan tugas mandiri'
    });

    await journal.save();
    console.log('✓ Created sample journal');

    // Create sample grades
    const grades = [
      new Grade({
        studentId: siswa1._id,
        teacherId: guru._id,
        subject: 'Matematika',
        gradeType: 'daily',
        score: 85,
        notes: 'Bagus, aktif bertanya'
      }),
      new Grade({
        studentId: siswa2._id,
        teacherId: guru._id,
        subject: 'Matematika',
        gradeType: 'daily',
        score: 78,
        notes: 'Perlu lebih fokus'
      }),
      new Grade({
        studentId: siswa3._id,
        teacherId: guru._id,
        subject: 'Matematika',
        gradeType: 'daily',
        score: 92,
        notes: 'Sempurna! Jawab semua soal dengan benar'
      })
    ];

    await Grade.insertMany(grades);
    console.log('✓ Created sample grades');

    console.log('\n✅ Database seeded successfully!');
    console.log('\nDemo Credentials:');
    console.log('Guru:');
    console.log('  Username: username@guru');
    console.log('  Password: password');
    console.log('\nSiswa:');
    console.log('  Username: username@siswa');
    console.log('  Password: password');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

// Run seeding
connectDB().then(() => seedDatabase());
