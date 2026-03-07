const { getSettings, saveSettings, buildWhatsAppUrl } = require('../services/checkoutService');

async function getCheckoutSettings(_req, res) {
  try {
    const settings = await getSettings();
    return res.json(settings);
  } catch (_error) {
    return res.status(500).json({ message: 'Unable to load checkout settings' });
  }
}

async function updateCheckoutSettings(req, res) {
  const { paymentEnabled, checkoutMode } = req.body || {};

  const allowedModes = ['whatsapp_redirect', 'online_payment'];
  if (checkoutMode && !allowedModes.includes(checkoutMode)) {
    return res.status(400).json({ message: 'Invalid checkoutMode value' });
  }

  try {
    const updated = await saveSettings({ paymentEnabled, checkoutMode });
    return res.json(updated);
  } catch (_error) {
    return res.status(500).json({ message: 'Unable to update checkout settings' });
  }
}

function createWhatsAppRedirect(req, res) {
  const { fullName, mobile, address, items = [], couponCode = '' } = req.body || {};

  if (!fullName || !mobile || !address) {
    return res.status(400).json({ message: 'fullName, mobile, and address are required' });
  }

  const redirectUrl = buildWhatsAppUrl({
    fullName,
    mobile,
    address,
    items,
    couponCode,
  });

  return res.json({ redirectUrl });
}

module.exports = {
  getCheckoutSettings,
  updateCheckoutSettings,
  createWhatsAppRedirect,
};
