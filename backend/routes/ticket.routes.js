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

router.use(authMiddleware);


router.post('/', createTicket);
router.get('/', getTickets);
router.get('/stats/summary', getStats);
router.get('/:id', getTicketById);
router.patch('/:id', updateTicket);

module.exports = router;
