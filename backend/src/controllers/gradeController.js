const Grade = require('../models/Grade');
const User = require('../models/User');

const createGrade = async (req, res) => {
  try {
    const { studentId, subject, gradeType, score, notes } = req.body;
    const teacherId = req.user.id;

    if (!studentId || !subject || !gradeType || score === undefined) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    if (score < 0 || score > 100) {
      return res.status(400).json({ message: 'Score must be between 0 and 100' });
    }

    // Check if student exists
    const student = await User.findById(studentId);
    if (!student || student.role !== 'siswa') {
      return res.status(404).json({ message: 'Student not found' });
    }

    const grade = new Grade({
      studentId,
      teacherId,
      subject,
      gradeType,
      score,
      notes
    });

    await grade.save();

    res.status(201).json({
      message: 'Grade created successfully',
      grade
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getStudentGrades = async (req, res) => {
  try {
    const { studentId } = req.params;

    const grades = await Grade.find({ studentId })
      .populate('teacherId', 'firstName lastName subject')
      .sort({ date: -1 });

    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getClassGrades = async (req, res) => {
  try {
    const { class: className } = req.query;

    if (!className) {
      return res.status(400).json({ message: 'Class name required' });
    }

    // Get all students in the class
    const students = await User.find({ class: className, role: 'siswa' });
    const studentIds = students.map(s => s._id);

    const grades = await Grade.find({ studentId: { $in: studentIds } })
      .populate('studentId', 'firstName lastName nisn class')
      .populate('teacherId', 'firstName lastName subject')
      .sort({ date: -1 });

    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyGrades = async (req, res) => {
  try {
    const studentId = req.user.id;

    const grades = await Grade.find({ studentId })
      .populate('teacherId', 'firstName lastName subject')
      .sort({ date: -1 });

    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateGrade = async (req, res) => {
  try {
    const { gradeId } = req.params;
    const { score, notes } = req.body;

    const grade = await Grade.findByIdAndUpdate(
      gradeId,
      { score, notes },
      { new: true }
    );

    if (!grade) {
      return res.status(404).json({ message: 'Grade not found' });
    }

    res.json({
      message: 'Grade updated successfully',
      grade
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteGrade = async (req, res) => {
  try {
    const { gradeId } = req.params;

    const grade = await Grade.findByIdAndDelete(gradeId);

    if (!grade) {
      return res.status(404).json({ message: 'Grade not found' });
    }

    res.json({ message: 'Grade deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createGrade,
  getStudentGrades,
  getClassGrades,
  getMyGrades,
  updateGrade,
  deleteGrade
};
