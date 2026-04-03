const getPriorityColor = (priority) => {
  const colors = {
    Low: 'bg-blue-100 text-blue-800 border-blue-200',
    Medium: 'bg-orange-100 text-orange-800 border-orange-200',
    High: 'bg-red-100 text-red-800 border-red-200',
  };
  return colors[priority] || colors.Low;
};

const getStatusColor = (status) => {
  const colors = {
    NEW: 'bg-gray-100 text-gray-800 border-gray-200',
    INVESTIGATING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    RESOLVED: 'bg-green-100 text-green-800 border-green-200',
  };
  return colors[status] || colors.NEW;
};

const TicketCard = ({ ticket, onClick }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md cursor-pointer transition-all hover:border-gray-300"
    >
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{ticket.subject}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{ticket.message}</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <span
            className={`text-xs font-medium px-2 py-1 rounded border ${getPriorityColor(
              ticket.priority
            )}`}
          >
            {ticket.priority}
          </span>
          <span
            className={`text-xs font-medium px-2 py-1 rounded border ${getStatusColor(
              ticket.status
            )}`}
          >
            {ticket.status}
          </span>
        </div>
      </div>
      <div className="mt-4 text-xs text-gray-500">
        {formatDate(ticket.createdAt)}
      </div>
    </div>
  );
};

export default TicketCard;
