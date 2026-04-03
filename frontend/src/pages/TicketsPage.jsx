import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useToast from '../hooks/useToast';
import { ticketService } from '../services/ticketService';
import Sidebar from '../components/Sidebar';
import FilterBar from '../components/FilterBar';
import TicketCard from '../components/TicketCard';
import TicketModal from '../components/TicketModal';

const TicketsPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();

  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });

  // Filter and search state
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    fetchTickets();
  }, [isAuthenticated, navigate, filters]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const response = await ticketService.getTickets(
        pagination.page,
        pagination.limit,
        filters.status,
        filters.priority,
        filters.search
      );

      if (response.success) {
        setTickets(response.data.tickets);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to load tickets');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (ticketId, newStatus) => {
    try {
      const response = await ticketService.updateTicket(ticketId, newStatus);
      if (response.success) {
        success('Ticket updated successfully!');
        setSelectedTicket(response.data);
        fetchTickets();
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to update ticket');
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSearch = (e) => {
    const { value } = e.target;
    setFilters((prev) => ({ ...prev, search: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePreviousPage = () => {
    if (pagination.page > 1) {
      setPagination((prev) => ({ ...prev, page: prev.page - 1 }));
    }
  };

  const handleNextPage = () => {
    if (pagination.page < pagination.pages) {
      setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">My Tickets</h1>

          {/* Search and Filters */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
            <FilterBar
              search={filters.search}
              setSearch={(value) => {
                setFilters((prev) => ({ ...prev, search: value }));
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
              status={filters.status}
              setStatus={(value) => {
                setFilters((prev) => ({ ...prev, status: value }));
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
              priority={filters.priority}
              setPriority={(value) => {
                setFilters((prev) => ({ ...prev, priority: value }));
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
              onReset={() => {
                setFilters({ status: '', priority: '', search: '' });
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
            />
          </div>

          {/* Tickets List */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading tickets...</p>
            </div>
          ) : tickets.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
              <p className="text-gray-600 mb-4">No tickets found</p>
              <button
                onClick={() => navigate('/create-ticket')}
                className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
              >
                Create your first ticket
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-6">
                {tickets.map((ticket) => (
                  <TicketCard
                    key={ticket._id}
                    ticket={ticket}
                    onClick={() => setSelectedTicket(ticket)}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600">
                  Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
                  {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
                  {pagination.total} tickets
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handlePreviousPage}
                    disabled={pagination.page === 1}
                    className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50">
                    {pagination.page} / {pagination.pages}
                  </span>
                  <button
                    onClick={handleNextPage}
                    disabled={pagination.page >= pagination.pages}
                    className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          isOpen={!!selectedTicket}
          onClose={() => setSelectedTicket(null)}
          onStatusUpdate={handleStatusUpdate}
        />
      )}
    </div>
  );
};

export default TicketsPage;
