const { addContact, getContacts } = require('../services/contactService');

async function submitContact(req, res) {
  const { fullName, email, mobile, address, message } = req.body || {};

  if (!fullName || !email || !mobile || !address || !message) {
    return res.status(400).json({ message: 'All contact fields are required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  try {
    const entry = await addContact({ fullName, email, mobile, address, message });
    return res.status(201).json({ id: entry.id, message: 'Contact submitted successfully' });
  } catch (_error) {
    return res.status(500).json({ message: 'Unable to submit contact form' });
  }
}

async function listContacts(_req, res) {
  try {
    const contacts = await getContacts();
    return res.json({ data: contacts });
  } catch (_error) {
    return res.status(500).json({ message: 'Unable to load contacts' });
  }
}

module.exports = {
  submitContact,
  listContacts,
};
