import React from 'react';
import { useTasks } from './context/TaskContext';

const TaskItem = ({ task, setEditingTask }) => {
  const { dispatch } = useTasks();

  const handleDelete = () => {
    dispatch({ type: 'DELETE_TASK', payload: task.id });
  };

  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_COMPLETE', payload: task.id });
  };

  return (
    <li className={`task-item ${task.priority}`}>
      <div className="task-content">
        <h3
          onClick={handleToggle}
          style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
        >
          {task.title}
        </h3>
        <p>{task.description}</p>
        <span className="priority-label">{task.priority} Priority</span>
      </div>
      <div className="task-actions">
        <button onClick={() => setEditingTask(task)}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </li>
  );
};

export default TaskItem;