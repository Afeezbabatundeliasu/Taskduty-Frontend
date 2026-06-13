export interface Task {
  _id: string;
  title: string;
  description?: string;
  dueDate: string;        
  category: 'Work' | 'Personal' | 'Urgent' | 'Important';
  completed: boolean;
  createdAt?: string;
  updatedAt?: string;
}


export interface TaskInput {
  title: string;
  description?: string;
  dueDate: string;       
  category: 'Work' | 'Personal' | 'Urgent' | 'Important';
  completed: boolean;
}