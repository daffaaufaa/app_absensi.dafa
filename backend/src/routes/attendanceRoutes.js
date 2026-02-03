const express = require('express');
const attendanceController = require('../controllers/attendanceController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

router.post('/mark', authenticateToken, attendanceController.markAttendance);
router.get('/my', authenticateToken, attendanceController.getMyAttendance);
router.get('/class', authenticateToken, authorizeRole('guru'), attendanceController.getClassAttendance);
router.put('/:attendanceId', authenticateToken, authorizeRole('guru'), attendanceController.updateAttendanceStatus);

module.exports = router;
