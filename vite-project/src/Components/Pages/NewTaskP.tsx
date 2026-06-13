import React, { useState } from 'react';
import { createTask } from '../Services/api';
import type { TaskInput } from '../Types/index';


interface NewTaskPProps { 
  onTaskCreated?: () => void;
}

export const NewTaskP: React.FC<NewTaskPProps> = ({ onTaskCreated }) => {
  const [form, setForm] = useState<Omit<TaskInput, '_id'>>({
    title: '',
    description: '',
    category: 'Personal', 
    completed: false,
    dueDate: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleCategorySelect = (category: TaskInput['category']) => {
    setForm(prev => ({ ...prev, category }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await createTask(form as TaskInput);
      setForm({
        title: '',
        description: '',
        category: 'Personal',
        completed: false,
        dueDate: new Date().toISOString().split('T')[0],
      });
      onTaskCreated?.();
    } catch (err) {
      setError('Failed to create task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories: TaskInput['category'][] = ['Work', 'Personal', 'Urgent', 'Important'];

  return (
    <>
    <div className="max-w-2xl mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-teal-900 mb-2">New Task</h1>
      <p className="text-gray-500 mb-8">Create a new task to stay organized</p>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-2xl shadow-md">
        
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Task Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="E.g. Project Defense, Assignment ..."
            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
          />
        </div>

       
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Briefly describe your task..."
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
        </div>

        
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Tags (Category)</label>
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategorySelect(cat)}
                className={`px-4 py-2 rounded-full border transition ${
                  form.category === cat
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-teal-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="completed"
            checked={form.completed}
            onChange={handleChange}
            className="w-5 h-5 text-teal-600 rounded focus:ring-teal-400"
          />
          <span className="text-gray-700 font-medium">Done (Mark as completed)</span>
        </label>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-full transition disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Task'}
        </button>
      </form>

     
      <div className="flex justify-center mt-10">
        <button
          onClick={scrollToTop}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-full transition"
        >
          ↑ Back to Top
        </button>
      </div>
    </div>
    </>
  );
};