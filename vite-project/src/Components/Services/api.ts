import axios from 'axios';
import type { Task, TaskInput } from '../Types/index';


const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const fetchTasks = async (): Promise<Task[]> => {
  const response = await api.get('/task');
  return response.data;
};

export const createTask = async (task: TaskInput): Promise<Task> => {
  const response = await api.post('/cr/task', task);
  return response.data;
};

export const updateTask = async (id: string, updates: Partial<TaskInput>): Promise<Task> => {
  const response = await api.put(`/task/${id}`, updates);
  return response.data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/task/${id}`);
};