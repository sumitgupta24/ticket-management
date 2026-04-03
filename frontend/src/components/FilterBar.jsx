import { Search, RotateCcw } from 'lucide-react';
import Input from './Input';

const FilterBar = ({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  onReset,
}) => {
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
  };

  const handlePriorityChange = (e) => {
    setPriority(e.target.value);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* Search Input */}
      <div className="flex-1 min-w-[200px] relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search tickets..."
          value={search}
          onChange={handleSearchChange}
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
        />
      </div>

      {/* Status Filter */}
      <select
        value={status}
        onChange={handleStatusChange}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors w-48"
      >
        <option value="">All Status</option>
        <option value="NEW">NEW</option>
        <option value="INVESTIGATING">INVESTIGATING</option>
        <option value="RESOLVED">RESOLVED</option>
      </select>

      {/* Priority Filter */}
      <select
        value={priority}
        onChange={handlePriorityChange}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors w-48"
      >
        <option value="">All Priority</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
      >
        <RotateCcw className="w-4 h-4" />
        Reset
      </button>
    </div>
  );
};

export default FilterBar;
