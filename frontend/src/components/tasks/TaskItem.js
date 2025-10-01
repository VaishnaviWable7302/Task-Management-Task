import React, { useState } from 'react';
import TaskForm from './TaskForm';

const TaskItem = ({ task, deleteTask, updateTask }) => {
  const [editing, setEditing] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString();
  };

  if (editing) {
    return <TaskForm currentTask={task} updateTask={updateTask} setEditing={setEditing} />;
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
            {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
          </span>
        </div>
        <p className="text-gray-600 mb-4">{task.description || 'No description provided'}</p>
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>Due: {formatDate(task.dueDate)}</span>
          <div className="flex space-x-2">
            <button
              onClick={() => setEditing(true)}
              className="text-primary-600 hover:text-primary-800"
            >
              Edit
            </button>
            <button
              onClick={() => deleteTask(task._id)}
              className="text-red-600 hover:text-red-800"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;