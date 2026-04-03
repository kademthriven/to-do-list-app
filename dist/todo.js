import { STORAGE_KEY } from './types.js';
/**
 * TodoApp class to manage all to-do operations
 */
class TodoApp {
    constructor() {
        this.tasks = [];
        this.taskList = document.getElementById('taskList');
        this.taskInput = document.getElementById('taskInput');
        this.dueDateInput = document.getElementById('dueDateInput');
        this.addButton = document.getElementById('addButton');
        this.loadTasks();
        this.attachEventListeners();
        this.render();
    }
    /**
     * Load tasks from localStorage
     */
    loadTasks() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                this.tasks = JSON.parse(stored);
            }
            catch (error) {
                console.error('Error loading tasks from localStorage:', error);
                this.tasks = [];
            }
        }
    }
    /**
     * Save tasks to localStorage
     */
    saveTasks() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
    }
    /**
     * Attach event listeners to buttons and input fields
     */
    attachEventListeners() {
        this.addButton?.addEventListener('click', () => this.addTask());
        // Allow adding task with Enter key
        this.taskInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
        this.dueDateInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
    }
    /**
     * Add a new task
     */
    addTask() {
        const taskName = this.taskInput?.value.trim();
        const dueDate = this.dueDateInput?.value;
        if (!taskName) {
            alert('Please enter a task name');
            return;
        }
        if (!dueDate) {
            alert('Please select a due date');
            return;
        }
        const newTask = {
            id: this.generateId(),
            name: taskName,
            dueDate: dueDate,
            completed: false
        };
        this.tasks.push(newTask);
        this.saveTasks();
        this.render();
        // Clear input fields
        if (this.taskInput)
            this.taskInput.value = '';
        if (this.dueDateInput)
            this.dueDateInput.value = '';
    }
    /**
     * Toggle task completion status
     */
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }
    /**
     * Delete a task
     */
    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.render();
    }
    /**
     * Generate a unique ID for tasks
     */
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    /**
     * Format date for display
     */
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
    /**
     * Render the task list
     */
    render() {
        if (!this.taskList)
            return;
        this.taskList.innerHTML = '';
        if (this.tasks.length === 0) {
            this.taskList.innerHTML = '<p class="empty-message">No tasks yet. Add one to get started!</p>';
            return;
        }
        this.tasks.forEach(task => {
            const taskItem = this.createTaskElement(task);
            this.taskList?.appendChild(taskItem);
        });
    }
    /**
     * Create a task element
     */
    createTaskElement(task) {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => this.toggleTask(task.id));
        const taskContent = document.createElement('div');
        taskContent.className = 'task-content';
        const taskName = document.createElement('span');
        taskName.className = 'task-name';
        taskName.textContent = task.name;
        const taskDueDate = document.createElement('span');
        taskDueDate.className = 'task-due-date';
        taskDueDate.textContent = `Due: ${this.formatDate(task.dueDate)}`;
        taskContent.appendChild(taskName);
        taskContent.appendChild(taskDueDate);
        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => this.deleteTask(task.id));
        taskItem.appendChild(checkbox);
        taskItem.appendChild(taskContent);
        taskItem.appendChild(deleteButton);
        return taskItem;
    }
}
// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
