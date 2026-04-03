# TypeScript To-Do List Application

A simple, elegant to-do list web application built with plain TypeScript, HTML, and CSS. This application allows users to manage their tasks effectively with localStorage persistence.

## Features

✅ **Add Tasks** - Create new tasks with a name and due date  
✅ **Mark Complete** - Toggle tasks between completed and pending states  
✅ **Delete Tasks** - Remove tasks from your list  
✅ **Persistent Storage** - Tasks are automatically saved to browser localStorage  
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices  
✅ **Type-Safe** - Built with TypeScript for better code quality and catching errors early  

## Project Structure

```
typescript_project/
├── src/
│   ├── types.ts          # TypeScript interfaces and types
│   └── todo.ts           # Main application logic
├── dist/                 # Compiled JavaScript (generated after build)
├── index.html            # HTML markup
├── styles.css            # CSS styling
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project metadata (optional)
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher) with npm installed
- A modern web browser

### Installation

1. Navigate to the project directory:
```bash
cd typescript_project
```

2. Install TypeScript globally (if not already installed):
```bash
npm install -g typescript
```

3. Compile TypeScript to JavaScript:
```bash
tsc
```

4. Open `index.html` in your web browser or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server
```

5. Visit `http://localhost:8000` in your browser

## How to Use

1. **Add a Task**
   - Enter the task name in the input field
   - Select a due date from the date picker
   - Click "Add Task" or press Enter

2. **Complete a Task**
   - Check the checkbox next to a task to mark it as completed
   - The task will appear with a strikethrough effect

3. **Delete a Task**
   - Click the "Delete" button next to the task you want to remove

4. **Persistence**
   - All tasks are automatically saved to your browser's localStorage
   - Your tasks will remain even after closing and reopening the page

## Code Architecture

### Interfaces (types.ts)
```typescript
interface Task {
  id: string;
  name: string;
  dueDate: string;
  completed: boolean;
}
```

### Main Application Class (todo.ts)
The `TodoApp` class handles:
- DOM manipulation and rendering
- Task management (add, complete, delete)
- localStorage operations
- Event handling

## TypeScript Features Used

- **Interfaces** - `Task` interface for type safety
- **Type Annotations** - Explicit types for all variables and parameters
- **Access Modifiers** - `private` methods for encapsulation
- **Type Guards** - Checking before DOM operations
- **ES2020 Modules** - Organized code into separate files

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Compiling TypeScript

To watch for changes and automatically recompile:
```bash
tsc --watch
```

To compile once:
```bash
tsc
```

The compiled JavaScript will be output to the `dist/` directory as specified in `tsconfig.json`.

## Customization

### Styling
Modify `styles.css` to change colors, fonts, or layout. The app uses CSS variables and gradients for a modern appearance.

### Storage
To clear all tasks, run this in the browser console:
```javascript
localStorage.removeItem('todoList');
location.reload();
```

### LocalStorage Key
The default storage key is `'todoList'`. Change it in `src/types.ts` if needed.

## Future Enhancements

- Categories/Tags for tasks
- Task filtering and sorting
- Task edit functionality
- Due date reminders
- Dark mode toggle
- Task priority levels
- Import/Export functionality

## License

This project is open source and available for personal and educational use.
