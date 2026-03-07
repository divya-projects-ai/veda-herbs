const express = require('express');
const {
  getCheckoutSettings,
  updateCheckoutSettings,
  createWhatsAppRedirect,
} = require('../controllers/checkoutController');

const router = express.Router();

router.get('/settings', getCheckoutSettings);
router.put('/settings', updateCheckoutSettings);
router.post('/whatsapp-redirect', createWhatsAppRedirect);

module.exports = router;
