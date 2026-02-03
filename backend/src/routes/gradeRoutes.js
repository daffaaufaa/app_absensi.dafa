const express = require('express');
const gradeController = require('../controllers/gradeController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, authorizeRole('guru'), gradeController.createGrade);
router.get('/student/:studentId', authenticateToken, gradeController.getStudentGrades);
router.get('/class', authenticateToken, authorizeRole('guru'), gradeController.getClassGrades);
router.get('/my', authenticateToken, authorizeRole('siswa'), gradeController.getMyGrades);
router.put('/:gradeId', authenticateToken, authorizeRole('guru'), gradeController.updateGrade);
router.delete('/:gradeId', authenticateToken, authorizeRole('guru'), gradeController.deleteGrade);

module.exports = router;
