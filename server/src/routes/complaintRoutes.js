const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const { auth, officerAuth } = require('../middleware/auth');

router.post('/', auth, complaintController.createComplaint);
router.get('/', officerAuth, complaintController.getComplaints);
router.put('/:id/reply', officerAuth, complaintController.replyComplaint);

module.exports = router;