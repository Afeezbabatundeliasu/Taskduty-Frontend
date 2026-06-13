import React from 'react';

interface F {
  category: string;      
  completion: string;    
}

interface TaskFProps {
  filters: F;
  onFilterChange: (filters: F) => void;
}

const TaskF: React.FC<TaskFProps> = ({ filters, onFilterChange }) => {
  const handleChange = (key: keyof F, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="flex flex-wrap  bg-white p-4 rounded-xl shadow-sm gap-3 mb-6">
      <div className="flex items-center gap-3">
        <label className="font-medium text-gray-650">Category:</label>
        <select
          value={filters.category}
          onChange={(e) => handleChange('category', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-teal-400"
        >
        <option value="Important">Important</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="All">All</option>
        <option value="Urgent">Urgent</option>
         
        </select>
      </div>
      <div className="flex items-center gap-2">
        <label className="font-medium text-gray-700">Status:</label>
        <select
          value={filters.completion}
          onChange={(e) => handleChange('completion', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-teal-400"
        >
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
        <option value="All">All</option>
        
        </select>
      </div>
    </div>
  );
};

export default TaskF;