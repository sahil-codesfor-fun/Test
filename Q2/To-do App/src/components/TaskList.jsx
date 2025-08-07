import React from 'react';
import { useTasks } from './context/TaskContext';
import TaskItem from './TaskItem';

const TaskList = ({ setEditingTask }) => {
  const { state } = useTasks();

  return (
    <ul className="task-list">
      {state.tasks.map(task => (
        <TaskItem key={task.id} task={task} setEditingTask={setEditingTask} />
      ))}
    </ul>
  );
};

export default TaskList;