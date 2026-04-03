import { useState } from 'react';
import { X } from 'lucide-react';

const TicketModal = ({ ticket, isOpen, onClose, onStatusUpdate }) => {
  const [newStatus, setNewStatus] = useState(ticket?.status);

  if (!isOpen || !ticket) return null;

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      NEW: 'bg-gray-100 text-gray-800',
      INVESTIGATING: 'bg-yellow-100 text-yellow-800',
      RESOLVED: 'bg-green-100 text-green-800',
    };
    return colors[status] || colors.NEW;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      Low: 'bg-blue-100 text-blue-800',
      Medium: 'bg-orange-100 text-orange-800',
      High: 'bg-red-100 text-red-800',
    };
    return colors[priority] || colors.Low;
  };

  const handleStatusChange = () => {
    if (newStatus !== ticket.status) {
      onStatusUpdate(ticket._id, newStatus);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
      <div className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-2xl font-bold text-gray-900">{ticket.subject}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Priority</p>
              <span className={`inline-block px-3 py-1 text-sm font-medium rounded ${getPriorityColor(ticket.priority)}`}>
                {ticket.priority}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Created</p>
              <p className="text-sm text-gray-900">{formatDate(ticket.createdAt)}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-3">Status</p>
            <div className="flex gap-3 items-center">
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white"
              >
                <option value="NEW">NEW</option>
                <option value="INVESTIGATING">INVESTIGATING</option>
                <option value="RESOLVED">RESOLVED</option>
              </select>
              {newStatus !== ticket.status && (
                <button
                  onClick={handleStatusChange}
                  className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700"
                >
                  Update
                </button>
              )}
            </div>
            {newStatus === ticket.status && (
              <span className={`inline-block mt-2 px-3 py-1 text-sm font-medium rounded ${
                ticket.status === 'NEW' ? 'bg-gray-100 text-gray-800' :
                ticket.status === 'INVESTIGATING' ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                {ticket.status}
              </span>
            )}
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-3">Message</p>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-gray-900 whitespace-pre-wrap">{ticket.message}</p>
            </div>
          </div>

          {ticket.updatedAt && ticket.updatedAt !== ticket.createdAt && (
            <div className="text-xs text-gray-500 pt-4 border-t border-gray-200">
              Last updated: {formatDate(ticket.updatedAt)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketModal;
