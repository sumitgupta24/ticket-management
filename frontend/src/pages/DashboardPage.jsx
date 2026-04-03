import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, CheckCircle, Clock, Check } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import useToast from '../hooks/useToast';
import { ticketService } from '../services/ticketService';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';

const DashboardPage = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const { error: showError } = useToast();

  const [stats, setStats] = useState({
    totalTickets: 0,
    resolvedTickets: 0,
    pendingTickets: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchStats = async () => {
      try {
        const response = await ticketService.getStats();
        if (response.success) {
          setStats(response.data);
        }
      } catch (err) {
        showError(err.response?.data?.message || 'Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [isAuthenticated, navigate, showError]);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600">
              Here's a quick overview of your support tickets
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading statistics...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                label="Total Tickets"
                value={stats.totalTickets}
                icon={BarChart3}
              />
              <StatCard
                label="Resolved Tickets"
                value={stats.resolvedTickets}
                icon={CheckCircle}
              />
              <StatCard
                label="Pending Tickets"
                value={stats.pendingTickets}
                icon={Clock}
              />
            </div>
          )}

          <div className="mt-12 bg-white rounded-lg border border-gray-200 p-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Getting Started
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Create a new ticket using the "Create Ticket" button in the sidebar</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>View all your tickets in the "Tickets" section with search and filter options</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Update ticket status to track progress (NEW → INVESTIGATING → RESOLVED)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>Set priority levels (Low, Medium, High) for better organization</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
