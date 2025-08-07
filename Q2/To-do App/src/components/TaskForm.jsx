import React, { useState, useEffect } from 'react';
import { useTasks } from './context/TaskContext';

const TaskForm = ({ editingTask, setEditingTask }) => {
  const { dispatch } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('low');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    if (editingTask) {
      dispatch({
        type: 'EDIT_TASK',
        payload: { id: editingTask.id, updatedTask: { title, description, priority } },
      });
      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now(),
        title,
        description,
        priority,
        completed: false,
      };
      dispatch({ type: 'ADD_TASK', payload: newTask });
    }
    
    setTitle('');
    setDescription('');
    setPriority('low');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button type="submit">{editingTask ? 'Edit Task' : 'Add Task'}</button>
    </form>
  );
};

export default TaskForm;