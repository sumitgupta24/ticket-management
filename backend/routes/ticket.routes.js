const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  getStats,
} = require('../controllers/ticket.controller');

// All routes are protected
router.use(authMiddleware);

// POST /api/tickets - Create ticket
router.post('/', createTicket);

// GET /api/tickets - Get all tickets with pagination and filtering
router.get('/', getTickets);

// GET /api/tickets/stats/summary - Get statistics
router.get('/stats/summary', getStats);

// GET /api/tickets/:id - Get single ticket
router.get('/:id', getTicketById);

// PATCH /api/tickets/:id - Update ticket
router.patch('/:id', updateTicket);

module.exports = router;
