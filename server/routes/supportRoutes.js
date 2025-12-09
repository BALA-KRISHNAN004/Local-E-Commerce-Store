const express = require('express');
const router = express.Router();
const SupportTicket = require('../models/SupportTicket');

// @desc    Create new support ticket
// @route   POST /api/support
// @access  Public
router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    try {
        const ticket = new SupportTicket({
            name,
            email,
            message,
        });

        const createdTicket = await ticket.save();
        res.status(201).json(createdTicket);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
