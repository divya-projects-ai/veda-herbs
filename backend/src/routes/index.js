const express = require('express');
const healthRoutes = require('./healthRoutes');
const contactRoutes = require('./contactRoutes');
const checkoutRoutes = require('./checkoutRoutes');
const adminRoutes = require('./adminRoutes');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/contact', contactRoutes);
router.use('/checkout', checkoutRoutes);
router.use('/admin', adminRoutes);

module.exports = router;
