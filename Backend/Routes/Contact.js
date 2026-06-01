// Backend/Routes/Contact.js
const express = require('express');
const Contact = require('../Module/Contact');

const router = express.Router();

/**
 * GET /api/contact
 * Get all contacts
 */
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json({ allContact: contacts }); // matches your frontend expectation
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ message: 'Error fetching contacts' });
  }
});

/**
 * POST /api/contact
 * Add a new contact
 */
router.post('/', async (req, res) => {
  const { name, email, subject, msg } = req.body;

  if (!name || !email || !msg || !subject) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const newContact = new Contact({ name, email, subject, msg });
    await newContact.save();
    res.status(201).json({ message: 'Contact added successfully', contact: newContact });
  } catch (error) {
    console.error('Error adding contact:', error);
    res.status(500).json({ message: 'Error adding contact' });
  }
});

/**
 * DELETE /api/contact/:id
 * Delete contact by ID
 */
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.status(200).json({ message: 'Contact deleted successfully', contact });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ message: 'Error deleting contact' });
  }
});

module.exports = router;