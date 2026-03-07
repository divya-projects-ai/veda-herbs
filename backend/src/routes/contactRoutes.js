const express = require('express');
const { submitContact, listContacts } = require('../controllers/contactController');

const router = express.Router();

router.post('/', submitContact);
router.get('/admin/list', listContacts);

module.exports = router;
