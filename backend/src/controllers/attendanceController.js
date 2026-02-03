const Attendance = require('../models/Attendance');
const User = require('../models/User');

const getAttendanceTimeWindow = (role) => {
  if (role === 'guru') {
    return { start: '06:50', end: '07:30' };
  } else if (role === 'siswa') {
    return { start: '07:00', end: '08:00' };
  }
  return null;
};

const isWithinTimeWindow = (currentTime, timeWindow) => {
  const [curHour, curMin] = currentTime.split(':').map(Number);
  const [startHour, startMin] = timeWindow.start.split(':').map(Number);
  const [endHour, endMin] = timeWindow.end.split(':').map(Number);

  const current = curHour * 60 + curMin;
  const start = startHour * 60 + startMin;
  const end = endHour * 60 + endMin;

  return current >= start && current <= end;
};

const markAttendance = async (req, res) => {
  try {
    const { status, faceVerified, permissionLetter, description } = req.body;
    const userId = req.user.id;
    const role = req.user.role;

    // Get current time
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const dateStr = now.toISOString().split('T')[0];

    // Check time window
    const timeWindow = getAttendanceTimeWindow(role);
    if (!isWithinTimeWindow(timeStr, timeWindow)) {
      return res.status(400).json({
        message: `Attendance can only be marked between ${timeWindow.start} and ${timeWindow.end}`
      });
    }

    // Check if already marked today
    const todayAttendance = await Attendance.findOne({
      userId,
      date: { $gte: new Date(dateStr), $lt: new Date(new Date(dateStr).getTime() + 86400000) }
    });

    if (todayAttendance) {
      return res.status(400).json({ message: 'Attendance already marked for today' });
    }

    // Validate status
    if (status === 'hadir' && !faceVerified) {
      return res.status(400).json({ message: 'Face verification required for present status' });
    }

    if ((status === 'izin' || status === 'sakit') && !permissionLetter && !description) {
      return res.status(400).json({ message: 'Permission letter or description required' });
    }

    // Create attendance record
    const attendance = new Attendance({
      userId,
      date: new Date(dateStr),
      time: timeStr,
      status,
      faceVerified: status === 'hadir' ? faceVerified : false,
      permissionLetter,
      description
    });

    await attendance.save();

    res.status(201).json({
      message: 'Attendance marked successfully',
      attendance
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyAttendance = async (req, res) => {
  try {
    const userId = req.user.id;
    const { startDate, endDate } = req.query;

    let query = { userId };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(new Date(endDate).getTime() + 86400000)
      };
    } else {
      // Get last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      query.date = { $gte: thirtyDaysAgo };
    }

    const attendance = await Attendance.find(query).sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getClassAttendance = async (req, res) => {
  try {
    const { class: className, date } = req.query;
    const teacherId = req.user.id;

    if (!className) {
      return res.status(400).json({ message: 'Class name required' });
    }

    // Get all students in the class
    const students = await User.find({ class: className, role: 'siswa' });
    const studentIds = students.map(s => s._id);

    let query = { userId: { $in: studentIds } };

    if (date) {
      const dateObj = new Date(date);
      query.date = {
        $gte: dateObj,
        $lt: new Date(dateObj.getTime() + 86400000)
      };
    } else {
      // Get today's attendance
      const today = new Date();
      query.date = {
        $gte: new Date(today.toISOString().split('T')[0]),
        $lt: new Date(new Date(today.toISOString().split('T')[0]).getTime() + 86400000)
      };
    }

    const attendance = await Attendance.find(query).populate('userId', 'firstName lastName nisn');
    
    // Create a complete list with all students
    const attendanceMap = {};
    attendance.forEach(a => {
      attendanceMap[a.userId._id] = a;
    });

    const classAttendance = students.map(student => {
      return attendanceMap[student._id] || {
        userId: student._id,
        name: `${student.firstName} ${student.lastName}`,
        nisn: student.nisn,
        status: 'alpa',
        date: query.date.$gte
      };
    });

    res.json(classAttendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateAttendanceStatus = async (req, res) => {
  try {
    const { attendanceId } = req.params;
    const { status, description } = req.body;

    const attendance = await Attendance.findByIdAndUpdate(
      attendanceId,
      { status, description, updatedAt: Date.now() },
      { new: true }
    );

    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }

    res.json({
      message: 'Attendance updated successfully',
      attendance
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  markAttendance,
  getMyAttendance,
  getClassAttendance,
  updateAttendanceStatus
};
