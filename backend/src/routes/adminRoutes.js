const express = require('express');
const { updateCheckoutSettings } = require('../controllers/checkoutController');
const { listContacts } = require('../controllers/contactController');

const router = express.Router();

router.put('/checkout/settings', updateCheckoutSettings);
router.get('/contact-inquiries', listContacts);

module.exports = router;
