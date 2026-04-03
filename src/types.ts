/**
 * Interface for a To-Do task
 */
export interface Task {
  id: string;
  name: string;
  dueDate: string;
  completed: boolean;
}

/**
 * Storage keys for localStorage
 */
export const STORAGE_KEY = 'todoList';
