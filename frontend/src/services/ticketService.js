import api from './api';

// Auth services
export const authService = {
  signup: async (name, email, password, confirmPassword) => {
    const response = await api.post('/auth/signup', {
      name,
      email,
      password,
      confirmPassword,
    });
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  },
};

// Ticket services
export const ticketService = {
  createTicket: async (subject, message, priority) => {
    const response = await api.post('/tickets', {
      subject,
      message,
      priority,
    });
    return response.data;
  },

  getTickets: async (page = 1, limit = 10, status = '', priority = '', search = '') => {
    const response = await api.get('/tickets', {
      params: {
        page,
        limit,
        ...(status && { status }),
        ...(priority && { priority }),
        ...(search && { search }),
      },
    });
    return response.data;
  },

  getTicketById: async (id) => {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  },

  updateTicket: async (id, status) => {
    const response = await api.patch(`/tickets/${id}`, { status });
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/tickets/stats/summary');
    return response.data;
  },
};
