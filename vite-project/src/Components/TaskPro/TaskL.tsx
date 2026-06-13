import React, { useEffect, useState } from 'react';
import type { Task } from '../Types/index';
import { fetchTasks, updateTask, deleteTask } from '../Services/api';
import CatSection from './CatSection';
import TaskF from './TaskF';

interface TaskL {
  refreshTrigger: number;
  onEditTask: (task: Task) => void;
}

const TaskL: React.FC<TaskL> = ({ refreshTrigger, onEditTask }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: 'All', completion: 'All' });

  const loadTasks = async () => {
    setLoading(true);
    const data = await fetchTasks();
    setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, [refreshTrigger]);

 
  useEffect(() => {
    let filtered = [...tasks];
    if (filters.category !== 'All') {
      filtered = filtered.filter(t => t.category === filters.category);
    }
    if (filters.completion === 'Completed') {
      filtered = filtered.filter(t => t.completed === true);
    } else if (filters.completion === 'Pending') {
      filtered = filtered.filter(t => t.completed === false);
    }
    setFilteredTasks(filtered);
  }, [tasks, filters]);

  const handleToggleComplete = async (id: string, completed: boolean) => {
    await updateTask(id, { completed });
    loadTasks();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this task?')) {
      await deleteTask(id);
      loadTasks();
    }
  };

  if (loading) return <div className="text-center text-teal-800 mt-10">Loading tasks...</div>;

  // Group filtered tasks by category
  const categoryOrder = ['Urgent', 'Important', 'Work', 'Personal'];
  const grouped = categoryOrder.reduce((acc, cat) => {
    acc[cat] = filteredTasks.filter(t => t.category === cat);
    return acc;
  }, {} as Record<string, Task[]>);

  return (
    <div>
      <TaskF filters={filters} onFilterChange={setFilters} />
      {filteredTasks.length === 0 ? (
        <p className="text-gray-500 mt-9 text-center ">No tasks match the filters.</p>
      ) : (
        categoryOrder.map(cat => (
          <CatSection
            key={cat}
            title={cat}
            tasks={grouped[cat]}
            onEdit={onEditTask}
            onDelete={handleDelete}
            onToggleComplete={handleToggleComplete}
          />
        ))
      )}
    </div>
  );
};

export default TaskL;