const config = {
  port: Number(process.env.PORT || 5000),
  whatsappNumber: process.env.WHATSAPP_NUMBER || '919999999999',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL || '',
};

module.exports = { config };
