const { getPrisma } = require('../config/db');

const fallbackContacts = [];
let fallbackSeq = 1;

async function addContact(contact) {
  const prisma = getPrisma();
  if (!prisma) {
    const entry = {
      id: fallbackSeq,
      ...contact,
      createdAt: new Date().toISOString(),
    };

    fallbackContacts.unshift(entry);
    fallbackSeq += 1;
    return entry;
  }

  return prisma.contactInquiry.create({
    data: {
      fullName: contact.fullName,
      email: contact.email,
      mobile: contact.mobile,
      address: contact.address,
      message: contact.message,
    },
  });
}

async function getContacts() {
  const prisma = getPrisma();
  if (!prisma) {
    return fallbackContacts;
  }

  return prisma.contactInquiry.findMany({
    orderBy: { createdAt: 'desc' },
    take: 200,
  });
}

module.exports = {
  addContact,
  getContacts,
};
