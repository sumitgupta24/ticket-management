const Ticket = require('../models/ticket.model');
const sendResponse = require('../utils/response');

// @route   POST /api/tickets
// @desc    Create a new ticket
// @access  Private
exports.createTicket = async (req, res, next) => {
  try {
    const { subject, message, priority } = req.body;
    const userId = req.user._id;

    // Validation
    if (!subject || !message) {
      return sendResponse(res, 400, false, 'Subject and message are required');
    }

    const ticket = new Ticket({
      userId,
      subject,
      message,
      priority: priority || 'Low',
      status: 'NEW',
    });

    await ticket.save();
    await ticket.populate('userId', 'name email');

    sendResponse(res, 201, true, 'Ticket created successfully', ticket);
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/tickets
// @desc    Get all tickets of logged-in user with pagination and sorting
// @access  Private
exports.getTickets = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, priority, search } = req.query;
    const userId = req.user._id;

    // Build filter
    const filter = { userId };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) {
      filter.subject = { $regex: search, $options: 'i' };
    }

    // Pagination
    const skip = (page - 1) * limit;

    const tickets = await Ticket.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Ticket.countDocuments(filter);

    sendResponse(res, 200, true, 'Tickets retrieved successfully', {
      tickets,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/tickets/:id
// @desc    Get a single ticket
// @access  Private
exports.getTicketById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const ticket = await Ticket.findOne({ _id: id, userId }).populate(
      'userId',
      'name email'
    );

    if (!ticket) {
      return sendResponse(res, 404, false, 'Ticket not found');
    }

    sendResponse(res, 200, true, 'Ticket retrieved successfully', ticket);
  } catch (error) {
    next(error);
  }
};

// @route   PATCH /api/tickets/:id
// @desc    Update ticket status
// @access  Private
exports.updateTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user._id;

    // Validation
    if (!status) {
      return sendResponse(res, 400, false, 'Status is required');
    }

    if (!['NEW', 'INVESTIGATING', 'RESOLVED'].includes(status)) {
      return sendResponse(res, 400, false, 'Invalid status value');
    }

    const ticket = await Ticket.findOneAndUpdate(
      { _id: id, userId },
      { status },
      { new: true, runValidators: true }
    ).populate('userId', 'name email');

    if (!ticket) {
      return sendResponse(res, 404, false, 'Ticket not found');
    }

    sendResponse(res, 200, true, 'Ticket updated successfully', ticket);
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/tickets/stats/summary
// @desc    Get ticket statistics
// @access  Private
exports.getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalTickets = await Ticket.countDocuments({ userId });
    const resolvedTickets = await Ticket.countDocuments({
      userId,
      status: 'RESOLVED',
    });
    const pendingTickets = await Ticket.countDocuments({
      userId,
      status: { $in: ['NEW', 'INVESTIGATING'] },
    });

    sendResponse(res, 200, true, 'Stats retrieved successfully', {
      totalTickets,
      resolvedTickets,
      pendingTickets,
    });
  } catch (error) {
    next(error);
  }
};
