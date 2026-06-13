const express = require('express');
const router = express.Router();
const citizenController = require('../controllers/citizenController');
const { auth, officerAuth, companyAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.post('/register', citizenController.register); // Or POST /citizens
router.post('/login', citizenController.login);
router.post('/', citizenController.register);

// Role-based routes
router.put('/:nid', auth, citizenController.updateQualifications);
router.put('/:nid/documents', auth, upload, citizenController.uploadDocument);
router.post('/:nid/location', auth, citizenController.updateLocation);

// Officer routes
router.get('/:nid', officerAuth, citizenController.getCitizenByNid);
router.put('/:nid/verify', officerAuth, citizenController.verifyCitizen);
router.delete('/:nid', officerAuth, citizenController.deactivateCitizen);
router.get('/:nid/contacts', officerAuth, citizenController.getContacts);

// Company routes
router.get('/search/find', companyAuth, citizenController.findCitizens);

module.exports = router;