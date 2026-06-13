import React, { useState, useEffect } from 'react';
import type { Task, TaskInput } from '../Types/index';
import { fetchTasks,updateTask, deleteTask, createTask } from '../Services/api';
import TaskFm from '../TaskPro/TaskFm';
import CatSection from '../TaskPro/CatSection';

export const TaskP: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);

  const loadTasks = async () => {
    setLoading(true);
    const data = await fetchTasks();
    
    
    setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddNew = () => {
    setEditTask(null);
    setShowForm(true);
  };

  const handleSubmit = async (taskData: TaskInput) => {
    if (editTask) {
      await updateTask(editTask._id, taskData);
    } else {
      await createTask(taskData);
    }
    setShowForm(false);
    setEditTask(null);
    loadTasks();
  };

  const handleEdit = (task: Task) => {
    setEditTask(task);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this task?')) {
      await deleteTask(id);
      loadTasks();
    }
  };

  const handleToggleComplete = async (id: string, completed: boolean) => {
    await updateTask(id, { completed });
    loadTasks();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


const categoryOrder = ['urgent', 'work', 'personal', 'important'];
const groupedTasks = categoryOrder.reduce((acc, cat) => {
  acc[cat] = tasks.filter(t => t.category.toLowerCase() === cat);
  return acc;
}, {} as Record<string, Task[]>);

  if (loading) {
    return <div className="flex justify-center items-center h-screen text-teal-800">Loading tasks...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h1 className="text-4xl font-bold text-teal-900">My Tasks</h1>
        <button
          onClick={handleAddNew}
          className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-full shadow transition"
        >
          + Add New Task
        </button>
      </div>

      
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <TaskFm
              onSubmit={handleSubmit}
              editTask={editTask}
              onCancel={() => {
                setShowForm(false);
                setEditTask(null);
              }}
            />
          </div>
        </div>
      )}

      {/* Task sections */}
      {tasks.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          <p>No tasks yet. Click "Add New Task" to get started.</p>
        </div>
      ) : (
        <>
          {categoryOrder.map(cat => (
            <CatSection
              key={cat}
              title={cat}
              tasks={groupedTasks[cat]}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </>
      )}

      {/* Back to Top button */}
      <div className="flex justify-center mt-12">
        <button
          onClick={scrollToTop}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-full transition"
        >
          ↑ Back to Top
        </button>
      </div>
    </div>
  );
};