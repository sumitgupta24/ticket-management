const StatCard = ({ label, value, icon: Icon }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className="text-gray-300">
          {Icon && <Icon className="w-12 h-12" strokeWidth={1.5} />}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
