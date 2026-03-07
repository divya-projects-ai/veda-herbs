const { config } = require('../config/env');
const { getPrisma } = require('../config/db');

const fallbackSettings = {
  paymentEnabled: false,
  checkoutMode: 'whatsapp_redirect',
};

async function getSettings() {
  const prisma = getPrisma();
  if (!prisma) {
    return { ...fallbackSettings };
  }

  const row = await prisma.checkoutSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      paymentEnabled: fallbackSettings.paymentEnabled,
      checkoutMode: fallbackSettings.checkoutMode,
    },
  });

  return {
    paymentEnabled: row.paymentEnabled,
    checkoutMode: row.checkoutMode,
  };
}

async function saveSettings(changes) {
  const prisma = getPrisma();
  if (!prisma) {
    if (typeof changes.paymentEnabled === 'boolean') {
      fallbackSettings.paymentEnabled = changes.paymentEnabled;
    }

    if (typeof changes.checkoutMode === 'string') {
      fallbackSettings.checkoutMode = changes.checkoutMode;
    }

    return { ...fallbackSettings };
  }

  const current = await getSettings();
  const paymentEnabled =
    typeof changes.paymentEnabled === 'boolean'
      ? changes.paymentEnabled
      : current.paymentEnabled;
  const checkoutMode =
    typeof changes.checkoutMode === 'string'
      ? changes.checkoutMode
      : current.checkoutMode;

  const row = await prisma.checkoutSettings.update({
    where: { id: 1 },
    data: {
      paymentEnabled,
      checkoutMode,
    },
  });

  return {
    paymentEnabled: row.paymentEnabled,
    checkoutMode: row.checkoutMode,
  }
}

function buildWhatsAppUrl({ fullName, mobile, address, items, couponCode }) {
  const lines = [
    'New order request',
    `Name: ${fullName}`,
    `Mobile: ${mobile}`,
    `Address: ${address}`,
    '',
    'Items:',
  ];

  let total = 0;
  items.forEach((item, index) => {
    const amount = Number(item.price || 0) * Number(item.qty || 1);
    total += amount;
    lines.push(`${index + 1}. ${item.name} x${item.qty} = Rs. ${amount}`);
  });

  if (couponCode) {
    lines.push(`Coupon: ${couponCode}`);
  }

  lines.push(`Total: Rs. ${total}`);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${config.whatsappNumber}?text=${text}`;
}

module.exports = {
  getSettings,
  saveSettings,
  buildWhatsAppUrl,
};
