const { PrismaClient } = require('@prisma/client');
const { config } = require('./env');

let prisma = null;

function isDbConfigured() {
  return Boolean(config.databaseUrl);
}

function getPrisma() {
  if (!isDbConfigured()) {
    return null;
  }

  if (!prisma) {
    prisma = new PrismaClient();
  }

  return prisma;
}

module.exports = {
  getPrisma,
  isDbConfigured,
};
