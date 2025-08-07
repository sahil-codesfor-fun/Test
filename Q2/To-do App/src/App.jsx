import React, { useState } from 'react';
import { TaskProvider } from 'context/TaskContext';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './index.css';

function App() {
  const [editingTask, setEditingTask] = useState(null);

  return (
    <TaskProvider>
      <div className="app-container">
        <h1>To-Do List 📝</h1>
        <TaskForm editingTask={editingTask} setEditingTask={setEditingTask} />
        <TaskList setEditingTask={setEditingTask} />
      </div>
    </TaskProvider>
  );
}

export default App;