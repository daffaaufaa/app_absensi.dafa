const express = require('express');
const journalController = require('../controllers/journalController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, authorizeRole('guru'), journalController.createJournal);
router.get('/', authenticateToken, authorizeRole('guru'), journalController.getMyJournals);
router.put('/:journalId', authenticateToken, authorizeRole('guru'), journalController.updateJournal);
router.delete('/:journalId', authenticateToken, authorizeRole('guru'), journalController.deleteJournal);

module.exports = router;
